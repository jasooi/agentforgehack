import { client, formatLlmError, type Provider } from "@/lib/llm";
import { extractJson } from "@/lib/agent-loop";
import type { LocalizedCopy } from "@/lib/schema";
import { GUARDIAN_PROMPTS } from "@/lib/prompts";

/**
 * AGENT 3 — Guardian (grounding auditor).
 * Prefers GMI for independent model checking, falling back to Qwen if needed.
 * Uses centralized GUARDIAN_PROMPTS.
 */
export async function runGuardian(opts: {
  trustedFacts: string[];
  sourceCopyJa: string;
  draftCopy: Pick<LocalizedCopy, "title" | "body" | "callToAction">;
}): Promise<{ passed: boolean; issues: string[] }> {
  const agentName = "Agent 3 (Guardian)";
  
  // Choose primary provider: GMI if key is present, otherwise fallback to Qwen
  let provider: Provider = process.env.GMI_API_KEY ? "gmi" : "qwen";

  const system = GUARDIAN_PROMPTS.system;
  const user = GUARDIAN_PROMPTS.user({
    trustedFacts: opts.trustedFacts,
    sourceCopyJa: opts.sourceCopyJa,
    draftCopy: opts.draftCopy,
  });

  async function executeAudit(p: Provider) {
    const c = client(p);
    const res = await c.openai.chat.completions.create({
      model: c.model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0,
    });
    const j = extractJson<{ passed?: boolean; issues?: string[] }>(res.choices[0].message.content ?? "");
    return { passed: !!j.passed, issues: Array.isArray(j.issues) ? j.issues : [] };
  }

  try {
    return await executeAudit(provider);
  } catch (e: any) {
    if (provider === "gmi" && process.env.DASHSCOPE_API_KEY) {
      console.warn(`[Guardian Agent] GMI provider failed (${e?.message}). Falling back to Qwen for grounding audit.`);
      try {
        return await executeAudit("qwen");
      } catch (fallbackErr: any) {
        throw formatLlmError(fallbackErr, "qwen", `${agentName} [Fallback]`);
      }
    }
    throw formatLlmError(e, provider, agentName);
  }
}

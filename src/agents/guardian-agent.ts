import { client, formatLlmError, type Provider } from "@/lib/llm";
import { extractJson } from "@/lib/agent-loop";
import type { LocalizedCopy } from "@/lib/schema";

/**
 * AGENT 3 — Guardian (grounding auditor).
 * Prefers GMI for independent model checking, but gracefully falls back
 * to Qwen if GMI is unconfigured or returns a 404/model error.
 */
export async function runGuardian(opts: {
  trustedFacts: string[];
  sourceCopyJa: string;
  draftCopy: Pick<LocalizedCopy, "title" | "body" | "callToAction">;
}): Promise<{ passed: boolean; issues: string[] }> {
  const agentName = "Agent 3 (Guardian)";
  
  // Choose primary provider: GMI if key is present, otherwise fallback to Qwen
  let provider: Provider = process.env.GMI_API_KEY ? "gmi" : "qwen";

  const system = `You are a grounding auditor for cross-market marketing copy.
You receive TRUSTED FACTS, a Japanese SOURCE POST, and a localized DRAFT.
Flag every claim in the DRAFT that is:
- not supported by the trusted facts or the source post, OR
- changes the meaning of a trusted fact (wrong price, invented history/awards, fake scarcity or urgency, guarantees not stated).

Translation and re-framing are fine. Inventing or distorting facts is not.

Return ONLY JSON: { "passed": boolean, "issues": ["specific claim + why it is unsupported"] }.
passed = true ONLY if issues is empty.`;

  const user = `TRUSTED FACTS:
${opts.trustedFacts.map((f) => "- " + f).join("\n")}

SOURCE POST (Japanese):
${opts.sourceCopyJa}

DRAFT:
Title: ${opts.draftCopy.title}
Body: ${opts.draftCopy.body}
CTA: ${opts.draftCopy.callToAction}`;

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
    // If GMI failed (e.g. 404 model not found or server endpoint mismatch), fallback to Qwen if available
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

import { client, formatLlmError } from "@/lib/llm";
import { runAgent, extractJson, type StepEvent } from "@/lib/agent-loop";
import { marketTools, marketToolImpls } from "@/lib/tools";
import { EvidenceReport, type CampaignTarget } from "@/lib/schema";
import { TARGET_BRIEFS, RESEARCH_PROMPTS } from "@/lib/prompts";

/**
 * AGENT 1 — Market Research.
 * Uses centralized TARGET_BRIEFS and RESEARCH_PROMPTS.
 */
export async function runResearch(
  target: CampaignTarget,
  businessSummary: string,
  onStep?: (e: StepEvent) => void,
): Promise<EvidenceReport> {
  const agentName = "Agent 1 (Research)";
  const provider = "qwen";

  let c: ReturnType<typeof client>;
  try {
    c = client(provider);
  } catch (err: any) {
    throw new Error(`[${agentName}] ${err.message}`);
  }

  const targetBrief = TARGET_BRIEFS[target] || TARGET_BRIEFS["singapore-instagram"];
  const system = RESEARCH_PROMPTS.system(targetBrief, businessSummary);

  try {
    const { text } = await runAgent(
      {
        openai: c.openai,
        model: c.model,
        provider,
        agentName,
        system,
        tools: marketTools,
        toolImpls: marketToolImpls,
        maxSteps: 6,
        onStep,
      },
      "Research this Campaign Target now and produce the evidence + signals JSON.",
    );

    const parsed = extractJson<{ evidence?: unknown[]; signals?: unknown[] }>(text);
    return EvidenceReport.parse({
      target,
      evidence: parsed.evidence ?? [],
      signals: parsed.signals ?? [],
    });
  } catch (e: any) {
    if (e.message.startsWith(`[${agentName}]`)) throw e;
    throw formatLlmError(e, provider, agentName);
  }
}

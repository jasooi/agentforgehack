import { client, formatLlmError } from "@/lib/llm";
import { runAgent, extractJson, type StepEvent } from "@/lib/agent-loop";
import { marketTools, marketToolImpls } from "@/lib/tools";
import { EvidenceReport, type CampaignTarget } from "@/lib/schema";

/**
 * AGENT 1 — Market Research.
 * Output = Evidence Report (evidence items + evidence-backed Market Signals).
 */
const TARGET_BRIEF: Record<CampaignTarget, string> = {
  "china-rednote":
    "Audience: independent leisure travelers from mainland China planning bookable Kyoto cultural experiences. Platform: RedNote (小红书). Prefer RedNote ranking / hot-search style signals when you can find them. Search and reason in Simplified Chinese.",
  "singapore-instagram":
    "Audience: independent leisure travelers from Singapore considering bookable Kyoto cultural experiences. Platform: Instagram. Search and reason in English (Singapore).",
};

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

  const system = `You are a market-research agent for a Kyoto tourism business.
${TARGET_BRIEF[target]}

Goal: discover what CURRENTLY attracts this exact audience on this exact platform, grounded in live evidence — not your prior assumptions.

Method (loop):
1. Call market_search with an audience-appropriate query.
2. If results are thin, generic, or off-topic, RE-SEARCH with a narrower or different query, and state which constraint you changed. Optionally fetch_url a promising result to look closer.
3. Stop once you can derive 3-5 concrete, evidence-backed Market Signals.

Business you are researching for:
${businessSummary}

When finished, output ONLY JSON in exactly this shape (no markdown, no prose outside JSON):
{
  "evidence": [{ "title": "", "url": "", "snippet": "", "retrieved_at": "" }],
  "signals":  [{ "claim": "", "evidenceUrls": [""] }]
}
Every signal.claim MUST be supported by evidence you actually retrieved.`;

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

import { client, formatLlmError } from "@/lib/llm";
import { extractJson } from "@/lib/agent-loop";
import { CampaignVisualSpec, LocalizedCopy, type CampaignTarget, type MarketSignal } from "@/lib/schema";
import { PLATFORM_SPECS, LOCALIZE_PROMPTS } from "@/lib/prompts";

export interface LocalizeInput {
  target: CampaignTarget;
  businessSummary: string;
  trustedFacts: string[];
  sourceCopyJa: string;
  bookingUrl: string;
  signals: MarketSignal[];
  guardianFeedback?: string[];
}

/**
 * AGENT 2 — Localize.
 * Uses centralized PLATFORM_SPECS and LOCALIZE_PROMPTS.
 */
export async function runLocalize(input: LocalizeInput) {
  const agentName = "Agent 2 (Localize)";
  const provider = "qwen";

  let c: ReturnType<typeof client>;
  try {
    c = client(provider);
  } catch (err: any) {
    throw new Error(`[${agentName}] ${err.message}`);
  }

  const p = PLATFORM_SPECS[input.target] || PLATFORM_SPECS["singapore-instagram"];

  const system = LOCALIZE_PROMPTS.system(p.platform, p.lang, p.style);
  const user = LOCALIZE_PROMPTS.user({
    trustedFacts: input.trustedFacts,
    businessSummary: input.businessSummary,
    sourceCopyJa: input.sourceCopyJa,
    bookingUrl: input.bookingUrl,
    signalsClaims: input.signals.map((s) => s.claim),
    guardianFeedback: input.guardianFeedback,
    ratio: p.ratio,
  });

  try {
    const res = await c.openai.chat.completions.create({
      model: c.model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.6,
    });

    const parsed = extractJson<any>(res.choices[0].message.content ?? "");
    return {
      copy: LocalizedCopy.parse(parsed.copy ?? {}),
      visual: CampaignVisualSpec.parse({
        aspectRatio: p.ratio,
        overlayLang: p.lang,
        headline: parsed.visual?.headline ?? "",
        subhead: parsed.visual?.subhead,
        focusHint: parsed.visual?.focusHint ?? "Feature the real finished craft piece from the source image.",
      }),
      rationale: String(parsed.rationale ?? ""),
    };
  } catch (e: any) {
    throw formatLlmError(e, provider, agentName);
  }
}

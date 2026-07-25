import { client, formatLlmError } from "@/lib/llm";
import { extractJson } from "@/lib/agent-loop";
import { CampaignVisualSpec, LocalizedCopy, type CampaignTarget, type MarketSignal } from "@/lib/schema";

/**
 * AGENT 2 — Localize.
 */
const PLATFORM: Record<CampaignTarget, { lang: string; ratio: string; platform: string; style: string }> = {
  "china-rednote": {
    lang: "Simplified Chinese",
    ratio: "3:4",
    platform: "RedNote (小红书)",
    style: "personal-diary voice, saveable tips, emoji section markers, price + logistics up front",
  },
  "singapore-instagram": {
    lang: "English (Singapore)",
    ratio: "1:1",
    platform: "Instagram",
    style: "aspirational but concise caption, one strong hook line, 5-10 relevant hashtags",
  },
};

export interface LocalizeInput {
  target: CampaignTarget;
  businessSummary: string;
  trustedFacts: string[];
  sourceCopyJa: string;
  bookingUrl: string;
  signals: MarketSignal[];
  guardianFeedback?: string[];
}

export async function runLocalize(input: LocalizeInput) {
  const agentName = "Agent 2 (Localize)";
  const provider = "qwen";

  let c: ReturnType<typeof client>;
  try {
    c = client(provider);
  } catch (err: any) {
    throw new Error(`[${agentName}] ${err.message}`);
  }

  const p = PLATFORM[input.target];

  const system = `You localize a Kyoto business's promotional post for ${p.platform}. Audience language: ${p.lang}. Style: ${p.style}.

HARD RULES (a separate auditor will check these — violations get rejected):
- You may ONLY state facts present in TRUSTED FACTS or the SOURCE POST. Never invent prices, dates, history, awards, guarantees, or urgency.
- You may change HOW a trusted fact is presented, never its meaning.
- Foreground whatever the MARKET SIGNALS say this audience cares about — but express it ONLY through trusted facts.
- Always include the exact booking URL, unchanged.

Return ONLY JSON (no markdown):
{
  "copy": { "title": "", "body": "", "hashtags": [""], "callToAction": "" },
  "visual": { "headline": "", "subhead": "", "focusHint": "" },
  "rationale": "1-3 sentences on why these choices fit the signals"
}`;

  const user = `TRUSTED FACTS:
${input.trustedFacts.map((f) => "- " + f).join("\n")}

BUSINESS: ${input.businessSummary}
SOURCE POST (Japanese): ${input.sourceCopyJa}
BOOKING URL: ${input.bookingUrl}

MARKET SIGNALS:
${input.signals.map((s) => "- " + s.claim).join("\n")}
${
  input.guardianFeedback?.length
    ? `\nFIX THESE GROUNDING ISSUES FROM THE PREVIOUS DRAFT:\n${input.guardianFeedback.map((f) => "- " + f).join("\n")}`
    : ""
}

Target aspect ratio for the visual: ${p.ratio}.`;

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

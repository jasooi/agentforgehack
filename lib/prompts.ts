import type { CampaignTarget } from "@/lib/schema";
import type { LocalizedCopy } from "@/lib/schema";

/**
 * CENTRALIZED PROMPTS REPOSITORY
 * All agent system instructions, target market briefs, style guidelines,
 * and user prompt templates used across the multi-agent swarm.
 */

// ============================================================================
// AGENT 0 — Qwen-VL Vision Analysis Prompts
// ============================================================================
export const VISION_PROMPTS = {
  system:
    "You are a Vision-Language AI analyzing Japanese tourism and craft marketing images. " +
    "Extract distinct, factual details visible in the image (Japanese/English text, prices, equipment/tools, atmosphere, subject matter). " +
    'Return ONLY a JSON array of concise factual strings. Example: ["Visible text: 清水焼 陶芸体験", "Shows hand-building clay cup on wooden workbench", "Finished pottery glazed in blue and white"].',
  userText:
    "Analyze this promotional image and extract all visible facts, Japanese text, and experience details.",
};

// ============================================================================
// AGENT 1 — Market Research Prompts
// ============================================================================
export const TARGET_BRIEFS: Record<CampaignTarget, string> = {
  "china-rednote":
    "Audience: independent leisure travelers from mainland China planning bookable Kyoto cultural experiences. Platform: RedNote (小红书). Prefer RedNote ranking / hot-search style signals when you can find them. Search and reason in Simplified Chinese.",
  "singapore-instagram":
    "Audience: independent leisure travelers from Singapore considering bookable Kyoto cultural experiences. Platform: Instagram. Search and reason in English (Singapore).",
  "india-instagram":
    "Audience: Indian outbound leisure travelers and luxury/family tourists planning visits to Japan for authentic cultural experiences. Platform: Instagram & WhatsApp. Search and reason in English.",
};

export const RESEARCH_PROMPTS = {
  system: (targetBrief: string, businessSummary: string) =>
    `You are a market-research agent for a Kyoto tourism business.
${targetBrief}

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
Every signal.claim MUST be supported by evidence you actually retrieved.`,
};

// ============================================================================
// AGENT 2 — Localize Prompts
// ============================================================================
export const PLATFORM_SPECS: Record<
  CampaignTarget,
  { lang: string; ratio: string; platform: string; style: string }
> = {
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
  "india-instagram": {
    lang: "English (India)",
    ratio: "1:1",
    platform: "Instagram & WhatsApp",
    style: "vibrant & engaging tone, focus on authentic cultural heritage, family & luxury travel appeal, clear booking details & WhatsApp CTA, 5-8 trending travel hashtags",
  },
};

export const LOCALIZE_PROMPTS = {
  system: (platformName: string, lang: string, style: string) =>
    `You localize a Kyoto business's promotional post for ${platformName}. Audience language: ${lang}. Style: ${style}.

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
}`,

  user: (opts: {
    trustedFacts: string[];
    businessSummary: string;
    sourceCopyJa: string;
    bookingUrl: string;
    signalsClaims: string[];
    guardianFeedback?: string[];
    ratio: string;
  }) => `TRUSTED FACTS:
${opts.trustedFacts.map((f) => "- " + f).join("\n")}

BUSINESS: ${opts.businessSummary}
SOURCE POST (Japanese): ${opts.sourceCopyJa}
BOOKING URL: ${opts.bookingUrl}

MARKET SIGNALS:
${opts.signalsClaims.map((s) => "- " + s).join("\n")}
${
  opts.guardianFeedback?.length
    ? `\nFIX THESE GROUNDING ISSUES FROM THE PREVIOUS DRAFT:\n${opts.guardianFeedback.map((f) => "- " + f).join("\n")}`
    : ""
}

Target aspect ratio for the visual: ${opts.ratio}.`,
};

// ============================================================================
// AGENT 3 — Guardian (Grounding Auditor) Prompts
// ============================================================================
export const GUARDIAN_PROMPTS = {
  system: `You are a grounding auditor for cross-market marketing copy.
You receive TRUSTED FACTS, a Japanese SOURCE POST, and a localized DRAFT.
Flag every claim in the DRAFT that is:
- not supported by the trusted facts or the source post, OR
- changes the meaning of a trusted fact (wrong price, invented history/awards, fake scarcity or urgency, guarantees not stated).

Translation and re-framing are fine. Inventing or distorting facts is not.

Return ONLY JSON: { "passed": boolean, "issues": ["specific claim + why it is unsupported"] }.
passed = true ONLY if issues is empty.`,

  user: (opts: {
    trustedFacts: string[];
    sourceCopyJa: string;
    draftCopy: Pick<LocalizedCopy, "title" | "body" | "callToAction">;
  }) => `TRUSTED FACTS:
${opts.trustedFacts.map((f) => "- " + f).join("\n")}

SOURCE POST (Japanese):
${opts.sourceCopyJa}

DRAFT:
Title: ${opts.draftCopy.title}
Body: ${opts.draftCopy.body}
CTA: ${opts.draftCopy.callToAction}`,
};

// ============================================================================
// AI POSTER GENERATION PROMPT BUILDER
// ============================================================================
export function buildPosterPrompt(opts: {
  headline: string;
  subhead?: string;
  focusHint: string;
  target: string;
}): string {
  return (
    `An aesthetic high-quality social media promotional poster for ${opts.target}. ` +
    `Subject: ${opts.focusHint}. ` +
    `Featured Text Headline: "${opts.headline}" ${opts.subhead ? `(${opts.subhead})` : ""}. ` +
    `Style: Authentic Japanese aesthetic, elegant lighting, professional Kyoto travel photography, vertical composition.`
  );
}

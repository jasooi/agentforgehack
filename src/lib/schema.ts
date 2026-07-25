import { z } from "zod";

/**
 * Domain types, named exactly to match your ubiquitous language doc.
 * Keeping these tight is what stops the agents from drifting into "make
 * something nice up" territory — every output is a validated shape.
 */

// Business Profile — trusted operating info supplied at onboarding.
export const BusinessProfile = z.object({
  name: z.string(),
  category: z.string(), // e.g. "Kiyomizu-yaki pottery workshop"
  location: z.string(), // e.g. "Higashiyama, Kyoto"
  hours: z.string().optional(),
  trustedFacts: z.array(z.string()).default([]), // extra confirmed facts
});
export type BusinessProfile = z.infer<typeof BusinessProfile>;

// Source Post — the Japanese promo copy + image supplied as the creative basis.
export const SourcePost = z.object({
  jaCopy: z.string(),
  imageUrl: z.string().optional(), // URL or data URI; read by Qwen-VL for the visual spec
});
export type SourcePost = z.infer<typeof SourcePost>;

// Campaign Target — fixed market + platform pairing (MVP scope).
export const CampaignTarget = z.enum(["china-rednote", "singapore-instagram"]);
export type CampaignTarget = z.infer<typeof CampaignTarget>;

// Market Evidence — a live-retrieved item, keeps its link + retrieval time.
export const MarketEvidence = z.object({
  title: z.string().optional(),
  url: z.string(),
  snippet: z.string(),
  retrieved_at: z.string(),
});
export type MarketEvidence = z.infer<typeof MarketEvidence>;

// Market Signal — an evidence-backed inference about the audience.
export const MarketSignal = z.object({
  claim: z.string(),
  evidenceUrls: z.array(z.string()).default([]),
});
export type MarketSignal = z.infer<typeof MarketSignal>;

// Evidence Report — the reviewable record for one localization request.
export const EvidenceReport = z.object({
  target: CampaignTarget,
  evidence: z.array(MarketEvidence).default([]),
  signals: z.array(MarketSignal).default([]),
});
export type EvidenceReport = z.infer<typeof EvidenceReport>;

// Campaign Visual — a market-specific composition spec derived from the Source
// Post image. Note: spec only. It never invents what the image depicts; FE
// renders text/layout over the real image per platform aspect ratio.
export const CampaignVisualSpec = z.object({
  aspectRatio: z.string(), // "3:4" RedNote, "1:1" Instagram
  headline: z.string(),
  subhead: z.string().optional(),
  overlayLang: z.string(),
  focusHint: z.string(), // what part of the real image to feature
});
export type CampaignVisualSpec = z.infer<typeof CampaignVisualSpec>;

export const LocalizedCopy = z.object({
  title: z.string(),
  body: z.string(),
  hashtags: z.array(z.string()).default([]),
  callToAction: z.string(),
});
export type LocalizedCopy = z.infer<typeof LocalizedCopy>;

// Campaign Pack — the reviewable, downloadable deliverable for one target.
export const CampaignPack = z.object({
  target: CampaignTarget,
  copy: LocalizedCopy,
  visuals: z.array(CampaignVisualSpec),
  rationale: z.string(),
  evidenceReport: EvidenceReport,
  groundingVerdict: z.object({
    passed: z.boolean(),
    issues: z.array(z.string()).default([]),
  }),
});
export type CampaignPack = z.infer<typeof CampaignPack>;

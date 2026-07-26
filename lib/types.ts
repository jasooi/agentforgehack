export type TargetKey = "china" | "singapore" | "india";

export interface CampaignTarget {
  key: TargetKey;
  market: string;
  marketJp: string;
  platform: string;
  platformJp: string;
  language: string;
  languageJp: string;
  research: string;
  accent: string;
}

export interface BusinessProfile {
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  descriptionJp: string;
  location: string;
  address: string;
  hours: string;
  duration: string;
  price: string;
  languages: string;
  bookingUrl: string;
  fictional: boolean;
}

export interface TrustedFact {
  label: string;
  labelJp: string;
  value: string;
}

export type CampaignStatus = "completed" | "incomplete" | "draft";

export interface CampaignSummary {
  id: string;
  titleJp: string;
  titleEn: string;
  target: TargetKey;
  status: CampaignStatus;
  date: string;
  evidenceCount: number;
}

export type StageStatus = "completed" | "running" | "pending" | "failed";

export interface PipelineStage {
  id: string;
  nameJp: string;
  nameEn: string;
  status: StageStatus;
  logs: string[];
}

export interface EvidenceItem {
  id: string;
  provider: string;
  title: string;
  url: string;
  excerpt: string;
  publishedAt: string | null;
  retrievedAt: string;
  engagement?: { saves?: number; likes?: number; comments?: number };
  kind: "evidence" | "inference";
}

export interface LocalizedField {
  key: string;
  labelJp: string;
  labelEn: string;
  value: string;
  meaningCheckJp: string;
  factRefs: string[];
  signalRefs: string[];
}

export interface ComparisonRow {
  dimensionJp: string;
  dimensionEn: string;
  source: string;
  target: string;
}

export interface ActivityEntry {
  id: string;
  titleJp: string;
  time: string;
  stage: string;
}

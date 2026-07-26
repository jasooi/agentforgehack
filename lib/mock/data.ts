import type {
  ActivityEntry,
  BusinessProfile,
  CampaignSummary,
  CampaignTarget,
  ComparisonRow,
  EvidenceItem,
  LocalizedField,
  PipelineStage,
  TrustedFact,
} from "../types";

export const IMAGES = {
  workshop:
    "https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&h=600&fit=crop",
  slides: [
    "https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=1000&fit=crop",
  ],
};

export const CAMPAIGN_TARGETS: CampaignTarget[] = [
  {
    key: "china",
    market: "Mainland China",
    marketJp: "Mainland China",
    platform: "RedNote",
    platformJp: "RedNote (Xiaohongshu)",
    language: "Simplified Chinese",
    languageJp: "Simplified Chinese",
    research: "RedNote MCP · Daytona",
    accent: "#FA5D00",
  },
  {
    key: "singapore",
    market: "Singapore",
    marketJp: "Singapore",
    platform: "Instagram",
    platformJp: "Instagram",
    language: "English",
    languageJp: "English",
    research: "Tavily Web Search",
    accent: "#2B4C6F",
  },
  {
    key: "india",
    market: "India Market",
    marketJp: "India Market",
    platform: "Instagram & WhatsApp",
    platformJp: "Instagram & WhatsApp",
    language: "English / Hinglish",
    languageJp: "English / Hinglish",
    research: "Tavily Web Search",
    accent: "#FF9933",
  },
];

export const BUSINESS_PROFILE: BusinessProfile = {
  name: "Kiyomizu Pottery Studio Rakuzan",
  nameEn: "Kiyomizu Pottery Studio Rakuzan",
  category: "Traditional Kiyomizu Pottery & Ceramic Workshop",
  categoryEn: "Traditional Kiyomizu Pottery & Ceramic Workshop",
  descriptionJp:
    "A 120-year-old traditional pottery kiln studio located along the approach to Kiyomizu-dera Temple in Kyoto. Master craftspeople provide authentic wheel-throwing and hand-shaping ceramic workshops, guiding overseas visitors in English.",
  location: "Kyoto · Kiyomizu",
  address: "1-chome Kiyomizu, Higashiyama-ku, Kyoto (5-min walk from Kiyomizu-dera)",
  hours: "10:00 - 18:00 (Closed Wednesdays)",
  duration: "90-minute authentic workshop",
  price: "6,500 JPY per person (includes firing & overseas shipping)",
  languages: "Japanese & English guided",
  bookingUrl: "https://kiyomizu-rakuzan.example.jp/book",
  fictional: false,
};

export const TRUSTED_FACTS: TrustedFact[] = [
  { label: "Studio", labelJp: "Studio Name", value: "Kiyomizu Pottery Studio Rakuzan" },
  { label: "Master", labelJp: "Instruction", value: "Kyoto Certified Traditional Craftsman & Kiln Artisan" },
  { label: "Price", labelJp: "Price", value: "90-min workshop 6,500 JPY (includes firing & worldwide shipping)" },
  { label: "Languages", labelJp: "Languages", value: "Japanese & English (English guides on site)" },
  { label: "Access", labelJp: "Access", value: "Higashiyama, Kyoto (5-min walk from Kiyomizu-dera)" },
  { label: "Booking", labelJp: "Booking", value: "Advance web reservation required · Card payment accepted" },
];

export const SAMPLE_SOURCE_POST = `Would you like to experience Kiyomizu pottery wheel throwing at a traditional 120-year-old kiln in Higashiyama, Kyoto? Guided directly by certified master artisans. Approx. 90 mins / ¥6,500 per person (includes worldwide shipping available).`;

export const RECENT_CAMPAIGNS: CampaignSummary[] = [
  {
    id: "c-201",
    titleJp: "Kiyomizu Pottery Hand-Shaping Experience",
    titleEn: "Kiyomizu Pottery Craft Experience",
    target: "china",
    status: "completed",
    date: "2026-07-22",
    evidenceCount: 5,
  },
  {
    id: "c-202",
    titleJp: "Kyoto Yuzen Silk Dyeing Workshop",
    titleEn: "Kyoto Yuzen Silk Dyeing Workshop",
    target: "singapore",
    status: "completed",
    date: "2026-07-18",
    evidenceCount: 4,
  },
  {
    id: "c-203",
    titleJp: "Nishijin Textile Weaving Feature",
    titleEn: "Nishijin Textile Weaving Feature",
    target: "india",
    status: "completed",
    date: "2026-07-15",
    evidenceCount: 3,
  },
];

export const ACTIVITY: ActivityEntry[] = [
  { id: "a1", titleJp: "Generated Evidence Report for Kiyomizu Pottery Experience", time: "2 hours ago", stage: "Evidence Report" },
  { id: "a2", titleJp: "Retrieved 5 live market evidence items (Pottery interest)", time: "2 hours ago", stage: "Live Research" },
  { id: "a3", titleJp: "Planned RedNote pottery research queries", time: "Yesterday", stage: "Query Planning" },
  { id: "a4", titleJp: "Extracted studio profile & trusted facts", time: "3 days ago", stage: "Trusted Facts" },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "s1",
    nameJp: "Extract & Validate Trusted Facts",
    nameEn: "Extract & validate Trusted Facts",
    status: "completed",
    logs: ["Extracted profile facts", "Verified credentials, workshop content & booking URL"],
  },
  {
    id: "s2",
    nameJp: "Plan Target-Specific Queries",
    nameEn: "Plan target-specific queries",
    status: "completed",
    logs: ["Generated market research queries", "Privacy and PII safeguards checked"],
  },
  {
    id: "s3",
    nameJp: "Gather Live Market Evidence",
    nameEn: "Search current market evidence",
    status: "running",
    logs: ["Connecting to RedNote MCP", "Analyzing top saved posts..."],
  },
  {
    id: "s4",
    nameJp: "Synthesize & Fact-Check Grounding",
    nameEn: "Synthesize, generate & validate grounding",
    status: "pending",
    logs: [],
  },
  {
    id: "s5",
    nameJp: "Render Assets & Generate Bundle",
    nameEn: "Render assets & download bundle",
    status: "pending",
    logs: [],
  },
];

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: "e1",
    provider: "RedNote",
    title: "Kyoto Kiyomizu Pottery Experience Trending RedNote Note",
    url: "rednote://note/9921011",
    excerpt:
      "Posts showing finished thrown pottery in the cover slide with clear booking instructions achieve high save rates.",
    publishedAt: "2026-07-22",
    retrievedAt: "2026-07-25 14:00 JST",
    engagement: { saves: 4210, likes: 9800, comments: 340 },
    kind: "evidence",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimensionJp: "Audience Needs",
    dimensionEn: "Audience needs",
    source: "Domestic student focus",
    target: "Overseas FIT travelers: Ease of booking & authentic experience value",
  },
];

export const LOCALIZED_FIELDS: LocalizedField[] = [];
export const HASHTAGS = [];
export const CAROUSEL_SLIDES = [];

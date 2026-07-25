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
    marketJp: "中国本土",
    platform: "RedNote",
    platformJp: "RedNote（小紅書）",
    language: "Simplified Chinese",
    languageJp: "簡体字中国語",
    research: "RedNote MCP · Daytona",
    accent: "#FA5D00",
  },
  {
    key: "singapore",
    market: "Singapore",
    marketJp: "シンガポール",
    platform: "Instagram",
    platformJp: "Instagram",
    language: "English",
    languageJp: "英語",
    research: "Tavily Web Search",
    accent: "#2B4C6F",
  },
];

export const BUSINESS_PROFILE: BusinessProfile = {
  name: "清水焼 陶芸工房 洛山",
  nameEn: "Kiyomizu Pottery Studio Rakuzan",
  category: "京焼・清水焼 伝統工芸体験工房",
  categoryEn: "Traditional Kiyomizu Pottery & Ceramic Workshop",
  descriptionJp:
    "京都・清水寺参道にある創業120年の伝統窯元。伝統工芸士による本格的なろくろ・手ひねり体験を提供。海外からの旅行者へ英語で日本の陶芸文化と職人技をお伝えします。",
  location: "京都・清水",
  address: "京都市東山区清水1丁目（清水寺徒歩5分）",
  hours: "10:00 - 18:00（水曜定休）",
  duration: "90分間本格体験",
  price: "お一人様 6,500円（焼成・海外配送代込）",
  languages: "日本語・英語対応",
  bookingUrl: "https://kiyomizu-rakuzan.example.jp/book",
  fictional: false,
};

export const TRUSTED_FACTS: TrustedFact[] = [
  { label: "Studio", labelJp: "工房名", value: "清水焼 陶芸工房 洛山" },
  { label: "Master", labelJp: "指導", value: "京都府伝統工芸士・伝統窯元職人" },
  { label: "Price", labelJp: "料金", value: "90分体験 6,500円（焼成・海外発送代込）" },
  { label: "Languages", labelJp: "対応言語", value: "日本語・英語（英語ガイド常駐）" },
  { label: "Access", labelJp: "アクセス", value: "京都市東山区清水（清水寺徒歩5分）" },
  { label: "Booking", labelJp: "予約案内", value: "要事前Web予約・カード決済対応" },
];

export const SAMPLE_SOURCE_POST = `京都・東山の伝統窯元で、清水焼のろくろ体験をしてみませんか。創業120年の工房で職人が丁寧にお教えします。所要時間 約90分／料金 ¥6,500（海外配送可）`;

export const RECENT_CAMPAIGNS: CampaignSummary[] = [
  {
    id: "c-201",
    titleJp: "清水焼 陶芸手ひねり体験キャンペーン",
    titleEn: "Kiyomizu Pottery Craft Experience",
    target: "china",
    status: "completed",
    date: "2026-07-22",
    evidenceCount: 5,
  },
  {
    id: "c-202",
    titleJp: "京友禅 伝統着物染色ワークショップ",
    titleEn: "Kyoto Yuzen Silk Dyeing Workshop",
    target: "singapore",
    status: "completed",
    date: "2026-07-18",
    evidenceCount: 4,
  },
  {
    id: "c-203",
    titleJp: "西陣織 帯織り体験特集",
    titleEn: "Nishijin Textile Weaving Feature",
    target: "china",
    status: "incomplete",
    date: "2026-07-15",
    evidenceCount: 2,
  },
];

export const ACTIVITY: ActivityEntry[] = [
  { id: "a1", titleJp: "清水焼陶芸体験の証拠レポートを生成", time: "2時間前", stage: "Evidence Report" },
  { id: "a2", titleJp: "5件のライブ市場証拠を取得（陶芸体験ニーズ）", time: "2時間前", stage: "Live Research" },
  { id: "a3", titleJp: "RedNote 向け陶芸検索を計画", time: "昨日", stage: "Query Planning" },
  { id: "a4", titleJp: "清水焼工房のプロフィールと事実を抽出", time: "3日前", stage: "Trusted Facts" },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "s1",
    nameJp: "信頼できる事実の抽出と検証",
    nameEn: "Extract & validate Trusted Facts",
    status: "completed",
    logs: ["プロフィール事実を抽出", "実績・教養内容・予約URLを検証済み"],
  },
  {
    id: "s2",
    nameJp: "検索クエリの計画",
    nameEn: "Plan target-specific queries",
    status: "completed",
    logs: ["ターゲット向け検索クエリを生成", "個人情報は保護済み"],
  },
  {
    id: "s3",
    nameJp: "市場エビデンスの収集",
    nameEn: "Search current market evidence",
    status: "running",
    logs: ["RedNote MCP に接続中", "保存数上位投稿を分析中…"],
  },
  {
    id: "s4",
    nameJp: "合成・生成・根拠チェック",
    nameEn: "Synthesize, generate & validate grounding",
    status: "pending",
    logs: [],
  },
  {
    id: "s5",
    nameJp: "アセットとダウンロードの生成",
    nameEn: "Render assets & download bundle",
    status: "pending",
    logs: [],
  },
];

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: "e1",
    provider: "RedNote",
    title: "京都清水烧 陶艺捏陶体验小红书爆款",
    url: "rednote://note/9921011",
    excerpt:
      "将拉胚完成品放在第一张图，附带预约指引的笔记保存率极高。",
    publishedAt: "2026-07-22",
    retrievedAt: "2026-07-25 14:00 JST",
    engagement: { saves: 4210, likes: 9800, comments: 340 },
    kind: "evidence",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimensionJp: "想定読者のニーズ",
    dimensionEn: "Audience needs",
    source: "受講生向け報告",
    target: "海外個人旅行者：予約のしやすさと体験価値",
  },
];

export const LOCALIZED_FIELDS: LocalizedField[] = [];
export const HASHTAGS = [];
export const CAROUSEL_SLIDES = [];

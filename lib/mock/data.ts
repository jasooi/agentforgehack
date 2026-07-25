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
  name: "KANA HATTORI",
  nameEn: "Kana Hattori - Licensed Interpreter Guide & Tea Master",
  category: "全国通訳案内士 · 茶道 裏千家 準教授",
  categoryEn: "Licensed Interpreter Guide · Urasenke Tea Ceremony Associate Professor",
  descriptionJp:
    "海外富裕層VIPの心を掴む、本質的な日本文化の教養とおもてなし。2009年より世界の富裕層VIPをおもてなし。茶道・能・狂言・三味線・日舞・和菓子を自ら学び続け、実体験に基づく生きた和の教養を届ける。",
  location: "大阪 / 京都",
  address: "大阪府 / 京都府（完全予約制プライベートセッション）",
  hours: "完全予約制",
  duration: "完全プライベート体験",
  price: "プライベートVIP料金",
  languages: "日本語・英語（全国通訳案内士）",
  bookingUrl: "https://mindfulnessjourneys-japan.com/japanologyvideo",
  fictional: false,
};

export const TRUSTED_FACTS: TrustedFact[] = [
  { label: "Instructor", labelJp: "主宰", value: "KANA HATTORI（英語 全国通訳案内士 / 茶道 裏千家 準教授）" },
  { label: "VIP Experience", labelJp: "実績", value: "2009年〜世界の富裕層VIPをおもてなし" },
  { label: "Students", labelJp: "受講生数", value: "延べ1,400名以上、外部講座/研修登壇50回以上" },
  { label: "Curriculum", labelJp: "教養内容", value: "茶道・能・狂言・三味線・日舞・和菓子づくり" },
  { label: "Wagashi", labelJp: "和菓子体験", value: "練り切り「花火」など季節の和菓子と外国人向け茶道手ほどき" },
  { label: "Booking", labelJp: "予約案内", value: "完全事前予約制・プライベートセッション" },
];

export const SAMPLE_SOURCE_POST = `外国人向け茶道体験と和菓子作り体験を学ぶために
はるばる香川から大阪までお越しくださった
茶道動画講座受講生様。パワフル！
しかも別にこちらは公に募集もしておりませんが
熱烈なメッセージをいただいて開催の運びとなりました。
本日和菓子作り体験をしていただいたのは
練り切り「花火」。
夜空でパッと開く花火に見えるように
夜空のようなガラスのお皿にのせました🌌`;

export const RECENT_CAMPAIGNS: CampaignSummary[] = [
  {
    id: "c-301",
    titleJp: "海外富裕層向け 本格茶道＆和菓子体験キャンペーン",
    titleEn: "Authentic Tea Ceremony & Wagashi Masterclass for High-Net-Worth Visitors",
    target: "china",
    status: "completed",
    date: "2026-07-25",
    evidenceCount: 5,
  },
  {
    id: "c-302",
    titleJp: "裏千家茶道＆伝統練り切り和菓子ワークショップ",
    titleEn: "Urasenke Tea Ceremony & Nerikiri Wagashi Workshop",
    target: "singapore",
    status: "completed",
    date: "2026-07-20",
    evidenceCount: 4,
  },
];

export const ACTIVITY: ActivityEntry[] = [
  { id: "a1", titleJp: "茶道＆和菓子体験の証拠レポートを生成", time: "1時間前", stage: "Evidence Report" },
  { id: "a2", titleJp: "5件のライブ市場証拠を取得（富裕層VIPニーズ）", time: "1時間前", stage: "Live Research" },
  { id: "a3", titleJp: "RedNote 向け和菓子＆茶道検索を計画", time: "本日", stage: "Query Planning" },
  { id: "a4", titleJp: "服部佳奈様のプロフィールと事実を抽出", time: "本日", stage: "Trusted Facts" },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "s1",
    nameJp: "信頼できる事実の抽出と検証",
    nameEn: "Extract & validate Trusted Facts",
    status: "completed",
    logs: ["服部佳奈様（裏千家準教授・全国通訳案内士）のプロフィール事実を抽出", "実績・教養内容・予約URLを検証済み"],
  },
  {
    id: "s2",
    nameJp: "検索クエリの計画",
    nameEn: "Plan target-specific queries",
    status: "completed",
    logs: ["海外富裕層向け「茶道体験」「和菓子作り」「練り切り」で6クエリを生成", "個人情報は保護済み"],
  },
  {
    id: "s3",
    nameJp: "市場エビデンスの収集",
    nameEn: "Search current market evidence",
    status: "running",
    logs: ["RedNote MCP に接続中", "高級日本文化体験・和菓子体験の保存数上位投稿を分析中…"],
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
    title: "大阪·京都 顶级茶道与日式和饰体验🍵 练切花火美翻了",
    url: "rednote://note/9921011",
    excerpt:
      "由裏千家准教授亲自指导，在精致玻璃盘上制作「花火」练切和菓子。高净值游客对私享文化体验与通译引导的需求极高。",
    publishedAt: "2026-07-22",
    retrievedAt: "2026-07-25 14:00 JST",
    engagement: { saves: 4210, likes: 9800, comments: 340 },
    kind: "evidence",
  },
  {
    id: "e2",
    provider: "RedNote",
    title: "日本高端文化体验推介：茶道与和菓子私享课",
    url: "rednote://note/8812040",
    excerpt:
      "突出「英語通訳」「VIP接待経験」「裏千家準教授」等专业资质，能大幅提升富裕层家庭与商务客的预约信任度。",
    publishedAt: "2026-07-18",
    retrievedAt: "2026-07-25 14:00 JST",
    engagement: { saves: 3150, likes: 7200, comments: 215 },
    kind: "evidence",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimensionJp: "想定読者のニーズ",
    dimensionEn: "Audience needs",
    source: "受講生向け：動画講座の熱量と練り切り「花火」の報告",
    target: "海外富裕層VIP：裏千家準教授による完全私享の本格茶道＆和菓子体験",
  },
  {
    dimensionJp: "冒頭のフック",
    dimensionEn: "Opening hook",
    source: "「外国人向け茶道体験と和菓子作り体験を学ぶために…」",
    target: "夜空に咲く花火練り切りと本格裏千家茶道の美しく洗練されたビジュアル",
  },
  {
    dimensionJp: "情報の順序",
    dimensionEn: "Information order",
    source: "エピソード → 練り切り花火 → 硝子皿演出",
    target: "VIP文化体験価値 → 裏千家準教授・英語ガイド資格 → 季節の練り切り体験 → 予約誘導",
  },
];

export const LOCALIZED_FIELDS: LocalizedField[] = [
  {
    key: "headline",
    labelJp: "タイトル",
    labelEn: "Headline",
    value: "在关西私享日本顶级茶道与「花火」和菓子体验 🍵✨",
    meaningCheckJp:
      "（日本語意味チェック）関西で日本の最高峰茶道と「花火」和菓子体験をプライベートに楽しむ",
    factRefs: ["裏千家準教授", "和菓子体験"],
    signalRefs: ["富裕層向け私享体験の訴求"],
  },
  {
    key: "caption",
    labelJp: "本文",
    labelEn: "Caption",
    value:
      "由裏千家准教授、国家级英语通译引导士 服部佳奈 (KANA HATTORI) 主理。为海外VIP宾客提供深度生动的和之教养与茶道、练切和菓子体验。夏日特别呈献：夜空玻璃盘上的「花火」练切和菓子。完全预约制，专属私人席位。",
    meaningCheckJp:
      "（日本語意味チェック）裏千家準教授・全国通訳案内士 服部佳奈が主理。海外VIP賓客へ深遠で生きた和の教養と茶道、練り切り和菓子体験をお届け。夏の特別演出：夜空のようなガラス皿にのせた「花火」練り切り。完全予約制プライベート席。",
    factRefs: ["主宰", "実績", "和菓子体験", "予約案内"],
    signalRefs: ["専門資格とVIPおもてなし実績の提示"],
  },
  {
    key: "cta",
    labelJp: "予約 CTA",
    labelEn: "Booking CTA",
    value: "点击链接，预约服部佳奈主理的私享茶道＆和菓子体验 →",
    meaningCheckJp: "（日本語意味チェック）リンクをクリックして、服部佳奈主理のプライベート茶道＆和菓子体験を予約する →",
    factRefs: [],
    signalRefs: ["明確なVIP予約導線"],
  },
];

export const HASHTAGS = [
  "#日本茶道",
  "#和菓子体验",
  "#练切",
  "#京都私享",
  "#大阪旅行",
  "#日本文化体验",
  "#服部佳奈",
];

export const CAROUSEL_SLIDES = [
  {
    image: IMAGES.slides[0],
    overlayTitle: "裏千家準教授が贈る 本格茶道体験",
    overlaySub: "KANA HATTORI · 英語全国通訳案内士",
  },
  {
    image: IMAGES.slides[1],
    overlayTitle: "夜空に開く 練り切り「花火」",
    overlaySub: "硝子皿に美しくのせた季節の和菓子づくり",
  },
  {
    image: IMAGES.slides[2],
    overlayTitle: "海外VIP向け 完全プライベートセッション",
    overlaySub: "本質的な和の教養とおもてなし · 完全予約制",
  },
];

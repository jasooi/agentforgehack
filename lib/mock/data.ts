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
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=600&fit=crop",
  slides: [
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=800&h=1000&fit=crop",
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
  name: "桜藍工房",
  nameEn: "Sakura Ai Workshop",
  category: "伝統工芸・藍染め体験",
  categoryEn: "Traditional Craft · Indigo Dyeing",
  descriptionJp:
    "京都の町家で受け継がれてきた本藍染めを、少人数で体験できる工房です。天然灰汁発酵建てにこだわり、手ぬぐいやストールを一枚一枚ていねいに染め上げます。",
  location: "京都市 東山区",
  address: "京都市東山区古門前通り 3-14",
  hours: "10:00 – 17:00（火曜定休）",
  duration: "約90分",
  price: "¥6,500 / 名",
  languages: "日本語・英語",
  bookingUrl: "https://sakura-ai-kyoto.example.jp/book",
  fictional: true,
};

export const TRUSTED_FACTS: TrustedFact[] = [
  { label: "Address", labelJp: "所在地", value: "京都市東山区古門前通り 3-14" },
  { label: "Hours", labelJp: "営業時間", value: "10:00 – 17:00（火曜定休）" },
  { label: "Duration", labelJp: "体験時間", value: "約90分" },
  { label: "Price", labelJp: "料金", value: "¥6,500 / 名" },
  { label: "Languages", labelJp: "対応言語", value: "日本語・英語" },
  { label: "Party size", labelJp: "定員", value: "1〜4名" },
  { label: "Payment", labelJp: "支払い", value: "現金・クレジットカード" },
  { label: "Cancellation", labelJp: "キャンセル", value: "前日18時まで無料" },
];

export const SAMPLE_SOURCE_POST = `京都・東山の町家で、本藍染めを体験しませんか。
天然灰汁発酵建てにこだわり、藍師が一から手ほどきします。
手ぬぐいやストールを、自分の手で染め上げる約90分。
藍の香りと、深まる青のグラデーションをお楽しみください。
所要時間 約90分／料金 ¥6,500（1名）`;

export const RECENT_CAMPAIGNS: CampaignSummary[] = [
  {
    id: "c-201",
    titleJp: "春の藍染め体験キャンペーン",
    titleEn: "Spring Indigo Experience",
    target: "china",
    status: "completed",
    date: "2026-07-22",
    evidenceCount: 5,
  },
  {
    id: "c-202",
    titleJp: "週末クラフトワークショップ",
    titleEn: "Weekend Craft Workshop",
    target: "singapore",
    status: "completed",
    date: "2026-07-18",
    evidenceCount: 4,
  },
  {
    id: "c-203",
    titleJp: "手ぬぐいギフト特集",
    titleEn: "Tenugui Gift Feature",
    target: "china",
    status: "incomplete",
    date: "2026-07-15",
    evidenceCount: 2,
  },
];

export const ACTIVITY: ActivityEntry[] = [
  { id: "a1", titleJp: "証拠レポートを生成しました", time: "2時間前", stage: "Evidence Report" },
  { id: "a2", titleJp: "5件のライブ証拠を取得", time: "2時間前", stage: "Live Research" },
  { id: "a3", titleJp: "RedNote 向けに検索を計画", time: "昨日", stage: "Query Planning" },
  { id: "a4", titleJp: "信頼できる事実を抽出しました", time: "3日前", stage: "Trusted Facts" },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "s1",
    nameJp: "信頼できる事実の抽出と検証",
    nameEn: "Extract & validate Trusted Facts",
    status: "completed",
    logs: ["プロフィールから 8 件の事実を抽出", "価格・所要時間・営業時間を検証済み"],
  },
  {
    id: "s2",
    nameJp: "検索クエリの計画",
    nameEn: "Plan target-specific queries",
    status: "completed",
    logs: ["カテゴリと地域から 6 クエリを生成", "予約URL・投稿全文は送信しません"],
  },
  {
    id: "s3",
    nameJp: "市場エビデンスの収集",
    nameEn: "Search current market evidence",
    status: "running",
    logs: ["RedNote MCP に接続（読み取り専用）", "直近7日間の image-text 投稿を検索中…"],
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
    title: "京都で藍染め体験してきた🫐 手ぬぐいが最高",
    url: "rednote://note/8842104",
    excerpt:
      "体験の様子を一枚目に、完成した手ぬぐいを二枚目に。工程写真より「持ち帰れる成果物」への保存が多い傾向。",
    publishedAt: "2026-07-20",
    retrievedAt: "2026-07-24 14:02 JST",
    engagement: { saves: 3120, likes: 8940, comments: 210 },
    kind: "evidence",
  },
  {
    id: "e2",
    provider: "RedNote",
    title: "京都手作り体験おすすめ5選",
    url: "rednote://note/7731905",
    excerpt:
      "「予約方法」と「所要時間」を冒頭で明記した投稿が保存されやすい。価格の透明性が信頼につながる。",
    publishedAt: "2026-07-19",
    retrievedAt: "2026-07-24 14:02 JST",
    engagement: { saves: 2450, likes: 6110, comments: 178 },
    kind: "evidence",
  },
  {
    id: "e3",
    provider: "RedNote",
    title: "京都旅行 穴场文化体验",
    url: "rednote://note/6620411",
    excerpt:
      "混雑を避けた少人数の体験が好まれる。町家という空間そのものが訴求点になっている。",
    publishedAt: "2026-07-16",
    retrievedAt: "2026-07-24 14:02 JST",
    engagement: { saves: 1890, likes: 4300, comments: 92 },
    kind: "evidence",
  },
  {
    id: "e4",
    provider: "Market Signal",
    title: "成果物の持ち帰りを最初のフックに",
    url: "inference://signal/lead-with-takeaway",
    excerpt:
      "取得した3件の証拠から導出：完成品を冒頭で見せ、少人数・予約の明確さを添える構成が保存率を高める（推論）。",
    publishedAt: null,
    retrievedAt: "2026-07-24 14:03 JST",
    kind: "inference",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimensionJp: "想定読者のニーズ",
    dimensionEn: "Audience needs",
    source: "日本語話者：工房の雰囲気と伝統性を重視",
    target: "中国本土の個人旅行者：持ち帰れる成果物と予約のしやすさ",
  },
  {
    dimensionJp: "冒頭のフック",
    dimensionEn: "Opening hook",
    source: "「町家で本藍染めを体験しませんか」",
    target: "完成した手ぬぐいのビジュアルを先頭に提示",
  },
  {
    dimensionJp: "情報の順序",
    dimensionEn: "Information order",
    source: "こだわり → 工程 → 料金",
    target: "成果物 → 予約・所要時間 → 体験の雰囲気",
  },
  {
    dimensionJp: "補う文化的文脈",
    dimensionEn: "Cultural context",
    source: "（前提として共有）",
    target: "「藍染め」と天然発酵建ての意味を簡潔に説明",
  },
  {
    dimensionJp: "CTA スタイル",
    dimensionEn: "CTA style",
    source: "ご予約はこちら",
    target: "保存を促し、予約リンクへ誘導",
  },
  {
    dimensionJp: "ハッシュタグ戦略",
    dimensionEn: "Hashtag strategy",
    source: "（使用なし）",
    target: "地域 + 体験カテゴリ + 保存意図タグを併用",
  },
];

export const LOCALIZED_FIELDS: LocalizedField[] = [
  {
    key: "headline",
    labelJp: "タイトル",
    labelEn: "Headline",
    value: "在京都町屋，亲手染出属于你的靛蓝手巾",
    meaningCheckJp:
      "（日本語意味チェック）京都の町家で、あなただけの藍染め手ぬぐいを手染めしよう",
    factRefs: ["所在地", "体験時間"],
    signalRefs: ["成果物を最初のフックに"],
  },
  {
    key: "caption",
    labelJp: "本文",
    labelEn: "Caption",
    value:
      "天然发酵蓝染，90分钟亲手完成一条手巾或围巾。小班制（1–4人），可用日语·英语讲解。町屋空间安静，适合避开人潮的文化体验。¥6,500／人，前一天18点前可免费取消。",
    meaningCheckJp:
      "（日本語意味チェック）天然発酵の藍染め。90分で手ぬぐいやストールを手染め。少人数制（1〜4名）、日本語・英語対応。町家は静かで、混雑を避けた文化体験に最適。¥6,500/名、前日18時まで無料キャンセル。",
    factRefs: ["体験時間", "料金", "定員", "対応言語", "キャンセル"],
    signalRefs: ["予約と所要時間を冒頭で明記", "少人数・穴场の訴求"],
  },
  {
    key: "cta",
    labelJp: "予約 CTA",
    labelEn: "Booking CTA",
    value: "点击预约你的靛蓝染色体验 →",
    meaningCheckJp: "（日本語意味チェック）藍染め体験を予約する →",
    factRefs: [],
    signalRefs: ["予約のしやすさを強調"],
  },
  {
    key: "alt",
    labelJp: "代替テキスト",
    labelEn: "Alt text",
    value: "双手将布料浸入深蓝色天然靛蓝染液的传统京都工房",
    meaningCheckJp:
      "（日本語意味チェック）京都の伝統工房で布を天然藍の染液に浸す両手",
    factRefs: [],
    signalRefs: [],
  },
];

export const HASHTAGS = [
  "#京都体验",
  "#蓝染",
  "#日本手作",
  "#町屋",
  "#京都旅行",
  "#文化体验",
  "#手巾",
];

export const CAROUSEL_SLIDES = [
  {
    image: IMAGES.slides[0],
    overlayTitle: "亲手染出你的靛蓝",
    overlaySub: "天然发酵蓝染 · 90分钟",
  },
  {
    image: IMAGES.slides[1],
    overlayTitle: "带回属于你的作品",
    overlaySub: "手巾 / 围巾 · 小班制 1–4人",
  },
  {
    image: IMAGES.slides[2],
    overlayTitle: "京都町屋 · 点击预约",
    overlaySub: "日语·英语讲解 · ¥6,500／人",
  },
];

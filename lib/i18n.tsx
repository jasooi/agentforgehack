"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "ja";

export const translations = {
  en: {
    // Navbar
    "nav.brand": "Campaign Agent",
    "nav.subtitle": "Localization AI",
    "nav.dashboard": "Dashboard",
    "nav.campaigns": "Campaigns",
    "nav.newCampaign": "New Campaign",

    // Landing Hero
    "hero.badge": "Inbound Tourism & Cultural Craft AI",
    "hero.title1": "Transform Japanese Posts into",
    "hero.title2": "Market-Native",
    "hero.title3": "Campaigns.",
    "hero.tagline": "Evidence-backed, market-specific localization",
    "hero.desc": "Bridge cultural context gaps using Qwen-VL vision analysis and live market research. Generate platform-optimized campaigns while preserving core business facts.",
    "hero.btnDashboard": "Explore Dashboard",
    "hero.btnCreate": "Create Campaign",
    "hero.supportNote": "Supports China (RedNote / 小红书) & Singapore (Instagram)",

    // Landing Card Mockup
    "hero.mockupTitle": "Kyoto Indigo Craft Studio",
    "hero.mockupTarget": "China → RedNote Campaign",
    "hero.mockupStatus": "Completed",
    "hero.mockupOpeningHook": "Localized opening hook",
    "hero.mockupHookText": "在京都町屋，亲手染出属于你的靛蓝手巾",
    "hero.mockupRow1": "Verified Ground Truth Facts",
    "hero.mockupRow2": "Live Market Research",
    "hero.mockupRow3": "Fact-Check & Grounding Audit",

    // Landing Features
    "features.title": "Beyond Literal Translation",
    "features.subtitle": "Market-Native Adaptation Pipeline",
    "feature1.title": "Live Market Research",
    "feature1.body": "Executes real-time research using RedNote MCP & Tavily Web Search. Collects live engagement signals before synthesizing copy.",
    "feature2.title": "Evidence-Backed Localization",
    "feature2.body": "Re-engineers opening hooks, value propositions, CTAs, and visual specs for target platforms while preserving ground truth facts.",
    "feature3.title": "Downloadable Campaign Pack",
    "feature3.body": "Exports complete market copy, evidence reports, AI campaign posters, and structured JSON bundles ready for deployment.",

    // Landing Workflow
    "workflow.title": "Multi-Agent Swarm Workflow",
    "workflow.subtitle": "The bounded agent pipeline",
    "step1": "Source Copy",
    "step2": "Vision & Research",
    "step3": "Localization",
    "step4": "AI Poster Studio",
    "step5": "Fact Audit",
    "step6": "Campaign Bundle",

    // Footer
    "footer.brand": "Visitor Campaign Localizer · Market-Specific Agent Swarm",
    "footer.powered": "Powered by AI & Qwen-VL",

    // Dashboard
    "dashboard.title": "Dashboard",
    "dashboard.subtitle": "Your Campaigns & Business Overview",
    "dashboard.recentCampaigns": "Recent Campaigns",
    "dashboard.recentSubtitle": "Past localized campaigns & evidence reports",
    "dashboard.activity": "Live Agent Activity",
    "dashboard.editProfile": "Edit Profile",
    "dashboard.bookingLink": "Official Booking Page",
    "dashboard.trustedFacts": "Verified Ground Truth · Trusted Facts",
    "dashboard.demoBadge": "Demo Business",
    "dashboard.completed": "Completed",
    "dashboard.pending": "Pending Research",
    "dashboard.draft": "Draft",
    "dashboard.signalsCount": "market signals",

    // New Campaign Form
    "form.title": "Create Localized Campaign",
    "form.subtitle": "New localization request",
    "form.description": "Provide Japanese source posts, photos, booking URL, and target market. The multi-agent swarm will conduct live market research and synthesize an evidence-grounded campaign.",
    "form.sourceCardTitle": "Source Copy & Multi-Image Visuals",
    "form.sourceCardSub": "Source Post & Qwen-VL Multi-Image Analysis",
    "form.imagesLabel": "Campaign Images (Multi-image upload · Qwen-VL Vision AI)",
    "form.dragDrop": "Select Images (Multiple allowed) or Drag & Drop",
    "form.dragDropSub": "JPG / PNG / WebP (Qwen-VL analyzes all photos sequentially)",
    "form.addUrl": "+ Add Image URL",
    "form.urlPlaceholder": "Paste image URL (https://...)",
    "form.uploadedImages": "Uploaded Source Images",
    "form.sourceCopyLabel": "Japanese Source Copy / Post Text",
    "form.sourceCopyPlaceholder": "Paste original Japanese post or workshop copy...",
    "form.targetCardTitle": "Target Platform & Market",
    "form.targetCardSub": "Campaign Target",
    "form.languageLabel": "Language",
    "form.detailsCardTitle": "Business & Campaign Details",
    "form.businessNameLabel": "Business / Master Name",
    "form.categoryLabel": "Category",
    "form.bookingUrlLabel": "Official Booking URL (Required)",
    "form.trustedFactsLabel": "Verified Facts List (1 Fact Per Line)",
    "form.factsPlaceholder": "Example: Urasenke Associate Professor, hosting VIPs since 2009, Wagashi tea ceremony",
    "form.swarmInfo": "Executes Qwen-VL vision analysis, Qwen reasoning research, and real-time GMI Guardian fact auditing.",
    "form.launchButton": "🚀 Launch Agent Swarm Localization (Live SSE)",

    // Processing Page
    "processing.running": "Agent Swarm Executing...",
    "processing.complete": "Campaign Generation Complete!",
    "processing.subtitle": "Live SSE Agent Pipeline Stream",
    "processing.elapsed": "Elapsed Time",
    "processing.reviewButton": "View Deliverables",
    "processing.retryButton": "Retry Execution",

    // Review Page
    "review.title": "Generated Campaign Deliverables",
    "review.subtitle": "Campaign Pack",
    "review.newCampaign": "Create Another Campaign",
    "review.downloadJson": "Download JSON Bundle",
    "review.auditPassed": "Grounding Audit Passed",
    "review.auditFlagged": "Grounding Review Flagged",
    "review.rationale": "💡 Strategic Positioning Rationale",
    "review.visualSpecTitle": "Visual Specs & AI Poster Studio",
    "review.generatePoster": "🎨 Generate Localized AI Poster Image",
    "review.generatingPoster": "Generating AI Poster (Wanx/DALL-E)...",
    "review.openHighRes": "Open High-Resolution Poster",
    "review.contentsTitle": "Deliverable Bundle Contents",
    "review.localizedCopyTitle": "Localized Campaign Copy",
    "review.copyHeadline": "Campaign Headline / Title",
    "review.copyBody": "Post Body / Caption",
    "review.copyCta": "Call to Action (CTA)",
    "review.hashtags": "Hashtags",
    "review.evidenceTitle": "Live Market Evidence & Discovered Signals",
  },
  ja: {
    // Navbar
    "nav.brand": "キャンペーンエージェント",
    "nav.subtitle": "ローカライズ AI",
    "nav.dashboard": "ダッシュボード",
    "nav.campaigns": "キャンペーン一覧",
    "nav.newCampaign": "新規キャンペーン",

    // Landing Hero
    "hero.badge": "訪日インバウンド・伝統工芸 AI",
    "hero.title1": "日本語の投稿を、",
    "hero.title2": "海外市場で選ばれる",
    "hero.title3": "キャンペーンへ。",
    "hero.tagline": "エビデンスに基づく市場特化型ローカライズ",
    "hero.desc": "Qwen-VLビジョン解析とライブ市場リサーチにより、翻訳では届かない文化的文脈を補います。事実は維持しながら最適な表現を生成します。",
    "hero.btnDashboard": "ダッシュボードを見る",
    "hero.btnCreate": "キャンペーンを作成",
    "hero.supportNote": "中国（RedNote / 小紅書）およびシンガポール（Instagram）に対応",

    // Landing Card Mockup
    "hero.mockupTitle": "桜藍工房 · 京都",
    "hero.mockupTarget": "中国 → RedNote キャンペーン",
    "hero.mockupStatus": "生成完了",
    "hero.mockupOpeningHook": "ローカライズされたフック",
    "hero.mockupHookText": "在京都町屋，亲手染出属于你的靛蓝手巾",
    "hero.mockupRow1": "信頼できる事実の検証",
    "hero.mockupRow2": "ライブ市場調査",
    "hero.mockupRow3": "根拠チェック＆監査",

    // Landing Features
    "features.title": "単なる直訳を超えたローカライズ",
    "features.subtitle": "市場特化型適応パイプライン",
    "feature1.title": "ライブ市場調査",
    "feature1.body": "RedNote MCP と Tavily でターゲット市場をリアルタイム調査。エンゲージメント要素を自動収集します。",
    "feature2.title": "証拠に基づく現地化",
    "feature2.body": "フック、価値提案、CTA、視覚表現をターゲットに再構成。ブランドの事実と固有の強みを維持します。",
    "feature3.title": "成果物パックのダウンロード",
    "feature3.body": "ローカライズコピー、証拠レポート、AIポスター、構造化JSONを1つのパッケージとして書き出します。",

    // Landing Workflow
    "workflow.title": "マルチエージェント・スウォームワークフロー",
    "workflow.subtitle": "段階的エージェントパイプライン",
    "step1": "ソース原稿",
    "step2": "ビジョン & リサーチ",
    "step3": "ローカライズ",
    "step4": "AIポスター生成",
    "step5": "事実監査",
    "step6": "成果物パック",

    // Footer
    "footer.brand": "訪日キャンペーンローカライザー · マルチエージェント・スウォーム",
    "footer.powered": "Powered by AI & Qwen-VL",

    // Dashboard
    "dashboard.title": "ダッシュボード",
    "dashboard.subtitle": "キャンペーン＆事業概要",
    "dashboard.recentCampaigns": "最近のキャンペーン",
    "dashboard.recentSubtitle": "過去のローカライズ成果物・エビデンス",
    "dashboard.activity": "エージェント・ライブアクティビティ",
    "dashboard.editProfile": "プロフィール編集",
    "dashboard.bookingLink": "公式予約ページ",
    "dashboard.trustedFacts": "検証済みのグラウンドトゥルース · 信頼できる事実",
    "dashboard.demoBadge": "デモ店舗",
    "dashboard.completed": "完了",
    "dashboard.pending": "調査未完了",
    "dashboard.draft": "下書き",
    "dashboard.signalsCount": "件の市場シグナル",

    // New Campaign Form
    "form.title": "新規ローカライズキャンペーン作成",
    "form.subtitle": "新規ローカライズリクエスト",
    "form.description": "日本語のソース投稿、写真、予約URL、ターゲット市場を入力してください。マルチエージェントがライブリサーチを実施し、証拠に基づいたキャンペーンを生成します。",
    "form.sourceCardTitle": "ソース原稿 & 複数画像",
    "form.sourceCardSub": "ソース投稿 & Qwen-VL 複数画像ビジョン解析",
    "form.imagesLabel": "キャンペーン画像（複数アップロード可 · Qwen-VL ビジョンAI）",
    "form.dragDrop": "画像を選択 (複数選択可) または ドラッグ＆ドロップ",
    "form.dragDropSub": "JPG / PNG / WebP（Qwen-VLが全画像を解析）",
    "form.addUrl": "+ 画像URLを追加",
    "form.urlPlaceholder": "画像URLを貼り付け (https://...)",
    "form.uploadedImages": "アップロード済み画像",
    "form.sourceCopyLabel": "日本語ソース投稿テキスト",
    "form.sourceCopyPlaceholder": "元の日本語投稿や説明テキストを貼り付けてください...",
    "form.targetCardTitle": "ターゲットプラットフォーム & 市場",
    "form.targetCardSub": "キャンペーンターゲット",
    "form.languageLabel": "出力言語",
    "form.detailsCardTitle": "ビジネス & キャンペーン詳細",
    "form.businessNameLabel": "店舗・事業者名",
    "form.categoryLabel": "カテゴリー",
    "form.bookingUrlLabel": "公式予約URL (必須)",
    "form.trustedFactsLabel": "事実行実リスト (1行に1つの事実)",
    "form.factsPlaceholder": "例：裏千家準教授、2009年〜VIPおもてなし、和菓子作り体験",
    "form.swarmInfo": "Qwen-VLビジョン解析、Qwen思考型リサーチ、および GMI Guardian リアルタイム事実監査を実行します。",
    "form.launchButton": "🚀 ローカライズエージェント実行 (リアルタイムSSE)",

    // Processing Page
    "processing.running": "エージェント・スウォーム実行中...",
    "processing.complete": "キャンペーン生成完了！",
    "processing.subtitle": "リアルタイム SSE エージェントパイプライン",
    "processing.elapsed": "経過時間",
    "processing.reviewButton": "成果物を見る",
    "processing.retryButton": "再実行する",

    // Review Page
    "review.title": "生成されたキャンペーン成果物",
    "review.subtitle": "キャンペーンパック",
    "review.newCampaign": "新しいキャンペーンを作成",
    "review.downloadJson": "JSONパックをダウンロード",
    "review.auditPassed": "事実監査に合格",
    "review.auditFlagged": "事実検証の指摘あり",
    "review.rationale": "💡 戦略的ポジショニング戦略",
    "review.visualSpecTitle": "ビジュアル仕様 & AIポスター",
    "review.generatePoster": "🎨 ローカライズAIポスター画像を生成",
    "review.generatingPoster": "AIポスター画像を生成中 (Wanx/DALL-E)...",
    "review.openHighRes": "高解像度ポスターを開く",
    "review.contentsTitle": "ダウンロード内容",
    "review.localizedCopyTitle": "ローカライズ済みコピー",
    "review.copyHeadline": "キャンペーンタイトル",
    "review.copyBody": "投稿本文 / キャプション",
    "review.copyCta": "予約 CTA",
    "review.hashtags": "ハッシュタグ",
    "review.evidenceTitle": "ライブ市場エビデンス & 発見されたシグナル",
  },
};

export type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key) => translations.en[key] || key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("app_lang") as Language;
    if (saved === "ja" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  function setLanguage(lang: Language) {
    setLanguageState(lang);
    localStorage.setItem("app_lang", lang);
  }

  function t(key: TranslationKey): string {
    return translations[language]?.[key] || translations.en[key] || key;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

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
    "form.title": "Create New Localized Campaign",
    "form.subtitle": "Multi-Agent Swarm (Qwen-VL + Qwen + GMI)",
    "form.target": "Campaign Target Platform",
    "form.businessName": "Business Name",
    "form.category": "Category",
    "form.location": "Location",
    "form.hours": "Hours / Schedule",
    "form.sourceCopy": "Japanese Source Copy / Post Text",
    "form.sourceCopyPlaceholder": "Enter the original Japanese social media text or website description...",
    "form.trustedFacts": "Trusted Facts (Bullet Points)",
    "form.trustedFactsHint": "Enter verified facts like pricing, duration, or special requirements (one per line)",
    "form.bookingUrl": "Booking URL",
    "form.images": "Upload Source Images",
    "form.dragDrop": "Drag & drop images here, or click to browse",
    "form.addUrl": "+ Add Image URL",
    "form.urlPlaceholder": "Paste direct image URL (https://...)",
    "form.launch": "🚀 Launch Agent Swarm Localization",
    "form.presillTitle": "💡 Pre-fill Example: KANA HATTORI (Tea & Wagashi)",
    "form.prefillButton": "Load KANA HATTORI Demo Data",

    // Processing Page
    "processing.running": "Agent Swarm Executing...",
    "processing.complete": "Campaign Generation Complete!",
    "processing.subtitle": "Live SSE Agent Pipeline Stream",
    "processing.elapsed": "Elapsed Time",
    "processing.reviewButton": "View Campaign Review Page",
    "processing.retryButton": "Retry Execution",

    // Review Page
    "review.title": "Generated Campaign Deliverables",
    "review.subtitle": "Campaign Pack",
    "review.newCampaign": "Create Another Campaign",
    "review.downloadJson": "Download JSON Bundle",
    "review.rationale": "Strategic Positioning Rationale",
    "review.visualSpec": "Campaign Visual Spec & AI Poster",
    "review.localizedCopy": "Localized Copy",
    "review.copyTitle": "Campaign Headline / Title",
    "review.copyBody": "Post Body / Caption",
    "review.copyCta": "Call to Action (CTA)",
    "review.hashtags": "Hashtags",
    "review.evidence": "Live Market Evidence & Signals",
    "review.generatePoster": "🎨 Generate Localized AI Campaign Poster",
    "review.generatingPoster": "Generating AI Poster (Wanx/DALL-E)...",
    "review.openHighRes": "🔗 Open High-Resolution Image",
    "review.bundleContents": "Bundle Contents",
  },
  ja: {
    // Navbar
    "nav.brand": "キャンペーンエージェント",
    "nav.subtitle": "ローカライズ AI",
    "nav.dashboard": "ダッシュボード",
    "nav.campaigns": "キャンペーン一覧",
    "nav.newCampaign": "新規キャンペーン",

    // Dashboard
    "dashboard.title": "ダッシュボード",
    "dashboard.subtitle": "キャンペーン・事業概要",
    "dashboard.recentCampaigns": "最近のキャンペーン",
    "dashboard.recentSubtitle": "過去のローカライズ成果物・エビデンス",
    "dashboard.activity": "エージェント・ライブアクティビティ",
    "dashboard.editProfile": "プロフィール編集",
    "dashboard.bookingLink": "公式予約ページ",
    "dashboard.trustedFacts": "検証済みのグラウンドトゥルース · 信頼できる事実",
    "dashboard.demoBadge": "デモ店舗",
    "dashboard.completed": "生成完了",
    "dashboard.pending": "調査未完了",
    "dashboard.draft": "下書き",
    "dashboard.signalsCount": "件の市場シグナル",

    // New Campaign Form
    "form.title": "新規ローカライズキャンペーン作成",
    "form.subtitle": "マルチエージェント・スウォーム (Qwen-VL + Qwen + GMI)",
    "form.target": "ターゲットプラットフォーム",
    "form.businessName": "事業・店舗名",
    "form.category": "カテゴリー",
    "form.location": "所在地",
    "form.hours": "営業時間・形態",
    "form.sourceCopy": "元となる日本語投稿・テキスト",
    "form.sourceCopyPlaceholder": "SNS投稿やウェブサイトの元の日本語テキストを入力...",
    "form.trustedFacts": "信頼できる事実（箇条書き）",
    "form.trustedFactsHint": "価格、所要時間、注意点などの事実を入力（1行に1項目）",
    "form.bookingUrl": "予約ページURL",
    "form.images": "参考画像をアップロード",
    "form.dragDrop": "画像をドラッグ＆ドロップ、またはクリックして選択",
    "form.addUrl": "+ 画像URLを追加",
    "form.urlPlaceholder": "画像URLを貼り付け (https://...)",
    "form.launch": "🚀 エージェント・スウォーム実行",
    "form.presillTitle": "💡 デモ用データ: KANA HATTORI（茶道＆和菓子）",
    "form.prefillButton": "KANA HATTORI デモデータを読み込む",

    // Processing Page
    "processing.running": "エージェント・スウォーム実行中...",
    "processing.complete": "キャンペーン生成完了！",
    "processing.subtitle": "リアルタイム SSE エージェントパイプライン",
    "processing.elapsed": "経過時間",
    "processing.reviewButton": "レビュー画面へ移動",
    "processing.retryButton": "再実行する",

    // Review Page
    "review.title": "生成されたキャンペーン成果物",
    "review.subtitle": "キャンペーンパック",
    "review.newCampaign": "新しいキャンペーンを作成",
    "review.downloadJson": "JSONパックをダウンロード",
    "review.rationale": "戦略的ポジショニング戦略",
    "review.visualSpec": "ビジュアル仕様＆AIポスター",
    "review.localizedCopy": "ローカライズ済みコピー",
    "review.copyTitle": "タイトル",
    "review.copyBody": "本文 / キャプション",
    "review.copyCta": "予約 CTA",
    "review.hashtags": "ハッシュタグ",
    "review.evidence": "ライブ市場エビデンス＆発見されたシグナル",
    "review.generatePoster": "🎨 ローカライズAIポスター画像を生成",
    "review.generatingPoster": "AIポスター画像を生成中 (Wanx/DALL-E)...",
    "review.openHighRes": "🔗 高解像度で開く",
    "review.bundleContents": "ダウンロード内容",
  },
};

type TranslationKey = keyof typeof translations.en;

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

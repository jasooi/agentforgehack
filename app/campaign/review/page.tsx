"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  DownloadIcon,
  FileJson2Icon,
  FileTextIcon,
  AlertOctagonIcon,
  SparklesIcon,
  Loader2Icon,
  ExternalLinkIcon,
  CopyIcon,
  EyeIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export default function CampaignReviewPage() {
  const { t } = useLanguage();
  const [pack, setPack] = useState<any>(null);

  // View Mode: "simple" (default clean Social Post Preview) or "technical" (Swarm Audit & JSON)
  const [viewMode, setViewMode] = useState<"simple" | "technical">("simple");

  // AI Poster Generation State
  const [generatingImage, setGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [imageGenError, setImageGenError] = useState<string | null>(null);

  // Copy Feedback State
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("campaign_pack");
    if (raw) {
      try {
        setPack(JSON.parse(raw));
      } catch {
        /* fallback */
      }
    }
  }, []);

  function handleDownloadJson() {
    if (!pack) return;
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `campaign_pack_${pack.target || "localized"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCopyFullPost() {
    if (!copy) return;
    const fullText = `${copy.title}\n\n${copy.body}\n\n👉 ${copy.callToAction}\n\n${copy.hashtags?.join(" ") || ""}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function handleGeneratePoster() {
    if (!pack?.visuals?.[0]) return;
    setGeneratingImage(true);
    setImageGenError(null);

    const visual = pack.visuals[0];

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline: visual.headline,
          subhead: visual.subhead,
          focusHint: visual.focusHint,
          aspectRatio: visual.aspectRatio || "3:4",
          target: pack.target || "china-rednote",
        }),
      });

      const data = await res.json();
      if (data.ok && data.imageUrl) {
        setGeneratedImageUrl(data.imageUrl);
      } else {
        setImageGenError(data.error || "Failed to generate AI poster image");
      }
    } catch (err: any) {
      setImageGenError(err.message || String(err));
    } finally {
      setGeneratingImage(false);
    }
  }

  const copy = pack?.copy;
  const visual = pack?.visuals?.[0];
  const verdict = pack?.groundingVerdict;
  const evidenceReport = pack?.evidenceReport;
  const isRedNote = pack?.target === "china-rednote";
  const isIndia = pack?.target === "india-instagram";

  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5">
          <div>
            <Link
              href="/campaign/new"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink/50 hover:text-ink transition-colors"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              {t("review.newCampaign")}
            </Link>
            <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
              {t("review.title")}
            </h1>
            <p className="mt-1 text-xs font-semibold text-crimson uppercase tracking-widest">
              {isRedNote
                ? "🇨🇳 China Market → RedNote (小红书)"
                : isIndia
                ? "🇮🇳 India Market → Instagram & WhatsApp"
                : "🇸🇬 Singapore Market → Instagram"}
            </p>
          </div>

          {/* View Mode Switcher Toggle */}
          <div className="flex items-center rounded-xl bg-black/5 p-1 border border-black/10">
            <button
              type="button"
              onClick={() => setViewMode("simple")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === "simple"
                  ? "bg-white text-ink shadow-sm"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              <EyeIcon className="h-3.5 w-3.5 text-crimson" />
              Social Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode("technical")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === "technical"
                  ? "bg-white text-ink shadow-sm"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              <SlidersHorizontalIcon className="h-3.5 w-3.5 text-indigo-600" />
              Technical Audit &amp; JSON
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SIMPLE VIEW MODE (Social Post Preview Centerpiece)               */}
        {/* ============================================================== */}
        {viewMode === "simple" && (
          <div className="mt-8 space-y-6">
            {/* Quick Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 border border-black/10 shadow-sm">
              <div className="flex items-center gap-2">
                <Badge className={verdict?.passed ? "bg-emerald-100 text-emerald-800" : "bg-pink-100 text-pink-800"}>
                  <CheckCircle2Icon className="mr-1 h-3 w-3" />
                  {verdict?.passed ? t("review.auditPassed") : t("review.auditFlagged")}
                </Badge>
                <span className="text-xs font-medium text-ink/60">
                  Ready to publish on {isRedNote ? "RedNote" : isIndia ? "Instagram / WhatsApp" : "Instagram"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button onClick={handleCopyFullPost} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
                  <CopyIcon className="mr-1.5 h-3.5 w-3.5" />
                  {copied ? "✓ Copied to Clipboard!" : "Copy Full Post Text"}
                </Button>
                <Button variant="outline" onClick={handleDownloadJson} className="text-xs">
                  <DownloadIcon className="mr-1.5 h-3.5 w-3.5" />
                  JSON
                </Button>
              </div>
            </div>

            {/* Platform Native Phone Preview Card */}
            <div className="mx-auto max-w-2xl rounded-3xl border-2 border-black/15 bg-white shadow-lift overflow-hidden">
              {/* Mockup Profile Bar */}
              <div className="flex items-center justify-between border-b border-black/5 bg-slate-50 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-crimson to-amber-500 text-white font-bold text-lg shadow-sm">
                    👘
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-ink">
                      {pack?.business?.name || "Kyoto Craft Studio"}
                    </h3>
                    <p className="text-[10px] text-ink/50">
                      Kyoto, Japan • Verified Host
                    </p>
                  </div>
                </div>
                <Badge className={isRedNote ? "bg-[#ff2442] text-white border-none font-bold" : isIndia ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white border-none font-bold" : "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none font-bold"}>
                  {isRedNote ? "小红书 REDNOTE" : isIndia ? "INDIA INSTAGRAM" : "INSTAGRAM"}
                </Badge>
              </div>

              {/* AI Campaign Poster Banner */}
              <div className="relative bg-slate-900 text-white p-4 text-center border-b border-black/10">
                {generatedImageUrl ? (
                  <div className="overflow-hidden rounded-xl border border-white/20 bg-black">
                    <img
                      src={generatedImageUrl}
                      alt="AI Campaign Poster"
                      className="max-h-96 w-full object-contain mx-auto"
                    />
                    <div className="p-2 bg-black/60 flex justify-center gap-2">
                      <a
                        href={generatedImageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-purple-300 hover:underline inline-flex items-center gap-1"
                      >
                        <ExternalLinkIcon className="h-3 w-3" />
                        {t("review.openHighRes")}
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 px-4 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl border border-white/10">
                    <SparklesIcon className="mx-auto h-8 w-8 text-purple-400 mb-2 animate-pulse" />
                    <p className="text-xs font-bold text-slate-200">
                      {visual?.headline || "Localized Visual Campaign Poster"}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto">
                      {visual?.subhead || "High-resolution marketing poster specified for " + (isRedNote ? "3:4 vertical RedNote feed" : "1:1 Instagram feed")}
                    </p>
                    <Button
                      onClick={handleGeneratePoster}
                      disabled={generatingImage}
                      className="mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-xs shadow-md"
                    >
                      {generatingImage ? (
                        <>
                          <Loader2Icon className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                          {t("review.generatingPoster")}
                        </>
                      ) : (
                        <>
                          <SparklesIcon className="mr-1.5 h-3.5 w-3.5" />
                          {t("review.generatePoster")}
                        </>
                      )}
                    </Button>
                  </div>
                )}
                {imageGenError && (
                  <p className="mt-2 text-xs text-red-400">⚠️ {imageGenError}</p>
                )}
              </div>

              {/* Localized Post Body */}
              <div className="p-6 space-y-4">
                {copy ? (
                  <>
                    <h2 className="text-base font-bold text-ink leading-snug">
                      {copy.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-ink/80 whitespace-pre-wrap">
                      {copy.body}
                    </p>

                    <div className="rounded-xl bg-emerald-50 p-3.5 border border-emerald-200/60">
                      <p className="text-xs font-bold text-emerald-900">
                        👉 {copy.callToAction}
                      </p>
                    </div>

                    {copy.hashtags?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {copy.hashtags.map((tag: string, idx: number) => (
                          <span
                            key={idx}
                            className="rounded-full bg-crimson-soft/70 px-2.5 py-0.5 text-[11px] font-medium text-crimson"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-ink/50">Campaign copy loading...</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TECHNICAL VIEW MODE (Swarm Audit, Evidence Signals & JSON)      */}
        {/* ============================================================== */}
        {viewMode === "technical" && (
          <div className="mt-8 space-y-6">
            {/* Strategic Rationale */}
            {pack?.rationale && (
              <Card className="border-indigo-100 bg-indigo-50/50 p-5 shadow-card">
                <h2 className="font-jp text-sm font-bold text-indigo-900 flex items-center gap-1.5">
                  {t("review.rationale")}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-indigo-800">
                  {pack.rationale}
                </p>
              </Card>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Deliverable Bundle Summary */}
              <Card className="p-6 shadow-card">
                <div className="mb-4">
                  <h2 className="font-jp text-base font-bold text-ink">
                    {t("review.contentsTitle")}
                  </h2>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-crimson">
                    JSON Export Bundle
                  </p>
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 rounded-xl border border-black/5 bg-canvas px-4 py-3 text-xs text-ink">
                    <FileJson2Icon className="h-4 w-4 text-crimson" />
                    Structured Campaign JSON Pack (Complete Export)
                  </li>
                  <li className="flex items-center gap-3 rounded-xl border border-black/5 bg-canvas px-4 py-3 text-xs text-ink">
                    <FileTextIcon className="h-4 w-4 text-crimson" />
                    Copy, Hashtags, and Verified Booking CTA
                  </li>
                </ul>
                <Button className="mt-4 w-full text-xs" onClick={handleDownloadJson}>
                  <DownloadIcon className="h-4 w-4 mr-1.5" />
                  {t("review.downloadJson")}
                </Button>
              </Card>

              {/* Grounding Audit & Verdict */}
              <Card className="p-6 shadow-card">
                <div className="mb-4">
                  <h2 className="font-jp text-base font-bold text-ink">
                    GMI Guardian Fact Audit
                  </h2>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-crimson">
                    Grounding Verdict
                  </p>
                </div>
                <div className="rounded-xl bg-canvas p-4 border border-black/5 space-y-2">
                  <Badge className={verdict?.passed ? "bg-emerald-100 text-emerald-800" : "bg-pink-100 text-pink-800"}>
                    {verdict?.passed ? t("review.auditPassed") : t("review.auditFlagged")}
                  </Badge>
                  <p className="text-xs text-ink/80 leading-relaxed">
                    {verdict?.reasoning || "All key business facts, prices, and booking links verified against trusted fact sheet."}
                  </p>
                </div>
              </Card>
            </div>

            {/* Live Market Signals */}
            <section className="mt-8">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  {t("review.evidenceTitle")}
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {evidenceReport?.signals?.map((sig: any, idx: number) => (
                  <Card key={idx} className="p-4 bg-white border border-black/10 shadow-sm">
                    <Badge className="bg-indigo-100 text-indigo-800 text-[10px] mb-1">
                      Signal {idx + 1}
                    </Badge>
                    <p className="text-xs font-medium text-ink">{sig.claim}</p>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

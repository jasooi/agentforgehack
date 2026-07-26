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
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CampaignReviewPage() {
  const [pack, setPack] = useState<any>(null);

  // AI Poster Generation State
  const [generatingImage, setGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [imageGenError, setImageGenError] = useState<string | null>(null);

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

  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/campaign/new"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink/50 hover:text-ink"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              Create Another Campaign
            </Link>
            <div>
              <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
                Generated Campaign Deliverables
              </h1>
              <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                Campaign Pack · {pack?.target === "china-rednote" ? "China → RedNote" : "Singapore → Instagram"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              className={
                verdict?.passed
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-pink-200 bg-pink-50 text-pink-700"
              }
            >
              {verdict?.passed ? (
                <>
                  <CheckCircle2Icon className="mr-1 h-3 w-3" /> Grounding Audit Passed
                </>
              ) : (
                <>
                  <AlertOctagonIcon className="mr-1 h-3 w-3" /> Grounding Review Flagged
                </>
              )}
            </Badge>
            <Button onClick={handleDownloadJson}>
              <DownloadIcon className="h-4 w-4 mr-1" />
              Download JSON Bundle
            </Button>
          </div>
        </div>

        {/* Strategic Rationale */}
        {pack?.rationale && (
          <Card className="mt-6 border-indigo-100 bg-indigo-50/50 p-5 shadow-card">
            <h2 className="font-jp text-sm font-bold text-indigo-900 flex items-center gap-1.5">
              💡 Strategic Positioning Rationale
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-indigo-800">
              {pack.rationale}
            </p>
          </Card>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* LEFT — visuals + AI Poster Generation CTA */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Visual Specs &amp; AI Poster Studio
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Visual Specs &amp; Wanx/DALL-E Poster Studio
                </p>
              </div>

              {visual ? (
                <div className="rounded-2xl border border-black/10 bg-canvas p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <Badge className="bg-indigo-100 text-indigo-800 border-none text-[10px]">
                      Aspect Ratio: {visual.aspectRatio || "3:4"}
                    </Badge>
                    <span className="text-xs text-ink/50 font-medium">Visual Poster Specification</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-0.5">
                      Main Headline
                    </span>
                    <h3 className="font-jp text-base font-bold text-ink">
                      {visual.headline}
                    </h3>
                  </div>
                  {visual.subhead && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40 block mb-0.5">
                        Sub Headline
                      </span>
                      <p className="font-jp text-xs text-ink/80">{visual.subhead}</p>
                    </div>
                  )}
                  {visual.focusHint && (
                    <div className="pt-2 border-t border-black/5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block mb-0.5">
                        🎯 Focus Hint
                      </span>
                      <p className="text-xs text-indigo-900">{visual.focusHint}</p>
                    </div>
                  )}

                  {/* AI Poster Image Generation CTA */}
                  <div className="pt-4 border-t border-black/10">
                    <Button
                      type="button"
                      onClick={handleGeneratePoster}
                      disabled={generatingImage}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 shadow-md"
                    >
                      {generatingImage ? (
                        <>
                          <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                          Generating AI Poster (Wanx/DALL-E)...
                        </>
                      ) : (
                        <>
                          <SparklesIcon className="mr-2 h-4 w-4" />
                          🎨 Generate Localized AI Poster Image
                        </>
                      )}
                    </Button>

                    {imageGenError && (
                      <p className="mt-2 text-xs text-red-600">
                        ⚠️ {imageGenError}
                      </p>
                    )}

                    {/* Display Generated AI Image */}
                    {generatedImageUrl && (
                      <div className="mt-4 rounded-xl border border-purple-200 bg-purple-50/50 p-3 text-center">
                        <p className="mb-2 text-xs font-bold text-purple-900 flex items-center justify-center gap-1">
                          <SparklesIcon className="h-3.5 w-3.5 text-purple-600" />
                          Generated AI Campaign Poster
                        </p>
                        <div className="overflow-hidden rounded-lg border border-purple-300 shadow-sm bg-black">
                          <img
                            src={generatedImageUrl}
                            alt="Generated AI Campaign Poster"
                            className="max-h-96 w-full object-contain mx-auto"
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-center gap-2">
                          <a
                            href={generatedImageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline"
                          >
                            <ExternalLinkIcon className="h-3.5 w-3.5" />
                            Open High-Resolution Poster
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-ink/50">Visual specs not loaded.</p>
              )}
            </Card>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Deliverable Bundle Contents
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Bundle contents
                </p>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-canvas px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-crimson shadow-card">
                    <FileJson2Icon className="h-4 w-4" />
                  </span>
                  <span className="font-jp text-sm text-ink">
                    Structured Campaign JSON Pack (Complete Export)
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-canvas px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-crimson shadow-card">
                    <FileTextIcon className="h-4 w-4" />
                  </span>
                  <span className="font-jp text-sm text-ink">
                    Copy, Hashtags, and Verified Booking CTA
                  </span>
                </li>
              </ul>
              <Button className="mt-4 w-full" onClick={handleDownloadJson}>
                <DownloadIcon className="h-4 w-4 mr-1" />
                Download JSON Bundle
              </Button>
            </Card>
          </div>

          {/* RIGHT — localized copy */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Localized Campaign Copy
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Localized Copy
                </p>
              </div>

              {copy ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-canvas p-4 border border-black/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-1">
                      Campaign Headline / Title
                    </span>
                    <p className="font-jp text-sm font-bold text-ink">{copy.title}</p>
                  </div>

                  <div className="rounded-xl bg-canvas p-4 border border-black/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-1">
                      Post Body / Caption
                    </span>
                    <p className="font-jp text-xs leading-relaxed text-ink whitespace-pre-wrap">
                      {copy.body}
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50/60 p-4 border border-emerald-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                      Call to Action (CTA)
                    </span>
                    <p className="font-jp text-xs font-bold text-emerald-900">
                      👉 {copy.callToAction}
                    </p>
                  </div>

                  {copy.hashtags?.length > 0 && (
                    <div className="rounded-xl bg-canvas p-4 border border-black/5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-2">
                        Hashtags
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {copy.hashtags.map((h: string, idx: number) => (
                          <span
                            key={idx}
                            className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-ink/50">Localized copy not loaded.</p>
              )}
            </Card>
          </div>
        </div>

        {/* Live Market Signals & Evidence */}
        <section className="mt-10">
          <div className="mb-4">
            <h2 className="font-jp text-xl font-bold tracking-tight text-ink">
              Live Market Evidence &amp; Discovered Signals
            </h2>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
              Live Evidence &amp; Discovered Market Signals
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {evidenceReport?.signals?.map((sig: any, idx: number) => (
              <Card key={idx} className="p-4 bg-white border border-black/10 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className="bg-indigo-100 text-indigo-800 text-[10px]">
                    Signal {idx + 1}
                  </Badge>
                </div>
                <p className="font-jp text-xs font-semibold text-ink">{sig.claim}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

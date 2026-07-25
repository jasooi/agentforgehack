"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  DownloadIcon,
  FileJson2Icon,
  FileTextIcon,
  ImageIcon,
  AlertOctagonIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CAROUSEL_SLIDES,
  COMPARISON_ROWS,
  EVIDENCE_ITEMS,
  SAMPLE_SOURCE_POST,
} from "@/lib/mock/data";

export default function CampaignReviewPage() {
  const [pack, setPack] = useState<any>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("campaign_pack");
    if (raw) {
      try {
        setPack(JSON.parse(raw));
      } catch {
        /* fallback below */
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
              新しいキャンペーンを作成
            </Link>
            <div>
              <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
                生成されたキャンペーンパック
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
                  <CheckCircle2Icon className="mr-1 h-3 w-3" /> GMI Guardian 事実検証合格
                </>
              ) : (
                <>
                  <AlertOctagonIcon className="mr-1 h-3 w-3" /> 事実指摘あり
                </>
              )}
            </Badge>
            <Button onClick={handleDownloadJson}>
              <DownloadIcon className="h-4 w-4 mr-1" />
              JSONをダウンロード
            </Button>
          </div>
        </div>

        {/* Strategic Rationale */}
        {pack?.rationale && (
          <Card className="mt-6 border-indigo-100 bg-indigo-50/50 p-5 shadow-card">
            <h2 className="font-jp text-sm font-bold text-indigo-900 flex items-center gap-1.5">
              💡 戦略的ポジショニング戦略 (Strategic Rationale)
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-indigo-800">
              {pack.rationale}
            </p>
          </Card>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* LEFT — visuals + pack */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  キャンペーンビジュアル仕様
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Campaign Visual Spec
                </p>
              </div>

              {visual ? (
                <div className="rounded-2xl border border-black/10 bg-canvas p-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <Badge className="bg-indigo-100 text-indigo-800 border-none text-[10px]">
                      Aspect Ratio: {visual.aspectRatio || "3:4"}
                    </Badge>
                    <span className="text-xs text-ink/50 font-medium">1-Slide Visual</span>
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
                </div>
              ) : (
                <p className="text-xs text-ink/50">ビジュアル仕様が読み込めませんでした。</p>
              )}
            </Card>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ダウンロード内容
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
                    構造化キャンペーンJSON (完全データ)
                  </span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-canvas px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-crimson shadow-card">
                    <FileTextIcon className="h-4 w-4" />
                  </span>
                  <span className="font-jp text-sm text-ink">
                    コピー &amp; ハッシュタグ &amp; 予約CTA
                  </span>
                </li>
              </ul>
              <Button className="mt-4 w-full" onClick={handleDownloadJson}>
                <DownloadIcon className="h-4 w-4 mr-1" />
                JSONパックをダウンロード
              </Button>
            </Card>
          </div>

          {/* RIGHT — localized copy */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ローカライズ済みコピー
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Localized Copy
                </p>
              </div>

              {copy ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-canvas p-4 border border-black/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-1">
                      タイトル / Title
                    </span>
                    <p className="font-jp text-sm font-bold text-ink">{copy.title}</p>
                  </div>

                  <div className="rounded-xl bg-canvas p-4 border border-black/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-1">
                      本文 / Body
                    </span>
                    <p className="font-jp text-xs leading-relaxed text-ink whitespace-pre-wrap">
                      {copy.body}
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50/60 p-4 border border-emerald-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                      予約 CTA / Call to Action
                    </span>
                    <p className="font-jp text-xs font-bold text-emerald-900">
                      👉 {copy.callToAction}
                    </p>
                  </div>

                  {copy.hashtags?.length > 0 && (
                    <div className="rounded-xl bg-canvas p-4 border border-black/5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block mb-2">
                        ハッシュタグ / Hashtags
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
                <p className="text-xs text-ink/50">ローカライズコピーを読み込めませんでした。</p>
              )}
            </Card>
          </div>
        </div>

        {/* Live Market Signals & Evidence */}
        <section className="mt-10">
          <div className="mb-4">
            <h2 className="font-jp text-xl font-bold tracking-tight text-ink">
              ライブ市場証拠 &amp; 発見されたシグナル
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

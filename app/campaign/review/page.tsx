"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  DownloadIcon,
  FileJson2Icon,
  FileTextIcon,
  ImageIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ComparisonTable,
  EvidenceAccordion,
  LocalizedFieldCard,
  VisualCarousel,
} from "@/components/campaign/ReviewComponents";
import {
  CAROUSEL_SLIDES,
  COMPARISON_ROWS,
  EVIDENCE_ITEMS,
  HASHTAGS,
  LOCALIZED_FIELDS,
} from "@/lib/mock/data";

const PACK_CONTENTS = [
  { icon: ImageIcon, label: "3枚のカルーセルPNG" },
  { icon: FileTextIcon, label: "コピー & ハッシュタグ (UTF-8)" },
  { icon: FileTextIcon, label: "証拠レポート (HTML)" },
  { icon: FileJson2Icon, label: "構造化キャンペーンJSON" },
];

export default function CampaignReviewPage() {
  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink/50 hover:text-ink"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              ダッシュボードに戻る
            </Link>
            <div>
              <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
                キャンペーンパック
              </h1>
              <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                Campaign Pack · China → RedNote
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2Icon className="h-3 w-3" /> 5 件のライブ証拠 ·
              根拠チェック済み
            </Badge>
            <Button>
              <DownloadIcon className="h-4 w-4" />
              ZIP をダウンロード
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* LEFT — visuals + pack */}
          <div className="space-y-6">
            <div>
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  キャンペーンビジュアル
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  3-slide carousel preview
                </p>
              </div>
              <VisualCarousel slides={CAROUSEL_SLIDES} />
              <p className="mt-2 text-xs text-ink/40">
                読み取り専用テンプレート。画像の切り抜きとテキスト重ねのみで、生成AIによる画像編集は行いません。
              </p>
            </div>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ダウンロード内容
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  ZIP contents
                </p>
              </div>
              <ul className="space-y-2.5">
                {PACK_CONTENTS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-canvas px-4 py-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-crimson shadow-card">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span className="font-jp text-sm text-ink">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
              <Button className="mt-4 w-full">
                <DownloadIcon className="h-4 w-4" />
                キャンペーンをダウンロード
              </Button>
            </Card>
          </div>

          {/* RIGHT — localized copy */}
          <div className="space-y-6">
            <div>
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ローカライズ済みコピー
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Localized copy · with Japanese meaning checks
                </p>
              </div>
              <div className="space-y-3">
                {LOCALIZED_FIELDS.map((f) => (
                  <LocalizedFieldCard key={f.key} field={f} />
                ))}
              </div>
            </div>

            <Card className="p-5 shadow-card">
              <p className="mb-3 font-jp text-sm font-semibold text-ink">
                ハッシュタグ{" "}
                <span className="text-xs font-normal text-ink/40">
                  Hashtags
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {HASHTAGS.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-indigo-craft/10 px-3 py-1.5 text-xs font-medium text-indigo-craft"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Market comparison */}
        <section className="mt-12">
          <div className="mb-4">
            <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
              市場比較
            </h2>
            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
              Japanese source vs. target market
            </p>
          </div>
          <ComparisonTable rows={COMPARISON_ROWS} />
        </section>

        {/* Evidence report */}
        <section className="mt-12">
          <div className="mb-2">
            <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
              証拠レポート
            </h2>
            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
              Evidence Report — retrieved evidence &amp; derived signals
            </p>
          </div>
          <p className="mb-4 flex flex-wrap items-center gap-3 text-xs text-ink/50">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-craft" />{" "}
              取得した証拠
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-crimson bg-crimson-soft" />{" "}
              推論（視覚的に区別）
            </span>
          </p>
          <EvidenceAccordion items={EVIDENCE_ITEMS} />
        </section>
      </main>
    </div>
  );
}

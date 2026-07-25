"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ImageIcon,
  LinkIcon,
  SparklesIcon,
  UploadIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CAMPAIGN_TARGETS, SAMPLE_SOURCE_POST } from "@/lib/mock/data";
import type { TargetKey } from "@/lib/types";

const MAX_CHARS = 1200;

export default function CampaignNewPage() {
  const router = useRouter();
  const [target, setTarget] = useState<TargetKey | null>("china");
  const [source, setSource] = useState(SAMPLE_SOURCE_POST);
  const [bookingUrl, setBookingUrl] = useState(
    "https://sakura-ai-kyoto.example.jp/book"
  );
  const [details, setDetails] = useState("");

  const canSubmit = Boolean(target && source.trim() && bookingUrl.trim());

  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div>
          <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
            キャンペーンを作成
          </h1>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            New localization request
          </p>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          日本語のソース投稿・画像1枚・予約URL・ターゲットを選ぶと、エージェントが
          市場をライブ調査し、証拠に基づくキャンペーンを生成します。
        </p>

        <form
          className="mt-8 grid gap-6 lg:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) router.push("/campaign/processing");
          }}
        >
          {/* LEFT — Source Post */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ソース投稿
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Source Post
                </p>
              </div>

              <label className="mb-2 block font-jp text-sm font-medium text-ink">
                画像（1枚・JPG / PNG / WebP・最大10MB）
              </label>
              <div className="flex h-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/[0.12] bg-canvas text-center transition-colors hover:border-crimson/40 hover:bg-crimson-soft/20">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-soft text-crimson">
                  <ImageIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-medium text-ink">
                  <UploadIcon className="mr-1 inline h-3.5 w-3.5" />
                  画像をアップロード
                </p>
                <p className="mt-1 text-xs text-ink/40">
                  クリックまたはドラッグ＆ドロップ
                </p>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="source"
                    className="font-jp text-sm font-medium text-ink"
                  >
                    日本語ソース投稿
                  </label>
                  <span
                    className={`text-xs ${
                      source.length > MAX_CHARS ? "text-crimson" : "text-ink/40"
                    }`}
                  >
                    {source.length} / {MAX_CHARS}
                  </span>
                </div>
                <textarea
                  id="source"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  rows={8}
                  maxLength={MAX_CHARS}
                  className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-4 font-jp text-sm leading-relaxed text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                  placeholder="日本語の投稿テキストを貼り付けてください"
                />
              </div>
            </Card>
          </div>

          {/* RIGHT — Target + details */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ターゲット市場
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Campaign Target (choose one)
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {CAMPAIGN_TARGETS.map((t) => {
                  const selected = target === t.key;
                  return (
                    <button
                      type="button"
                      key={t.key}
                      onClick={() => setTarget(t.key)}
                      className={`relative rounded-2xl border p-5 text-left outline-none transition-all focus-visible:ring-4 focus-visible:ring-crimson/15 ${
                        selected
                          ? "border-crimson bg-crimson-soft/50 shadow-lift"
                          : "border-black/[0.08] bg-white hover:border-crimson/25"
                      }`}
                    >
                      {selected && (
                        <CheckCircle2Icon className="absolute right-3 top-3 h-4 w-4 text-crimson" />
                      )}
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                        style={{ backgroundColor: t.accent }}
                      >
                        {t.platform.slice(0, 2)}
                      </span>
                      <p className="mt-3 font-jp text-sm font-semibold text-ink">
                        {t.marketJp} → {t.platform}
                      </p>
                      <p className="mt-0.5 text-xs text-ink/50">
                        出力：{t.languageJp}
                      </p>
                      <p className="mt-2 text-[11px] uppercase tracking-wider text-ink/40">
                        {t.research}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  キャンペーン詳細
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Campaign details
                </p>
              </div>

              <label
                htmlFor="booking"
                className="mb-2 block font-jp text-sm font-medium text-ink"
              >
                予約URL（http / https・必須）
              </label>
              <div className="relative">
                <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" />
                <input
                  id="booking"
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
                  className="w-full rounded-2xl border border-black/[0.1] bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                  placeholder="https://..."
                />
              </div>

              <label
                htmlFor="details"
                className="mb-2 mt-4 block font-jp text-sm font-medium text-ink"
              >
                商品・オファー・イベント詳細（任意）
              </label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-4 font-jp text-sm text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                placeholder="例：週末限定の割引、季節の新色など"
              />
            </Card>

            <div className="rounded-2xl border border-crimson/10 bg-crimson-soft/60 p-5">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/70">
                <Badge className="shrink-0 border-crimson/20 bg-crimson-soft text-crimson">
                  真実の境界
                </Badge>
                価格・所要時間・営業時間などのビジネス事実はプロフィールとソースからのみ取得され、
                裏付けのない主張は生成が拒否されます。
              </p>
            </div>

            <Button
              type="submit"
              disabled={!canSubmit}
              size="lg"
              className="w-full"
            >
              <SparklesIcon className="h-4 w-4" />
              キャンペーンを生成
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}

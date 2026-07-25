"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ImageIcon,
  LinkIcon,
  SparklesIcon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CAMPAIGN_TARGETS, SAMPLE_SOURCE_POST } from "@/lib/mock/data";
import type { TargetKey } from "@/lib/types";

const MAX_CHARS = 1200;

export default function CampaignNewPage() {
  const router = useRouter();
  const [target, setTarget] = useState<TargetKey>("china");
  const [source, setSource] = useState(SAMPLE_SOURCE_POST);
  const [bookingUrl, setBookingUrl] = useState(
    "https://sakura-ai-kyoto.example.jp/book"
  );
  const [businessName, setBusinessName] = useState("Sakura Ai Workshop");
  const [category, setCategory] = useState("Traditional Craft · Indigo Dyeing");
  const [location, setLocation] = useState("Higashiyama, Kyoto");
  const [details, setDetails] = useState("¥6,500 / person · 90 mins · English & Japanese");

  // Image Upload state
  const [imageUrl, setImageUrl] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileSelect(file: File) {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) return;

      const img = new Image();
      img.onerror = () => setImageUrl(result);
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          const MAX_DIM = 1024;

          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            } else {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);

          setImageUrl(canvas.toDataURL("image/jpeg", 0.85));
        } catch {
          setImageUrl(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDragOver(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
  }

  function clearImage() {
    setImageUrl("");
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const canSubmit = Boolean(target && source.trim() && bookingUrl.trim());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    const payload = {
      target: target === "china" ? "china-rednote" : "singapore-instagram",
      business: {
        name: businessName,
        category,
        location,
        hours: "10:00 - 17:00",
        trustedFacts: details
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
      sourceCopyJa: source,
      bookingUrl,
      imageUrl: imageUrl.trim() || undefined,
    };

    sessionStorage.setItem("campaign_input", JSON.stringify(payload));
    sessionStorage.removeItem("campaign_pack");
    router.push("/campaign/processing");
  }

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
          日本語のソース投稿・画像・予約URL・ターゲットを選ぶと、マルチエージェントが
          市場をライブ調査し、証拠に基づくキャンペーンを生成します。
        </p>

        <form className="mt-8 grid gap-6 lg:grid-cols-2" onSubmit={handleSubmit}>
          {/* LEFT — Source Post & Image */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ソース投稿 &amp; 画像
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Source Post &amp; Visual
                </p>
              </div>

              <label className="mb-2 block font-jp text-sm font-medium text-ink">
                キャンペーン画像 (Qwen-VL ビジョンAI解析)
              </label>

              <input
                id="campaign-file-input"
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />

              {!imageUrl ? (
                <label
                  htmlFor="campaign-file-input"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  className="flex h-40 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/[0.12] bg-canvas text-center transition-colors hover:border-crimson/40 hover:bg-crimson-soft/20 cursor-pointer p-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-soft text-crimson">
                    <ImageIcon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-medium text-ink">
                    <UploadIcon className="mr-1 inline h-3.5 w-3.5" />
                    画像を選択 または ドラッグ＆ドロップ
                  </p>
                  <p className="mt-1 text-xs text-ink/40">
                    JPG / PNG / WebP（Qwen-VLが自動解析）
                  </p>
                </label>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-black/5 p-2">
                  <img
                    src={imageUrl}
                    alt="Campaign visual preview"
                    className="h-44 w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-2">
                    <span className="text-xs font-medium text-ink/70 truncate max-w-[200px]">
                      {fileName || "画像プレビュー準備完了"}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={clearImage}
                      className="h-7 text-xs text-crimson"
                    >
                      <XIcon className="mr-1 h-3 w-3" /> 削除
                    </Button>
                  </div>
                </div>
              )}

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
                  rows={6}
                  maxLength={MAX_CHARS}
                  className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-4 font-jp text-sm leading-relaxed text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                  placeholder="日本語の投稿テキストを貼り付けてください"
                  required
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
                  Campaign Target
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
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ビジネス・キャンペーン詳細
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Business Details
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 mb-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink/70">
                    店舗・事業者名
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full rounded-xl border border-black/10 p-2.5 text-xs outline-none focus:border-crimson"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink/70">
                    カテゴリ
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-black/10 p-2.5 text-xs outline-none focus:border-crimson"
                    required
                  />
                </div>
              </div>

              <label
                htmlFor="booking"
                className="mb-2 block font-jp text-sm font-medium text-ink"
              >
                予約URL（必須）
              </label>
              <div className="relative mb-4">
                <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" />
                <input
                  id="booking"
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
                  className="w-full rounded-2xl border border-black/[0.1] bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                  placeholder="https://..."
                  required
                />
              </div>

              <label
                htmlFor="details"
                className="mb-2 block font-jp text-sm font-medium text-ink"
              >
                事実行実リスト (1行に1つの事実)
              </label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-3 font-jp text-xs text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                placeholder="例：料金 4,500円、所要時間90分、土日英語対応"
              />
            </Card>

            <div className="rounded-2xl border border-crimson/10 bg-crimson-soft/60 p-5">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/70">
                <Badge className="shrink-0 border-crimson/20 bg-crimson-soft text-crimson">
                  マルチエージェント
                </Badge>
                Qwen-VL、Qwen思考型リサーチ、および GMI Guardian によるリアルタイム根拠監査を実行します。
              </p>
            </div>

            <Button
              type="submit"
              disabled={!canSubmit}
              size="lg"
              className="w-full"
            >
              <SparklesIcon className="h-4 w-4" />
              キャンペーンを生成 (リアルタイムSSE)
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  ImageIcon,
  LinkIcon,
  PlusIcon,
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

interface UploadedImage {
  url: string;
  name: string;
}

export default function CampaignNewPage() {
  const router = useRouter();
  const [target, setTarget] = useState<TargetKey>("china");
  const [source, setSource] = useState(SAMPLE_SOURCE_POST);
  const [bookingUrl, setBookingUrl] = useState(
    "https://mindfulnessjourneys-japan.com/japanologyvideo"
  );
  const [businessName, setBusinessName] = useState("KANA HATTORI (服部 佳奈)");
  const [category, setCategory] = useState("英語 全国通訳案内士 · 茶道 裏千家 準教授");
  const [location, setLocation] = useState("大阪 / 京都");
  const [details, setDetails] = useState(
    "海外富裕層VIPの心を掴む、本質的な日本文化の教養とおもてなし\n2009年〜世界の富裕層VIPをおもてなし\n講座受講生 延べ1,400名以上、外部講座/研修登壇 50回以上\n茶道/能/狂言/三味線/日舞/和菓子を自ら学び続け、実体験に基づく生きた和の教養\n外国人向け茶道体験と和菓子作り体験（練り切り「花火」など季節の和菓子）"
  );

  // Multi-Image State
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [urlInput, setUrlInput] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function processFile(file: File) {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) return;

      const img = new Image();
      img.onerror = () => {
        setImages((prev) => [...prev, { url: result, name: file.name }]);
      };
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

          const compressed = canvas.toDataURL("image/jpeg", 0.85);
          setImages((prev) => [...prev, { url: compressed, name: file.name }]);
        } catch {
          setImages((prev) => [...prev, { url: result, name: file.name }]);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(processFile);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files) Array.from(files).forEach(processFile);
  }

  function handleDragOver(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
  }

  function addUrlImage() {
    if (!urlInput.trim()) return;
    setImages((prev) => [
      ...prev,
      { url: urlInput.trim(), name: `Web Image ${prev.length + 1}` },
    ]);
    setUrlInput("");
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  const canSubmit = Boolean(target && source.trim() && bookingUrl.trim());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    const imageUrls = images.map((i) => i.url);

    const payload = {
      target: target === "china" ? "china-rednote" : "singapore-instagram",
      business: {
        name: businessName,
        category,
        location,
        hours: "完全予約制",
        trustedFacts: details
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
      sourceCopyJa: source,
      bookingUrl,
      imageUrl: imageUrls[0] || undefined,
      imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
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
          日本語のソース投稿・複数画像・予約URL・ターゲットを選ぶと、マルチエージェントが
          市場をライブ調査し、証拠に基づくキャンペーンを生成します。
        </p>

        <form className="mt-8 grid gap-6 lg:grid-cols-2" onSubmit={handleSubmit}>
          {/* LEFT — Source Post & Multi-Image */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  ソース投稿 &amp; 複数画像
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Source Post &amp; Multi-Image Vision
                </p>
              </div>

              <label className="mb-2 block font-jp text-sm font-medium text-ink">
                キャンペーン画像 (複数アップロード可 · Qwen-VLビジョンAI解析)
              </label>

              <input
                id="campaign-multi-file-input"
                type="file"
                accept="image/*"
                multiple
                ref={fileInputRef}
                onChange={handleFilesSelected}
                className="hidden"
              />

              <label
                htmlFor="campaign-multi-file-input"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="flex h-32 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/[0.12] bg-canvas text-center transition-colors hover:border-crimson/40 hover:bg-crimson-soft/20 cursor-pointer p-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson-soft text-crimson mb-1">
                  <ImageIcon className="h-5 w-5" />
                </span>
                <p className="text-xs font-medium text-ink">
                  <UploadIcon className="mr-1 inline h-3.5 w-3.5" />
                  画像を選択 (複数選択可) または ドラッグ＆ドロップ
                </p>
                <p className="mt-0.5 text-[11px] text-ink/40">
                  JPG / PNG / WebP（Qwen-VLが全画像をAI解析）
                </p>
              </label>

              {/* Add image URL option */}
              <div className="mt-3 flex gap-2">
                <input
                  type="url"
                  placeholder="https://..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 rounded-xl border border-black/10 px-3 py-1.5 text-xs outline-none focus:border-crimson"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addUrlImage}
                  className="text-xs"
                >
                  <PlusIcon className="mr-1 h-3 w-3" /> 画像URLを追加
                </Button>
              </div>

              {/* Uploaded Images Gallery Grid */}
              {images.length > 0 && (
                <div className="mt-4 space-y-2">
                  <span className="text-xs font-semibold text-ink/70">
                    アップロード済み画像 ({images.length}枚)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="group relative h-24 overflow-hidden rounded-xl border border-black/15 bg-black/5"
                      >
                        <img
                          src={img.url}
                          alt={`Uploaded visual ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-bold text-white">
                          #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute right-1 top-1 rounded-full bg-red-600/80 p-1 text-white opacity-90 transition-opacity hover:bg-red-700"
                          title="削除"
                        >
                          <XIcon className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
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
                  rows={7}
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
                rows={5}
                className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-3 font-jp text-xs text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                placeholder="例：裏千家準教授、2009年〜VIPおもてなし、和菓子作り体験"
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

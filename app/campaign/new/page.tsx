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
  const [category, setCategory] = useState("Licensed Interpreter Guide · Urasenke Tea Associate Professor");
  const [location, setLocation] = useState("Osaka / Kyoto, Japan");
  const [details, setDetails] = useState(
    "Authentic Japanese cultural education & hospitality for global VIPs\nHosting high-net-worth VIPs since 2009\n1,400+ workshop students, 50+ corporate seminars\nLived tea ceremony, Noh, Kyogen, Shamisen, Japanese dance & Wagashi experience\nPrivate tea ceremony & hands-on Wagashi making (Nerikiri Hanabi seasonal sweet)"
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

    const targetMap: Record<TargetKey, string> = {
      china: "china-rednote",
      singapore: "singapore-instagram",
      india: "india-instagram",
    };

    const payload = {
      target: targetMap[target] || "china-rednote",
      business: {
        name: businessName,
        category,
        location,
        hours: "By Private Reservation",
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
            Create Localized Campaign
          </h1>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            New localization request
          </p>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          Provide Japanese source posts, photos, booking URL, and target market. The multi-agent swarm will conduct live market research and synthesize an evidence-grounded campaign.
        </p>

        <form className="mt-8 grid gap-6 lg:grid-cols-2" onSubmit={handleSubmit}>
          {/* LEFT — Source Post & Multi-Image */}
          <div className="space-y-6">
            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Source Copy &amp; Multi-Image Visuals
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Source Post &amp; Qwen-VL Multi-Image Analysis
                </p>
              </div>

              <label className="mb-2 block font-jp text-sm font-medium text-ink">
                Campaign Images (Multi-image upload · Qwen-VL Vision AI)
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
                  Select Images (Multiple allowed) or Drag &amp; Drop
                </p>
                <p className="mt-0.5 text-[11px] text-ink/40">
                  JPG / PNG / WebP (Qwen-VL analyzes all photos sequentially)
                </p>
              </label>

              {/* Add image URL option */}
              <div className="mt-3 flex gap-2">
                <input
                  type="url"
                  placeholder="Paste image URL (https://...)"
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
                  <PlusIcon className="mr-1 h-3 w-3" /> + Add Image URL
                </Button>
              </div>

              {/* Uploaded Images Gallery Grid */}
              {images.length > 0 && (
                <div className="mt-4 space-y-2">
                  <span className="text-xs font-semibold text-ink/70">
                    Uploaded Source Images ({images.length})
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
                          title="Remove"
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
                    Japanese Source Copy / Post Text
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
                  placeholder="Paste original Japanese post or workshop copy..."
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
                  Target Platform &amp; Market
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Campaign Target
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {CAMPAIGN_TARGETS.map((t) => {
                  const selected = target === t.key;
                  return (
                    <button
                      type="button"
                      key={t.key}
                      onClick={() => setTarget(t.key)}
                      className={`relative rounded-2xl border p-4 text-left outline-none transition-all focus-visible:ring-4 focus-visible:ring-crimson/15 ${
                        selected
                          ? "border-crimson bg-crimson-soft/50 shadow-lift"
                          : "border-black/[0.08] bg-white hover:border-crimson/25"
                      }`}
                    >
                      {selected && (
                        <CheckCircle2Icon className="absolute right-2.5 top-2.5 h-4 w-4 text-crimson" />
                      )}
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white mb-2"
                        style={{ backgroundColor: t.accent }}
                      >
                        {t.platform.slice(0, 2)}
                      </span>
                      <p className="font-jp text-xs font-semibold text-ink leading-tight">
                        {t.market}
                      </p>
                      <p className="mt-0.5 text-[10px] text-ink/60 font-medium">
                        {t.platform}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Business &amp; Campaign Details
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Business Details
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 mb-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink/70">
                    Business / Master Name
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
                    Category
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
                Official Booking URL (Required)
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
                Verified Facts List (1 Fact Per Line)
              </label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={5}
                className="w-full resize-none rounded-2xl border border-black/[0.1] bg-white p-3 font-jp text-xs text-ink outline-none focus:border-crimson/40 focus:ring-4 focus:ring-crimson/10"
                placeholder="Example: Urasenke Associate Professor, hosting VIPs since 2009, Wagashi tea ceremony"
              />
            </Card>

            <div className="rounded-2xl border border-crimson/10 bg-crimson-soft/60 p-5">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/70">
                <Badge className="shrink-0 border-crimson/20 bg-crimson-soft text-crimson">
                  Multi-Agent Swarm
                </Badge>
                Executes Qwen-VL vision analysis, Qwen reasoning research, and real-time GMI Guardian fact auditing.
              </p>
            </div>

            <Button
              type="submit"
              disabled={!canSubmit}
              size="lg"
              className="w-full"
            >
              <SparklesIcon className="h-4 w-4" />
              🚀 Launch Agent Swarm Localization (Live SSE)
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}

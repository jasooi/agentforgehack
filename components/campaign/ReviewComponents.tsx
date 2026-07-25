"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  HeartIcon,
  LightbulbIcon,
  MessageCircleIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ComparisonRow,
  EvidenceItem,
  LocalizedField,
} from "@/lib/types";

export function VisualCarousel({
  slides,
}: {
  slides: { image: string; overlayTitle: string; overlaySub: string }[];
}) {
  const [i, setI] = useState(0);
  const go = (d: number) =>
    setI((prev) => (prev + d + slides.length) % slides.length);
  const slide = slides[i];

  return (
    <Card className="overflow-hidden shadow-card">
      <div className="relative aspect-[4/5] bg-ink/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={`カルーセル ${i + 1} 枚目：${slide.overlayTitle}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-bold leading-snug">
                {slide.overlayTitle}
              </p>
              <p className="mt-1 text-sm text-white/80">{slide.overlaySub}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={() => go(-1)}
          aria-label="前のスライド"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink shadow-card outline-none hover:bg-white focus-visible:ring-4 focus-visible:ring-white/50"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="次のスライド"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink shadow-card outline-none hover:bg-white focus-visible:ring-4 focus-visible:ring-white/50"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-2 py-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`スライド ${idx + 1} へ`}
            className={`h-2 rounded-full transition-all ${
              idx === i ? "w-6 bg-crimson" : "w-2 bg-black/15"
            }`}
          />
        ))}
      </div>
    </Card>
  );
}

export function LocalizedFieldCard({ field }: { field: LocalizedField }) {
  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-card">
      <div className="mb-2 flex items-center gap-2">
        <span className="font-jp text-xs font-semibold text-ink">
          {field.labelJp}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-ink/40">
          {field.labelEn}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-ink">{field.value}</p>
      <p className="mt-3 rounded-xl bg-canvas px-3 py-2.5 font-jp text-xs leading-relaxed text-ink/60">
        {field.meaningCheckJp}
      </p>
      {(field.factRefs.length > 0 || field.signalRefs.length > 0) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {field.factRefs.map((r) => (
            <Badge
              key={r}
              className="border-indigo-craft/20 bg-indigo-craft/10 text-indigo-craft"
            >
              <ShieldCheckIcon className="h-3 w-3" />
              {r}
            </Badge>
          ))}
          {field.signalRefs.map((r) => (
            <Badge
              key={r}
              className="border-crimson/20 bg-crimson-soft text-crimson"
            >
              <LightbulbIcon className="h-3 w-3" />
              {r}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-card">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-canvas text-left">
            <th className="px-4 py-3 font-jp text-xs font-semibold text-ink/60">
              観点
            </th>
            <th className="px-4 py-3 font-jp text-xs font-semibold text-ink/60">
              日本語ソース
            </th>
            <th className="px-4 py-3 font-jp text-xs font-semibold text-crimson">
              ターゲット市場
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.dimensionEn}
              className="border-t border-black/[0.06] align-top"
            >
              <td className="px-4 py-3">
                <p className="font-jp text-xs font-semibold text-ink">
                  {row.dimensionJp}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-ink/40">
                  {row.dimensionEn}
                </p>
              </td>
              <td className="px-4 py-3 font-jp text-xs leading-relaxed text-ink/70">
                {row.source}
              </td>
              <td className="bg-crimson-soft/40 px-4 py-3 font-jp text-xs leading-relaxed text-ink">
                {row.target}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EvidenceAccordion({ items }: { items: EvidenceItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isOpen = open === item.id;
        const isInference = item.kind === "inference";
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-shadow ${
              isInference
                ? "border-dashed border-crimson/40 bg-crimson-soft/30"
                : isOpen
                ? "border-crimson/20 bg-white shadow-card"
                : "border-black/[0.06] bg-white"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
            >
              <Badge
                className={
                  isInference
                    ? "border-crimson/20 bg-crimson-soft text-crimson"
                    : "border-indigo-craft/20 bg-indigo-craft/10 text-indigo-craft"
                }
              >
                {isInference ? (
                  <LightbulbIcon className="h-3 w-3" />
                ) : (
                  <ShieldCheckIcon className="h-3 w-3" />
                )}
                {isInference ? "推論 · Inference" : item.provider}
              </Badge>
              <span className="min-w-0 flex-1 truncate font-jp text-sm text-ink">
                {item.title}
              </span>
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 text-ink/40 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="border-t border-black/[0.06] px-4 py-3 text-sm">
                    <p className="leading-relaxed text-ink/70">{item.excerpt}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink/50">
                      <span className="inline-flex items-center gap-1">
                        <ExternalLinkIcon className="h-3 w-3" />
                        {item.url}
                      </span>
                      <span>
                        {item.publishedAt
                          ? `公開 ${item.publishedAt}`
                          : "公開日不明（recent とは表示しません）"}
                      </span>
                      <span>取得 {item.retrievedAt}</span>
                    </div>
                    {item.engagement && (
                      <div className="mt-2 flex items-center gap-4 text-xs text-ink/50">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheckIcon className="h-3 w-3" /> 保存{" "}
                          {item.engagement.saves?.toLocaleString()}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <HeartIcon className="h-3 w-3" /> いいね{" "}
                          {item.engagement.likes?.toLocaleString()}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircleIcon className="h-3 w-3" /> コメント{" "}
                          {item.engagement.comments?.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

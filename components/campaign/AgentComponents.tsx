"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangleIcon,
  CheckIcon,
  Loader2Icon,
  RotateCcwIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PipelineStage, StageStatus } from "@/lib/types";

const STATUS_META: Record<
  StageStatus,
  { tone: string; jp: string; en: string }
> = {
  completed: {
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    jp: "完了",
    en: "Completed",
  },
  running: {
    tone: "bg-crimson-soft text-crimson border-crimson/20",
    jp: "実行中",
    en: "Running",
  },
  pending: {
    tone: "bg-black/[0.04] text-ink/70 border-black/[0.06]",
    jp: "待機中",
    en: "Waiting",
  },
  failed: {
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    jp: "失敗",
    en: "Failed",
  },
};

export function StatusBadge({ status }: { status: StageStatus }) {
  const meta = STATUS_META[status];
  return (
    <Badge className={`${meta.tone} gap-1.5 text-xs`}>
      {status === "running" && <Loader2Icon className="h-3 w-3 animate-spin" />}
      {status === "completed" && <CheckIcon className="h-3 w-3" />}
      {status === "failed" && <AlertTriangleIcon className="h-3 w-3" />}
      {meta.en}
    </Badge>
  );
}

export function AgentCard({
  stage,
  index,
}: { stage: PipelineStage; index: number }) {
  const active = stage.status === "running";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.4 }}
    >
      <Card
        className={`p-6 transition-all shadow-card ${
          active
            ? "border-crimson/30 ring-1 ring-crimson/20 shadow-lift"
            : ""
        } ${stage.status === "pending" ? "opacity-60" : ""}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                stage.status === "completed"
                  ? "bg-emerald-50 text-emerald-700"
                  : active
                  ? "bg-crimson text-white"
                  : "bg-black/[0.04] text-ink/50"
              }`}
            >
              {stage.status === "completed" ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                index + 1
              )}
            </span>
            <div>
              <h3 className="font-jp text-sm font-semibold text-ink">
                {stage.nameEn || stage.nameJp}
              </h3>
              <p className="text-[11px] uppercase tracking-wider text-ink/40">
                {stage.nameJp}
              </p>
            </div>
          </div>
          <StatusBadge status={stage.status} />
        </div>

        {active && (
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
            <motion.div
              className="h-full w-1/3 rounded-full bg-crimson"
              animate={{ x: ["-100%", "300%"] }}
              transition={{
                repeat: Infinity,
                duration: 1.4,
                ease: "easeInOut",
              }}
            />
          </div>
        )}

        {stage.logs.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-black/[0.06] pt-3">
            {stage.logs.map((log, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-ink/60"
              >
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-ink/30" />
                <span className="font-mono">{log}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </motion.div>
  );
}

export function AgentTimeline({ stages }: { stages: PipelineStage[] }) {
  const currentIndex = stages.findIndex((s) => s.status === "running");
  const doneCount = stages.filter((s) => s.status === "completed").length;
  return (
    <div className="rounded-2xl border border-white/80 bg-white p-6 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/40">
          Agent Swarm Progress
        </p>
        <span className="text-xs text-ink/50">
          {doneCount} / {stages.length} Completed
        </span>
      </div>
      <div className="flex items-center gap-2">
        {stages.map((s) => {
          const done = s.status === "completed";
          const running = s.status === "running";
          return (
            <div key={s.id} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className={`h-1.5 w-full rounded-full ${
                  done
                    ? "bg-emerald-500"
                    : running
                    ? "bg-crimson"
                    : "bg-black/[0.08]"
                }`}
              />
              <span className="text-center text-[10px] leading-tight text-ink/50">
                {s.nameEn}
              </span>
            </div>
          );
        })}
      </div>
      {currentIndex >= 0 && (
        <p className="mt-3 font-jp text-xs text-ink/60">
          Current Stage: {stages[currentIndex].nameEn || stages[currentIndex].nameJp}
        </p>
      )}
    </div>
  );
}

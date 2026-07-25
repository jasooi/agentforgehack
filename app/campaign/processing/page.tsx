"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2Icon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AgentCard, AgentTimeline } from "@/components/campaign/AgentComponents";
import { PIPELINE_STAGES } from "@/lib/mock/data";
import type { PipelineStage } from "@/lib/types";

const ELAPSED_START = 6;

export default function CampaignProcessingPage() {
  const router = useRouter();
  const [stages, setStages] = useState<PipelineStage[]>(PIPELINE_STAGES);
  const [elapsed, setElapsed] = useState(ELAPSED_START);

  useEffect(() => {
    const advance = setInterval(() => {
      setStages((prev) => {
        const runningIdx = prev.findIndex((s) => s.status === "running");
        if (runningIdx === -1) return prev;
        return prev.map((s, i) => {
          if (i === runningIdx) return { ...s, status: "completed" as const };
          if (i === runningIdx + 1)
            return {
              ...s,
              status: "running" as const,
              logs:
                s.logs.length > 0
                  ? s.logs
                  : ["処理を開始しました…", "スキーマ検証済みの構造化JSONを生成中"],
            };
          return s;
        });
      });
    }, 1600);

    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => {
      clearInterval(advance);
      clearInterval(timer);
    };
  }, []);

  const allDone = stages.every((s) => s.status === "completed");

  useEffect(() => {
    if (allDone) {
      const t = setTimeout(() => router.push("/campaign/review"), 1200);
      return () => clearTimeout(t);
    }
  }, [allDone, router]);

  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Loader2Icon className="h-5 w-5 animate-spin text-crimson" />
              <h1 className="font-jp text-2xl font-bold text-ink">
                {allDone ? "キャンペーンを生成しました" : "キャンペーンを生成中"}
              </h1>
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-crimson">
              {allDone
                ? "Generation complete"
                : "Bounded agent pipeline running"}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-2xl font-bold text-ink">
              {elapsed}s
              <span className="text-sm font-normal text-ink/40"> / 120s</span>
            </p>
            <p className="text-xs text-ink/40">目標 90 秒以内</p>
          </div>
        </div>

        <div className="mt-6">
          <AgentTimeline stages={stages} />
        </div>

        <div className="mt-6 space-y-4">
          {stages.map((stage, i) => (
            <AgentCard key={stage.id} stage={stage} index={i} />
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Button variant="outline" onClick={() => router.push("/campaign/review")}>
            レビューへスキップ
          </Button>
        </div>

        <Card className="mt-6 border-white/80 bg-white/70 p-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink/50">
            <span className="font-semibold uppercase tracking-widest text-ink/40">
              Transparency
            </span>
            <motion.span
              initial={{ opacity: 0.4 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ● Sandbox: active
            </motion.span>
            <span>Runtime: healthy</span>
          </div>
        </Card>
      </main>
    </div>
  );
}

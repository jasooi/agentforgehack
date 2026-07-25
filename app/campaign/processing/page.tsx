"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Loader2Icon, AlertTriangleIcon, ArrowRightIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AgentCard, AgentTimeline } from "@/components/campaign/AgentComponents";
import type { PipelineStage } from "@/lib/types";

const INITIAL_STAGES: PipelineStage[] = [
  {
    id: "s0",
    nameJp: "Qwen-VL ビジョンAI解析",
    nameEn: "Qwen-VL Image Vision Analysis",
    status: "pending",
    logs: [],
  },
  {
    id: "s1",
    nameJp: "信頼できる事実の抽出と検証",
    nameEn: "Extract & validate Trusted Facts",
    status: "pending",
    logs: [],
  },
  {
    id: "s2",
    nameJp: "市場エビデンスのリサーチ",
    nameEn: "Search live market evidence",
    status: "pending",
    logs: [],
  },
  {
    id: "s3",
    nameJp: "ローカライズコピーの生成",
    nameEn: "Synthesize localized campaign copy",
    status: "pending",
    logs: [],
  },
  {
    id: "s4",
    nameJp: "GMI Guardian 事実監査",
    nameEn: "Fact-check with GMI Guardian",
    status: "pending",
    logs: [],
  },
];

export default function CampaignProcessingPage() {
  const router = useRouter();
  const [stages, setStages] = useState<PipelineStage[]>(INITIAL_STAGES);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const streamStartedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (streamStartedRef.current) return;
    streamStartedRef.current = true;

    const rawInput = sessionStorage.getItem("campaign_input");
    if (!rawInput) {
      startStream({
        target: "china-rednote",
        business: {
          name: "KANA HATTORI",
          category: "英語 全国通訳案内士 · 茶道 裏千家 準教授",
          location: "大阪 / 京都",
          hours: "完全予約制",
          trustedFacts: [
            "海外富裕層VIPの心を掴む、本質的な日本文化の教養とおもてなし",
            "2009年〜世界の富裕層VIPをおもてなし",
            "練り切り「花火」など季節の和菓子と外国人向け茶道手ほどき",
          ],
        },
        sourceCopyJa:
          "外国人向け茶道体験と和菓子作り体験を学ぶためにはるばる香川から大阪までお越しくださった茶道動画講座受講生様。パワフル！本日和菓子作り体験をしていただいたのは練り切り「花火」。夜空でパッと開く花火に見えるように夜空のようなガラスのお皿にのせました🌌",
        bookingUrl: "https://mindfulnessjourneys-japan.com/japanologyvideo",
      });
      return;
    }

    try {
      const payload = JSON.parse(rawInput);
      startStream(payload);
    } catch {
      setError("Invalid campaign input data");
    }
  }, []);

  async function startStream(payload: any) {
    setError(null);

    const hasImages = Boolean(payload.imageUrl || (payload.imageUrls && payload.imageUrls.length > 0));

    // Initial stage update
    setStages((prev) =>
      prev.map((s) => {
        if (s.id === "s0") {
          return hasImages
            ? { ...s, status: "running", logs: ["Qwen-VL ビジョン解析エンジンを初期化中..."] }
            : { ...s, status: "completed", logs: ["画像なし：ビジョン解析をスキップ"] };
        }
        if (s.id === "s1") {
          return { ...s, status: "running", logs: ["ビジネス基本事実とソース投稿を読み込み中..."] };
        }
        return s;
      })
    );

    try {
      const response = await fetch("/api/localize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "text/event-stream",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Server responded with ${response.status}`);
      }

      if (!response.body) {
        throw new Error("No response stream available");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ")) {
            const jsonStr = trimmed.slice(6);
            try {
              const data = JSON.parse(jsonStr);
              if (data.type === "step") {
                handleStepEvent(data);
              } else if (data.type === "result" && data.ok) {
                sessionStorage.setItem("campaign_pack", JSON.stringify(data.pack));
                setDone(true);
                setStages((prev) =>
                  prev.map((s) => ({ ...s, status: "completed" }))
                );
                setTimeout(() => router.push("/campaign/review"), 1000);
              } else if (data.type === "error") {
                throw new Error(data.error || "Execution error in pipeline");
              }
            } catch (err: any) {
              if (err.message && err.message !== "Unexpected end of JSON input") {
                console.error("SSE parse error:", err);
              }
            }
          }
        }
      }
    } catch (err: any) {
      setError(err.message || String(err));
      setStages((prev) =>
        prev.map((s) => (s.status === "running" ? { ...s, status: "pending" } : s))
      );
    }
  }

  function handleStepEvent(data: any) {
    const phase = data.phase;
    const msg = `[${data.agent}] ${data.message}`;

    setStages((prev) =>
      prev.map((s) => {
        if (phase === "vision" && s.id === "s0") {
          return {
            ...s,
            status: data.status === "done" ? "completed" : "running",
            logs: [...s.logs, msg],
          };
        }
        if (phase === "facts" && s.id === "s1") {
          return {
            ...s,
            status: data.status === "done" ? "completed" : "running",
            logs: [...s.logs, msg],
          };
        }
        if (phase === "research" && s.id === "s2") {
          return {
            ...s,
            status: data.status === "done" ? "completed" : "running",
            logs: [...s.logs, msg],
          };
        }
        if (phase === "localize" && s.id === "s3") {
          return {
            ...s,
            status: "running",
            logs: [...s.logs, msg],
          };
        }
        if (phase === "guardian" && s.id === "s4") {
          return {
            ...s,
            status: data.passed ? "completed" : "running",
            logs: [...s.logs, msg],
          };
        }
        return s;
      })
    );
  }

  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Loader2Icon className="h-5 w-5 animate-spin text-crimson" />
              <h1 className="font-jp text-2xl font-bold text-ink">
                {done ? "キャンペーンを生成しました" : "エージェント・スウォーム実行中"}
              </h1>
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-crimson">
              {done ? "Generation complete" : "Live SSE Agent Pipeline Stream"}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-2xl font-bold text-ink">
              {elapsed}s
            </p>
            <p className="text-xs text-ink/40">リアルタイム進捗</p>
          </div>
        </div>

        {error && (
          <Card className="mt-6 border-red-200 bg-red-50 p-4 text-red-700">
            <div className="flex items-center gap-2 font-bold text-sm">
              <AlertTriangleIcon className="h-4 w-4" />
              エラーが発生しました
            </div>
            <p className="mt-1 text-xs">{error}</p>
            <Button
              size="sm"
              className="mt-3"
              onClick={() => {
                streamStartedRef.current = false;
                window.location.reload();
              }}
            >
              再実行する
            </Button>
          </Card>
        )}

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
            レビュー画面へ <ArrowRightIcon className="ml-1 h-3.5 w-3.5" />
          </Button>
        </div>
      </main>
    </div>
  );
}

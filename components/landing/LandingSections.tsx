"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  FileTextIcon,
  GlobeIcon,
  LanguagesIcon,
  PackageIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute right-[-15%] top-[-18%] -z-10 h-[560px] w-[560px] rounded-full bg-[#FFD9BC] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-38%] left-[26%] -z-10 h-[340px] w-[500px] rounded-full bg-[#FFEBC7] blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <Badge className="mb-5 border-crimson/20 bg-crimson-soft text-crimson">
            <SparklesIcon className="h-3.5 w-3.5" />
            Inbound Tourism &amp; Cultural Craft AI
          </Badge>
          <h1 className="font-jp text-4xl font-bold leading-[1.2] tracking-tight text-ink md:text-5xl">
            Transform Japanese Posts into
            <br />
            Market-Native <span className="text-crimson">Campaigns</span>.
          </h1>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            Evidence-backed, market-specific localization
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">
            Bridge cultural context gaps using Qwen-VL vision analysis and live market research. Generate platform-optimized campaigns while preserving core business facts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button size="lg">
                Explore Dashboard
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/campaign/new">
              <Button size="lg" variant="outline">
                Create Campaign
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-ink/50">
            <CheckCircle2Icon className="h-4 w-4 text-emerald-600" />
            Supports China (RedNote / 小红书) &amp; Singapore (Instagram)
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <Card className="overflow-hidden border-white/80 shadow-lift">
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
              <div>
                <p className="font-jp text-sm font-bold text-ink">
                  Kyoto Indigo Craft Studio
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
                  China → RedNote Campaign
                </p>
              </div>
              <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
                <CheckCircle2Icon className="h-3 w-3" /> Completed
              </Badge>
            </div>
            <CardContent className="space-y-4 p-6">
              <div className="rounded-xl border border-crimson/15 bg-crimson-soft/60 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-crimson">
                  Localized opening hook
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-ink">
                  在京都町屋，亲手染出属于你的靛蓝手巾
                </p>
              </div>
              {[
                { label: "Verified Ground Truth Facts", meta: "8 facts verified", pct: 100 },
                { label: "Live Market Research", meta: "5 evidence items", pct: 100 },
                { label: "Fact-Check & Grounding Audit", meta: "Ready to download", pct: 100 },
              ].map((row, i) => (
                <div key={row.label}>
                  <div className="mb-1.5 flex justify-between text-xs text-ink/60">
                    <span className="font-jp font-medium">{row.label}</span>
                    <span className="font-mono text-ink/45">{row.meta}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-crimson"
                      initial={{ width: 0 }}
                      animate={{ width: `${row.pct}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: SearchIcon,
    en: "Live Market Research",
    body: "Executes real-time research using RedNote MCP & Tavily Web Search. Collects live engagement signals before synthesizing copy.",
  },
  {
    icon: LanguagesIcon,
    en: "Evidence-Backed Localization",
    body: "Re-engineers opening hooks, value propositions, CTAs, and visual specs for target platforms while preserving ground truth facts.",
  },
  {
    icon: PackageIcon,
    en: "Downloadable Campaign Pack",
    body: "Exports complete market copy, evidence reports, AI campaign posters, and structured JSON bundles ready for deployment.",
  },
];

export function FeatureCards() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
          Beyond Literal Translation
        </h2>
        <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
          Market-Native Adaptation Pipeline
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.en}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <Card className="h-full p-8 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-soft text-crimson">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-jp text-xl font-semibold text-ink">
                {f.en}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                {f.body}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const PIPELINE = [
  { icon: FileTextIcon, en: "Source Copy" },
  { icon: SearchIcon, en: "Vision & Research" },
  { icon: LanguagesIcon, en: "Localization" },
  { icon: GlobeIcon, en: "AI Poster Studio" },
  { icon: CheckCircle2Icon, en: "Fact Audit" },
  { icon: PackageIcon, en: "Campaign Bundle" },
];

export function WorkflowDiagram() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Card className="p-8 shadow-card">
        <div className="text-center">
          <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
            Multi-Agent Swarm Workflow
          </h2>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            The bounded agent pipeline
          </p>
        </div>
        <div className="mt-10 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {PIPELINE.map((step, i) => (
            <React.Fragment key={step.en}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-1 flex-col items-center gap-2 rounded-2xl border border-black/[0.06] bg-canvas px-3 py-4 text-center"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-crimson shadow-card">
                  <step.icon className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink/80">
                  {step.en}
                </span>
              </motion.div>
              {i < PIPELINE.length - 1 && (
                <ArrowRightIcon className="mx-auto hidden h-4 w-4 shrink-0 text-ink/30 md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ink/50 sm:flex-row sm:px-6">
        <span className="font-jp">
          Visitor Campaign Localizer · Market-Specific Agent Swarm
        </span>
        <span className="text-xs">Powered by AI &amp; Qwen-VL</span>
      </div>
    </footer>
  );
}

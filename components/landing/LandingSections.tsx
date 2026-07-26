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
import { useLanguage } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const { t } = useLanguage();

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
            {t("hero.badge")}
          </Badge>
          <h1 className="font-jp text-4xl font-bold leading-[1.2] tracking-tight text-ink md:text-5xl">
            {t("hero.title1")}
            <br />
            {t("hero.title2")}{" "}
            <span className="text-crimson">{t("hero.title3")}</span>
          </h1>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            {t("hero.tagline")}
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">
            {t("hero.desc")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button size="lg">
                {t("hero.btnDashboard")}
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/campaign/new">
              <Button size="lg" variant="outline">
                {t("hero.btnCreate")}
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-ink/50">
            <CheckCircle2Icon className="h-4 w-4 text-emerald-600" />
            {t("hero.supportNote")}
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
                  {t("hero.mockupTitle")}
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
                  {t("hero.mockupTarget")}
                </p>
              </div>
              <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
                <CheckCircle2Icon className="h-3 w-3" /> {t("hero.mockupStatus")}
              </Badge>
            </div>
            <CardContent className="space-y-4 p-6">
              <div className="rounded-xl border border-crimson/15 bg-crimson-soft/60 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-crimson">
                  {t("hero.mockupOpeningHook")}
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-ink">
                  {t("hero.mockupHookText")}
                </p>
              </div>
              {[
                { label: t("hero.mockupRow1"), meta: "8 facts verified", pct: 100 },
                { label: t("hero.mockupRow2"), meta: "5 evidence items", pct: 100 },
                { label: t("hero.mockupRow3"), meta: "Ready to download", pct: 100 },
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

export function FeatureCards() {
  const { t } = useLanguage();

  const FEATURES = [
    {
      icon: SearchIcon,
      title: t("feature1.title"),
      body: t("feature1.body"),
    },
    {
      icon: LanguagesIcon,
      title: t("feature2.title"),
      body: t("feature2.body"),
    },
    {
      icon: PackageIcon,
      title: t("feature3.title"),
      body: t("feature3.body"),
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
          {t("features.title")}
        </h2>
        <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
          {t("features.subtitle")}
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={i}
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
                {f.title}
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

export function WorkflowDiagram() {
  const { t } = useLanguage();

  const PIPELINE = [
    { icon: FileTextIcon, label: t("step1") },
    { icon: SearchIcon, label: t("step2") },
    { icon: LanguagesIcon, label: t("step3") },
    { icon: GlobeIcon, label: t("step4") },
    { icon: CheckCircle2Icon, label: t("step5") },
    { icon: PackageIcon, label: t("step6") },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Card className="p-8 shadow-card">
        <div className="text-center">
          <h2 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {t("workflow.title")}
          </h2>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
            {t("workflow.subtitle")}
          </p>
        </div>
        <div className="mt-10 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {PIPELINE.map((step, i) => (
            <React.Fragment key={i}>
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
                  {step.label}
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
  const { t } = useLanguage();

  return (
    <footer className="border-t border-black/[0.06] bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ink/50 sm:flex-row sm:px-6">
        <span className="font-jp">
          {t("footer.brand")}
        </span>
        <span className="text-xs">{t("footer.powered")}</span>
      </div>
    </footer>
  );
}

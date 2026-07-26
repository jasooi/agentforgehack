"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PencilIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BUSINESS_PROFILE,
  CAMPAIGN_TARGETS,
  TRUSTED_FACTS,
} from "@/lib/mock/data";
import type { ActivityEntry, CampaignSummary } from "@/lib/types";

export function BusinessProfileCard() {
  const p = BUSINESS_PROFILE;
  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-jp text-xl font-bold text-ink">{p.name}</h3>
            {p.fictional && (
              <Badge className="border-amber-200 bg-amber-50 text-amber-700">
                <AlertTriangleIcon className="h-3 w-3" /> Demo Business Profile
              </Badge>
            )}
          </div>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-widest text-ink/40">
            {p.categoryEn}
          </p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0">
          <PencilIcon className="h-3.5 w-3.5" />
          Edit Profile
        </Button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink/70">
        {p.descriptionJp}
      </p>

      <div className="mt-4 flex items-center gap-1.5 text-sm text-ink/60">
        <MapPinIcon className="h-4 w-4 text-crimson" />
        {p.location}
      </div>

      <div className="mt-5 border-t border-black/[0.06] pt-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/40">
          Trusted Facts
        </p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {TRUSTED_FACTS.map((f) => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-wider text-ink/40">
                {f.labelJp}
              </dt>
              <dd className="mt-0.5 font-jp text-sm text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href={BUSINESS_PROFILE.bookingUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:underline"
      >
        <ExternalLinkIcon className="h-3.5 w-3.5" />
        Booking URL
      </a>
    </Card>
  );
}

const STATUS_META: Record<
  CampaignSummary["status"],
  { tone: string; label: string; icon: React.ElementType }
> = {
  completed: {
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    label: "Completed",
    icon: CheckCircle2Icon,
  },
  incomplete: {
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    label: "Research Incomplete",
    icon: AlertTriangleIcon,
  },
  draft: {
    tone: "bg-black/[0.04] text-ink/70 border-black/[0.06]",
    label: "Draft",
    icon: ClockIcon,
  },
};

export function CampaignCard({
  campaign,
}: { campaign: CampaignSummary }) {
  const meta = STATUS_META[campaign.status];
  const target = CAMPAIGN_TARGETS.find((t) => t.key === campaign.target)!;
  const Icon = meta.icon;
  return (
    <Link href="/campaign/review">
      <Card className="flex items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
          style={{ backgroundColor: target.accent }}
        >
          {target.platform.slice(0, 2)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-jp text-sm font-semibold text-ink">
            {campaign.titleJp}
          </p>
          <p className="text-xs text-ink/50">
            {target.marketJp} → {target.platform} · {campaign.evidenceCount}{" "}
            evidence items
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge className={meta.tone}>
            <Icon className="h-3 w-3" />
            {meta.label}
          </Badge>
          <span className="text-xs text-ink/40">{campaign.date}</span>
        </div>
      </Card>
    </Link>
  );
}

export function ActivityTimeline({
  entries,
}: { entries: ActivityEntry[] }) {
  return (
    <Card className="p-6 shadow-card">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink/40">
        Activity Log
      </p>
      <ol className="relative space-y-5 border-l border-black/[0.08] pl-5">
        {entries.map((e, i) => (
          <motion.li
            key={e.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="relative"
          >
            <span className="absolute -left-[26px] top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-crimson shadow-[0_0_0_3px_rgba(250,93,0,0.12)]" />
            <p className="font-jp text-sm text-ink">{e.titleJp}</p>
            <p className="mt-0.5 text-xs text-ink/40">
              {e.stage} · {e.time}
            </p>
          </motion.li>
        ))}
      </ol>
    </Card>
  );
}

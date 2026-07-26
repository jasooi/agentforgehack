import Link from "next/link";
import { PlusIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import {
  ActivityTimeline,
  BusinessProfileCard,
  CampaignCard,
} from "@/components/dashboard/DashboardComponents";
import { ACTIVITY, RECENT_CAMPAIGNS } from "@/lib/mock/data";

export default function DashboardPage() {
  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-jp text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Dashboard
            </h1>
            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
              Your Campaigns &amp; Business Overview
            </p>
          </div>
          <Link href="/campaign/new">
            <Button>
              <PlusIcon className="h-4 w-4" />
              New Campaign
            </Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <BusinessProfileCard />

            <section>
              <div className="mb-4">
                <h2 className="font-jp text-lg font-bold text-ink">
                  Recent Campaigns
                </h2>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                  Past localized campaigns
                </p>
              </div>
              <div className="space-y-3">
                {RECENT_CAMPAIGNS.map((c) => (
                  <CampaignCard key={c.id} campaign={c} />
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <ActivityTimeline entries={ACTIVITY} />
          </div>
        </div>
      </main>
    </div>
  );
}

import { Navbar } from "@/components/layout/Navbar";
import {
  BusinessProfileCard,
  CampaignCard,
  ActivityTimeline,
} from "@/components/dashboard/DashboardComponents";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { recentCampaigns } from "@/lib/mock/data";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your business profile and campaigns
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <BusinessProfileCard />

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">
                  Recent Campaigns
                </h2>
                <Link href="/campaign/new">
                  <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                    <Plus className="h-4 w-4" />
                    New Campaign
                  </Button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentCampaigns.map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <ActivityTimeline />
          </div>
        </div>
      </main>
    </div>
  );
}

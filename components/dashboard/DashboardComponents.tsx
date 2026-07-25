"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Building,
  Clock,
  MapPin,
  ExternalLink,
  Edit,
  Plus,
  ChevronRight,
} from "lucide-react";
import { businessProfile, recentCampaigns, activityTimeline } from "@/lib/mock/data";

export function BusinessProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Business Profile</CardTitle>
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-foreground">
              {businessProfile.name}
            </h3>
            <p className="text-sm text-muted-foreground">{businessProfile.nameJp}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building className="h-4 w-4" />
              <span>{businessProfile.category}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{businessProfile.hours}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{businessProfile.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ExternalLink className="h-4 w-4" />
              <span className="truncate">Booking URL</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function CampaignCard({ campaign }: { campaign: (typeof recentCampaigns)[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-border bg-card transition-shadow hover:shadow-md">
        <CardContent className="flex items-center justify-between p-5">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-primary/10 p-3">
              <ExternalLink className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{campaign.target}</h4>
              <p className="text-xs text-muted-foreground">{campaign.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              variant={campaign.status === "Completed" ? "default" : "secondary"}
              className={
                campaign.status === "Completed"
                  ? "bg-primary text-primary-foreground"
                  : ""
              }
            >
              {campaign.status}
            </Badge>
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
              Open
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ActivityTimeline() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activityTimeline.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex gap-3"
            >
              <div className="relative flex flex-col items-center">
                <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                {index < activityTimeline.length - 1 && (
                  <div className="mt-1 h-full w-px bg-border" />
                )}
              </div>
              <div className="pb-4">
                <p className="text-sm font-medium text-foreground">{item.action}</p>
                {item.target && (
                  <p className="text-xs text-muted-foreground">{item.target}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

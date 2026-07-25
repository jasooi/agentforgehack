"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  Image,
  Globe,
  ExternalLink,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { campaignTargets } from "@/lib/mock/data";
import { useRouter } from "next/navigation";

export default function CampaignNewPage() {
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">New Campaign</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload your Japanese source post and select a campaign target
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column - Source Post */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Source Post
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center">
                  <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">
                    Upload promotional image
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    PNG, JPG up to 10MB
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 gap-2"
                  >
                    <Image className="h-4 w-4" />
                    Choose File
                  </Button>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">
                      Japanese Promotional Text
                    </label>
                    <span className="text-xs text-muted-foreground">
                      {charCount} / 1000
                    </span>
                  </div>
                  <Textarea
                    placeholder="ここに日本語のプロモーションテキストを入力してください..."
                    className="min-h-[200px] resize-none border-border bg-muted/30 text-foreground"
                    onChange={(e) => setCharCount(e.target.value.length)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column - Campaign Target */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Campaign Target
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {campaignTargets.map((target) => (
                  <div
                    key={target.id}
                    onClick={() => setSelectedTarget(target.id)}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                      selectedTarget === target.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                          <Globe className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {target.label}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {target.description}
                          </p>
                        </div>
                      </div>
                      {selectedTarget === target.id && (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Campaign Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Booking URL
                  </label>
                  <Input
                    placeholder="https://example.com/booking"
                    className="border-border bg-muted/30"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Offer (Optional)
                  </label>
                  <Input
                    placeholder="e.g., 10% off for first-time visitors"
                    className="border-border bg-muted/30"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Event (Optional)
                  </label>
                  <Input
                    placeholder="e.g., Summer Workshop Series"
                    className="border-border bg-muted/30"
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              size="lg"
              className="w-full gap-2 bg-primary hover:bg-primary/90"
              onClick={() => router.push("/campaign/processing")}
            >
              <Sparkles className="h-5 w-5" />
              Generate Campaign
            </Button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

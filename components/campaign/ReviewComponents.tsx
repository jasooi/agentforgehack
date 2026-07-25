"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  CheckCircle,
  ExternalLink,
  Clock,
  Shield,
} from "lucide-react";
import { campaignImages, localizedCaption, evidenceReport } from "@/lib/mock/data";

export function VisualCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % campaignImages.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + campaignImages.length) % campaignImages.length
    );

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Campaign Visual</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-hidden rounded-xl bg-muted">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="aspect-video w-full"
            >
              <img
                src={campaignImages[current].url}
                alt={campaignImages[current].label}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 flex items-center justify-between p-4">
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
              onClick={prev}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
              onClick={next}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {campaignImages[current].label}
          </p>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function CampaignPackCard() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Localized Caption</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="mb-2 text-xl font-bold text-foreground">
            {localizedCaption.title}
          </h3>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {localizedCaption.body}
            </p>
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-foreground">Hashtags</p>
          <div className="flex flex-wrap gap-2">
            {localizedCaption.hashtags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <Button className="w-full bg-primary hover:bg-primary/90">
          {localizedCaption.cta}
        </Button>
      </CardContent>
    </Card>
  );
}

export function EvidenceAccordion() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Evidence Report</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion className="w-full">
          {evidenceReport.map((item, index) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{item.title}</span>
                  <ConfidenceBadge confidence={item.confidence} />
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pl-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ExternalLink className="h-3 w-3" />
                    <span>{item.source}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{item.timestamp}</span>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-sm text-foreground">{item.signal}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.verified && (
                      <Badge
                        variant="outline"
                        className="gap-1 border-green-200 bg-green-50 text-green-700"
                      >
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                    <Badge
                      variant="outline"
                      className="gap-1 border-blue-200 bg-blue-50 text-blue-700"
                    >
                      Live Retrieved
                    </Badge>
                    {item.confidence === "High" && (
                      <Badge
                        variant="outline"
                        className="gap-1 border-purple-200 bg-purple-50 text-purple-700"
                      >
                        <Shield className="h-3 w-3" />
                        High Confidence
                      </Badge>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

function ConfidenceBadge({ confidence }: { confidence: string }) {
  const config: Record<string, string> = {
    High: "bg-purple-50 text-purple-700 border-purple-200",
    Medium: "bg-blue-50 text-blue-700 border-blue-200",
    Low: "bg-gray-50 text-gray-600 border-gray-200",
  };

  return (
    <Badge
      variant="outline"
      className={`text-xs ${config[confidence] || config.Medium}`}
    >
      {confidence}
    </Badge>
  );
}

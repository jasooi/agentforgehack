"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Globe,
  Package,
  ArrowDown,
  FileText,
  Brush,
  CheckCircle,
  Bot,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Market Research",
    description:
      "AI retrieves live market evidence from target platforms to understand what resonates with international visitors.",
  },
  {
    icon: Globe,
    title: "Localization",
    description:
      "Adapts your Japanese promotional copy for overseas audiences while preserving your authentic message.",
  },
  {
    icon: Package,
    title: "Campaign Pack",
    description:
      "Download ready-to-publish localized copy, market-specific visuals, and evidence reports in one package.",
  },
];

const workflowSteps = [
  { icon: FileText, label: "Source Post" },
  { icon: Bot, label: "Research Agent" },
  { icon: Globe, label: "Localization Agent" },
  { icon: Brush, label: "Visual Agent" },
  { icon: CheckCircle, label: "Fact Check Agent" },
  { icon: Package, label: "Campaign Pack" },
];

export function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20 pb-16">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground lg:text-5xl">
            Localize Japanese Craft Experiences for International Visitors
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            AI researches overseas markets and creates localized promotional
            campaigns. Transform your Japanese workshop promotions into
            market-ready campaigns for international visitors.
          </p>
          <div className="mt-8 flex gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Create Campaign
            </Button>
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <Card className="overflow-hidden border-border bg-card shadow-xl">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Campaign Dashboard
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg bg-muted/50 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        China – RedNote
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        Completed
                      </Badge>
                    </div>
                    <div className="h-2 rounded-full bg-primary/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Singapore – Instagram
                      </span>
                      <Badge variant="outline" className="text-xs">
                        Processing
                      </Badge>
                    </div>
                    <div className="h-2 rounded-full bg-primary/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "68%" }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export function FeatureCards() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full border-border bg-card transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function WorkflowDiagram() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-border bg-card p-8"
      >
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground">
          AI-Powered Workflow
        </h2>
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-2">
          {workflowSteps.map((step, index) => (
            <div key={step.label} className="flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="rounded-xl bg-primary/10 p-4">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-center text-xs font-medium text-foreground">
                  {step.label}
                </span>
              </motion.div>
              {index < workflowSteps.length - 1 && (
                <ArrowDown className="hidden h-5 w-5 text-muted-foreground lg:block lg:rotate-[-90deg]" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

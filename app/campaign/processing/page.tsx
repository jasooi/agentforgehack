"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Sparkles, ArrowRight } from "lucide-react";
import { AgentCard, AgentTimeline } from "@/components/campaign/AgentComponents";
import { agentStatuses } from "@/lib/mock/data";
import { useRouter } from "next/navigation";

export default function CampaignProcessingPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/campaign/review");
    }, 8000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              AI Agents Working
            </span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Generating Your Campaign Pack
          </h1>
          <p className="mt-2 text-muted-foreground">
            Five autonomous agents are localizing your campaign for China –
            RedNote
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agentStatuses.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>

        <AgentTimeline />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
          className="mt-8 text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="gap-2"
            onClick={() => router.push("/campaign/review")}
          >
            Skip to Review
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </main>
    </div>
  );
}

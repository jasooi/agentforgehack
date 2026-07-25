"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import {
  VisualCarousel,
  CampaignPackCard,
  EvidenceAccordion,
} from "@/components/campaign/ReviewComponents";
import Link from "next/link";

export default function CampaignReviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-foreground">
            Campaign Pack Review
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            China – RedNote · Review and download your localized campaign
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <VisualCarousel />
          </motion.div>

          {/* Right Column - Caption */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CampaignPackCard />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6"
        >
          <EvidenceAccordion />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm text-muted-foreground">
              Your campaign pack is ready to download
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard">
              <Button variant="outline" className="gap-2">
                Back to Dashboard
              </Button>
            </Link>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Download className="h-4 w-4" />
              Download Campaign Pack
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

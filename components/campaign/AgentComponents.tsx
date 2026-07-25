"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Bot,
  CheckCircle,
  Clock,
  Loader2,
  Search,
  Globe,
  Brush,
  Shield,
  Package,
} from "lucide-react";
import { agentStatuses, timelineSteps } from "@/lib/mock/data";

const agentIcons: Record<string, React.ElementType> = {
  research: Search,
  localization: Globe,
  visual: Brush,
  factcheck: Shield,
  packaging: Package,
};

export function AgentCard({
  agent,
  index,
}: {
  agent: (typeof agentStatuses)[0];
  index: number;
}) {
  const Icon = agentIcons[agent.id] || Bot;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      <Card className="border-border bg-card">
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2.5">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{agent.name}</h4>
              </div>
            </div>
            <StatusBadge status={agent.status} />
          </div>
          <Progress value={agent.progress} className="mb-3 h-2" />
          <div className="space-y-1.5">
            {agent.logs.slice(-2).map((log, i) => (
              <p key={i} className="text-xs text-muted-foreground">
                {log}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function StatusBadge({
  status,
}: {
  status: "running" | "completed" | "waiting";
}) {
  const config = {
    running: {
      label: "Running",
      icon: Loader2,
      className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    completed: {
      label: "Completed",
      icon: CheckCircle,
      className: "bg-green-50 text-green-700 border-green-200",
    },
    waiting: {
      label: "Waiting",
      icon: Clock,
      className: "bg-gray-50 text-gray-600 border-gray-200",
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge variant="outline" className={`${className} gap-1.5 text-xs`}>
      <Icon className={`h-3 w-3 ${status === "running" ? "animate-spin" : ""}`} />
      {label}
    </Badge>
  );
}

export function AgentTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 1 }}
      className="mt-8"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {timelineSteps.map((step, index) => (
          <div key={step.id} className="flex items-center gap-3">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                  step.status === "completed"
                    ? "border-green-500 bg-green-50"
                    : step.status === "running"
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted"
                }`}
              >
                {step.status === "completed" ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : step.status === "running" ? (
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                ) : (
                  <Clock className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <span className="text-center text-xs font-medium text-foreground">
                {step.label}
              </span>
            </div>
            {index < timelineSteps.length - 1 && (
              <div className="hidden h-px w-12 bg-border lg:block" />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

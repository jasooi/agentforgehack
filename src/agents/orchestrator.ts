import { runResearch } from "./research-agent";
import { runLocalize } from "./localize-agent";
import { runGuardian } from "./guardian-agent";
import { CampaignPack, type CampaignTarget } from "@/lib/schema";

export interface BuildInput {
  target: CampaignTarget;
  business: {
    name: string;
    category: string;
    location: string;
    hours?: string;
    trustedFacts: string[];
  };
  sourceCopyJa: string;
  bookingUrl: string;
  onStep?: (e: any) => void;
}

export async function buildCampaignPack(input: BuildInput) {
  const { business } = input;
  const businessSummary = `${business.name} — ${business.category} in ${business.location}${
    business.hours ? `, hours: ${business.hours}` : ""
  }`;

  const trustedFacts = [
    `Name: ${business.name}`,
    `Category: ${business.category}`,
    `Location: ${business.location}`,
    ...(business.hours ? [`Hours: ${business.hours}`] : []),
    ...business.trustedFacts,
    `Booking URL: ${input.bookingUrl}`,
  ];

  // 1) Agentic research loop -> Evidence Report
  input.onStep?.({
    agent: "Agent 1: Research Agent (Qwen)",
    phase: "research",
    status: "start",
    message: `Initiating market research for target: ${input.target}...`,
  });

  let evidenceReport;
  try {
    evidenceReport = await runResearch(input.target, businessSummary, (e) => {
      if (e.type === "tool_call") {
        input.onStep?.({
          agent: "Agent 1: Research Agent (Qwen)",
          phase: "research",
          status: "tool_call",
          message:
            e.name === "market_search"
              ? `Searching live market: "${e.args?.query || ""}"`
              : `Fetching reference source: ${e.args?.url || ""}`,
          detail: e,
        });
      }
    });
  } catch (err: any) {
    throw new Error(`[Phase 1: Research Failed] ${err.message}`);
  }

  input.onStep?.({
    agent: "Agent 1: Research Agent (Qwen)",
    phase: "research",
    status: "done",
    message: `Market research complete. Discovered ${evidenceReport.signals.length} market signals.`,
  });

  // 2 + 3) Localize, then gate on grounding; re-localize with feedback if needed.
  let guardianFeedback: string[] | undefined;
  let localized!: Awaited<ReturnType<typeof runLocalize>>;
  let verdict = { passed: false, issues: [] as string[] };

  for (let attempt = 1; attempt <= 2; attempt++) {
    input.onStep?.({
      agent: "Agent 2: Localizer Agent (Qwen)",
      phase: "localize",
      status: "start",
      attempt,
      message: `Localizing copy & visual spec for ${input.target}${
        attempt > 1 ? ` (Re-writing attempt ${attempt} with Guardian feedback)` : ""
      }...`,
    });

    try {
      localized = await runLocalize({
        target: input.target,
        businessSummary,
        trustedFacts,
        sourceCopyJa: input.sourceCopyJa,
        bookingUrl: input.bookingUrl,
        signals: evidenceReport.signals,
        guardianFeedback,
      });
    } catch (err: any) {
      throw new Error(`[Phase 2: Localize Failed (Attempt ${attempt})] ${err.message}`);
    }

    input.onStep?.({
      agent: "Agent 3: Guardian Auditor (GMI / Llama)",
      phase: "guardian",
      status: "start",
      attempt,
      message: `Auditing draft copy against ${trustedFacts.length} Trusted Facts...`,
    });

    try {
      verdict = await runGuardian({
        trustedFacts,
        sourceCopyJa: input.sourceCopyJa,
        draftCopy: localized.copy,
      });
    } catch (err: any) {
      throw new Error(`[Phase 3: Guardian Audit Failed (Attempt ${attempt})] ${err.message}`);
    }

    input.onStep?.({
      agent: "Agent 3: Guardian Auditor (GMI / Llama)",
      phase: "guardian",
      status: "done",
      attempt,
      passed: verdict.passed,
      issuesCount: verdict.issues.length,
      message: verdict.passed
        ? `Fact check PASSED: No factual hallucinations detected.`
        : `Fact check FLAGGED ${verdict.issues.length} issue(s). Sending feedback back to Localizer...`,
    });

    if (verdict.passed) break;
    guardianFeedback = verdict.issues;
  }

  return CampaignPack.parse({
    target: input.target,
    copy: localized.copy,
    visuals: [localized.visual],
    rationale: localized.rationale,
    evidenceReport,
    groundingVerdict: verdict,
  });
}

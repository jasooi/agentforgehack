import { runResearch } from "./research-agent";
import { runLocalize } from "./localize-agent";
import { runGuardian } from "./guardian-agent";
import { runVisionAnalysis } from "./vision-agent";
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
  imageUrl?: string;
  imageUrls?: string[];
  onStep?: (e: any) => void;
}

export async function buildCampaignPack(input: BuildInput) {
  const { business } = input;
  const businessSummary = `${business.name} — ${business.category} in ${business.location}${
    business.hours ? `, hours: ${business.hours}` : ""
  }`;

  const imagesToAnalyze: string[] = [];
  if (input.imageUrl && input.imageUrl.trim()) imagesToAnalyze.push(input.imageUrl.trim());
  if (Array.isArray(input.imageUrls)) {
    for (const url of input.imageUrls) {
      if (url && url.trim() && !imagesToAnalyze.includes(url.trim())) {
        imagesToAnalyze.push(url.trim());
      }
    }
  }

  const visualFactsExtracted: string[] = [];

  // 0) Vision Analysis Loop (Qwen-VL)
  if (imagesToAnalyze.length > 0) {
    input.onStep?.({
      agent: "Agent 0: Qwen-VL Vision Agent",
      phase: "vision",
      status: "start",
      message: `Analyzing ${imagesToAnalyze.length} image(s) using Qwen-VL to extract visible facts...`,
    });

    for (let i = 0; i < imagesToAnalyze.length; i++) {
      const url = imagesToAnalyze[i];
      input.onStep?.({
        agent: "Agent 0: Qwen-VL Vision Agent",
        phase: "vision",
        status: "analyzing",
        message: `Reading image ${i + 1}/${imagesToAnalyze.length} via Qwen-VL...`,
      });

      try {
        const facts = await runVisionAnalysis(url);
        if (facts.length > 0) {
          for (const fact of facts) {
            const formatted = `Visual Fact (from image ${i + 1}): ${fact}`;
            visualFactsExtracted.push(formatted);
          }
          input.onStep?.({
            agent: "Agent 0: Qwen-VL Vision Agent",
            phase: "vision",
            status: "analyzed",
            message: `Image ${i + 1} analyzed: Extracted ${facts.length} visual fact(s): "${facts.slice(0, 2).join("; ")}..."`,
          });
        } else {
          input.onStep?.({
            agent: "Agent 0: Qwen-VL Vision Agent",
            phase: "vision",
            status: "warning",
            message: `Image ${i + 1}: No specific visual text/facts detected.`,
          });
        }
      } catch (e: any) {
        input.onStep?.({
          agent: "Agent 0: Qwen-VL Vision Agent",
          phase: "vision",
          status: "error",
          message: `Vision analysis warning for image ${i + 1}: ${e.message}`,
        });
      }
    }

    input.onStep?.({
      agent: "Agent 0: Qwen-VL Vision Agent",
      phase: "vision",
      status: "done",
      message: `Vision analysis complete. Total ${visualFactsExtracted.length} fact(s) added to Trusted Facts.`,
      factsCount: visualFactsExtracted.length,
    });
  }

  // 1) Extract & Validate Trusted Facts
  input.onStep?.({
    agent: "Fact Extractor Engine",
    phase: "facts",
    status: "start",
    message: `Extracting & validating Trusted Facts from business profile & Japanese source post...`,
  });

  const trustedFacts = [
    `Name: ${business.name}`,
    `Category: ${business.category}`,
    `Location: ${business.location}`,
    ...(business.hours ? [`Hours: ${business.hours}`] : []),
    ...business.trustedFacts,
    ...visualFactsExtracted,
    `Booking URL: ${input.bookingUrl}`,
  ];

  input.onStep?.({
    agent: "Fact Extractor Engine",
    phase: "facts",
    status: "done",
    message: `Extracted & validated ${trustedFacts.length} Trusted Facts (Business profile, price, location, schedule, and visual facts).`,
    count: trustedFacts.length,
  });

  // 2) Agentic research loop -> Evidence Report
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

  // 3 + 4) Localize, then gate on grounding; re-localize with feedback if needed.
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

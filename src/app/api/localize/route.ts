import { NextRequest, NextResponse } from "next/server";
import { buildCampaignPack } from "@/agents/orchestrator";
import { CampaignTarget } from "@/lib/schema";

// The agent loop needs time; don't let the platform kill it early.
export const maxDuration = 120;
export const runtime = "nodejs";

/**
 * POST /api/localize
 * body: {
 *   target: "china-rednote" | "singapore-instagram",
 *   business: { name, category, location, hours?, trustedFacts: string[] },
 *   sourceCopyJa: string,
 *   bookingUrl: string
 * }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const target = CampaignTarget.parse(body.target);

    const pack = await buildCampaignPack({
      target,
      business: body.business,
      sourceCopyJa: body.sourceCopyJa,
      bookingUrl: body.bookingUrl,
    });

    return NextResponse.json({ ok: true, pack });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 400 });
  }
}

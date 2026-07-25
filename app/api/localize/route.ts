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
 *   bookingUrl: string,
 *   imageUrl?: string
 * }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const target = CampaignTarget.parse(body.target);

    const isJsonOnly = req.headers.get("accept") === "application/json";

    if (isJsonOnly) {
      const pack = await buildCampaignPack({
        target,
        business: body.business,
        sourceCopyJa: body.sourceCopyJa,
        bookingUrl: body.bookingUrl,
        imageUrl: body.imageUrl,
        imageUrls: body.imageUrls,
      });
      return NextResponse.json({ ok: true, pack });
    }

    // Stream SSE events for real-time progress
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const sendEvent = (data: any) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
        };

        try {
          const pack = await buildCampaignPack({
            target,
            business: body.business,
            sourceCopyJa: body.sourceCopyJa,
            bookingUrl: body.bookingUrl,
            imageUrl: body.imageUrl,
            imageUrls: body.imageUrls,
            onStep: (event) => sendEvent({ type: "step", ...event }),
          });

          sendEvent({ type: "result", ok: true, pack });
        } catch (err: any) {
          sendEvent({ type: "error", ok: false, error: String(err?.message ?? err) });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 400 });
  }
}

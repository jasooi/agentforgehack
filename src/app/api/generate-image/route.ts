import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const maxDuration = 60;
export const runtime = "nodejs";

/**
 * POST /api/generate-image
 * Generates an AI campaign image based on the localized visual spec.
 *
 * Body payload:
 * {
 *   headline: string;
 *   subhead?: string;
 *   focusHint: string;
 *   aspectRatio?: "1:1" | "3:4" | string;
 *   target?: string;
 * }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const headline = body.headline || "Kyoto Craft Experience";
    const subhead = body.subhead || "";
    const focusHint = body.focusHint || "Kyoto traditional craft workshop";
    const aspectRatio = body.aspectRatio || "1:1";
    const target = body.target || "singapore-instagram";

    // Build creative image prompt
    const prompt = `A aesthetic high-quality social media promotional poster for ${target}. ` +
      `Subject: ${focusHint}. ` +
      `Featured Text Headline: "${headline}" ${subhead ? `(${subhead})` : ""}. ` +
      `Style: Authentic Japanese aesthetic, elegant lighting, professional Kyoto travel photography, vertical composition.`;

    const dashscopeKey = process.env.DASHSCOPE_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    let imageUrl: string | null = null;

    // 1. Try DashScope Wanx (Qwen family) if DASHSCOPE_API_KEY is available
    if (dashscopeKey) {
      try {
        const client = new OpenAI({
          baseURL: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
          apiKey: dashscopeKey.trim(),
        });

        const size = aspectRatio === "3:4" ? "768x1024" : "1024x1024";

        const imageRes = await client.images.generate({
          model: process.env.QWEN_IMAGE_MODEL || "wanx2.1-t2i-turbo",
          prompt,
          size: size as any,
          n: 1,
        });

        imageUrl = imageRes.data?.[0]?.url ?? null;
      } catch (wanxErr: any) {
        console.warn("[Generate Image] Wanx generation failed, checking fallback:", wanxErr.message);
      }
    }

    // 2. Try standard OpenAI DALL-E if OPENAI_API_KEY is available and Wanx didn't run
    if (!imageUrl && openaiKey) {
      try {
        const client = new OpenAI({ apiKey: openaiKey.trim() });
        const imageRes = await client.images.generate({
          model: "dall-e-3",
          prompt,
          size: aspectRatio === "3:4" ? "1024x1792" : "1024x1024",
          n: 1,
        });
        imageUrl = imageRes.data?.[0]?.url ?? null;
      } catch (dalleErr: any) {
        console.warn("[Generate Image] DALL-E generation failed:", dalleErr.message);
      }
    }

    // 3. Fallback: High-res dynamic AI image URL (Pollinations AI)
    if (!imageUrl) {
      const cleanPrompt = encodeURIComponent(
        `Japanese Kyoto traditional ${focusHint}, aesthetic travel poster, ${headline}`
      );
      const width = aspectRatio === "3:4" ? 768 : 1024;
      const height = aspectRatio === "3:4" ? 1024 : 1024;
      imageUrl = `https://image.pollinations.ai/prompt/${cleanPrompt}?width=${width}&height=${height}&nologo=true&seed=42`;
    }

    return NextResponse.json({
      ok: true,
      imageUrl,
      spec: {
        headline,
        subhead,
        focusHint,
        aspectRatio,
        target,
      },
    });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 400 });
  }
}

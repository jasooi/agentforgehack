import { client } from "@/lib/llm";

/**
 * AGENT 0 — Qwen-VL Vision Analysis.
 * Analyzes uploaded promotional images to extract visible facts, text,
 * prices, and key subject details. Extracted details contribute directly
 * to the Trusted Facts used by Agent 2 (Localizer) and audited by Agent 3 (Guardian).
 */
export async function runVisionAnalysis(imageUrl: string): Promise<string[]> {
  if (!imageUrl || !imageUrl.trim()) return [];

  const agentName = "Agent 0 (Qwen-VL Vision)";
  const provider = "qwen-vl";

  let c: ReturnType<typeof client>;
  try {
    c = client(provider);
  } catch (err: any) {
    console.warn(`[${agentName}] Skipped vision analysis (key missing): ${err.message}`);
    return [];
  }

  try {
    const res = await c.openai.chat.completions.create({
      model: c.model,
      messages: [
        {
          role: "system",
          content:
            "You are a Vision-Language AI analyzing Japanese tourism and craft marketing images. " +
            "Extract distinct, factual details visible in the image (Japanese/English text, prices, equipment/tools, atmosphere, subject matter). " +
            "Return ONLY a JSON array of concise factual strings. Example: [\"Visible text: 清水焼 陶芸体験\", \"Shows hand-building clay cup on wooden workbench\", \"Finished pottery glazed in blue and white\"].",
        },
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: imageUrl } },
            { type: "text", text: "Analyze this promotional image and extract all visible facts, Japanese text, and experience details." },
          ] as any,
        },
      ],
      temperature: 0.2,
    });

    const content = res.choices[0]?.message?.content ?? "";
    const match = content.match(/\[[\s\S]*\]/);
    if (match) {
      try {
        const parsed = JSON.parse(match[0]);
        if (Array.isArray(parsed)) {
          return parsed.map((s) => String(s).trim()).filter(Boolean);
        }
      } catch {
        /* fallback below */
      }
    }

    return content.trim() ? [content.trim()] : [];
  } catch (err: any) {
    console.warn(`[${agentName}] Vision analysis failed: ${err.message}`);
    return [];
  }
}

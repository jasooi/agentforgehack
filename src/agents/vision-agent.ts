import { client } from "@/lib/llm";
import { VISION_PROMPTS } from "@/lib/prompts";

/**
 * AGENT 0 — Qwen-VL Vision Analysis.
 * Analyzes uploaded promotional images to extract visible facts, text,
 * prices, and key subject details using centralized VISION_PROMPTS.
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
          content: VISION_PROMPTS.system,
        },
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: imageUrl } },
            { type: "text", text: VISION_PROMPTS.userText },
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

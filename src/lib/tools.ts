import type { ChatCompletionTool } from "openai/resources/chat/completions";

/**
 * Tools the Research Agent can call. Two tools = enough for a real
 * act->observe->decide loop: search, look closer, decide to re-search.
 *
 * IMPORTANT: the mock fallback means the ENTIRE pipeline runs end-to-end
 * with zero external keys. Wire TAVILY_API_KEY (or swap in your own search)
 * when you want live evidence. Demo-safe on day one either way.
 */
export const marketTools: ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "market_search",
      description:
        "Search the live web for what currently attracts a specific visitor market on a specific platform (RedNote/小红书 or Instagram). Write the query in the audience's own language. Returns candidate Market Evidence items, each with url + snippet + retrieved_at.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Query in the audience's language, e.g. '小红书 京都 陶芸 体験 攻略' or 'Kyoto pottery class Instagram Singapore'",
          },
          platform: { type: "string", enum: ["rednote", "instagram", "web"] },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "fetch_url",
      description:
        "Fetch and extract readable text from a URL returned by market_search, to inspect it before deriving a Market Signal.",
      parameters: {
        type: "object",
        properties: { url: { type: "string" } },
        required: ["url"],
      },
    },
  },
];

const now = () => new Date().toISOString();

async function tavilySearch(query: string) {
  const key = process.env.TAVILY_API_KEY;
  if (!key) return null;
  try {
    const r = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ api_key: key, query, max_results: 5, search_depth: "basic" }),
    });
    if (!r.ok) return null;
    const j: any = await r.json();
    return (j.results ?? []).map((x: any) => ({
      title: x.title,
      url: x.url,
      snippet: x.content,
      retrieved_at: now(),
    }));
  } catch {
    return null;
  }
}

function mockSearch(query: string, platform = "web") {
  return [
    {
      title: `[${platform}] Kyoto craft experiences that get saved`,
      url: "https://example.com/mock-1",
      snippet:
        "Posts that lead with a hands-on 'you make it yourself' hook plus a short clip of the finished piece get saved most. Price transparency and English/Chinese-friendly booking are repeatedly praised in comments.",
      retrieved_at: now(),
      mock: true,
    },
    {
      title: `[${platform}] What "${query}" audiences engage with`,
      url: "https://example.com/mock-2",
      snippet:
        "Saveable logistics checklists (how to book, nearest station, how long it takes) and aesthetic close-ups outperform generic scenery. Diary-style first-person captions drive more comments than ad copy.",
      retrieved_at: now(),
      mock: true,
    },
  ];
}

export const marketToolImpls = {
  async market_search({ query, platform }: { query: string; platform?: string }) {
    const live = await tavilySearch(query);
    return { source: live ? "tavily" : "mock", evidence: live ?? mockSearch(query, platform) };
  },
  async fetch_url({ url }: { url: string }) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 CampaignAgent" } });
      const html = await r.text();
      const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return { url, retrieved_at: now(), text: text.slice(0, 4000) };
    } catch (e: any) {
      return { url, error: String(e?.message ?? e) };
    }
  },
};

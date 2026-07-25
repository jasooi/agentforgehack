import type OpenAI from "openai";
import type {
  ChatCompletionMessageParam,
  ChatCompletionTool,
} from "openai/resources/chat/completions";
import { formatLlmError, type Provider } from "@/lib/llm";

/**
 * This is the entire "agent framework" you need. No ADK, no LangGraph.
 * The loop is: model -> if it asks for tools, run them, feed results back,
 * repeat -> else return its answer. Iterations are capped so it can't spin.
 */
export type ToolImpl = (args: any) => Promise<unknown>;

export interface StepEvent {
  step: number;
  type: "tool_call" | "final";
  name?: string;
  args?: any;
  result?: unknown;
}

export interface AgentConfig {
  openai: OpenAI;
  model: string;
  system: string;
  provider?: Provider;
  agentName?: string;
  tools?: ChatCompletionTool[];
  toolImpls?: Record<string, ToolImpl>;
  maxSteps?: number;
  temperature?: number;
  onStep?: (e: StepEvent) => void;
}

export async function runAgent(
  cfg: AgentConfig,
  userContent: ChatCompletionMessageParam["content"],
): Promise<{ text: string; messages: ChatCompletionMessageParam[] }> {
  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: cfg.system },
    { role: "user", content: userContent as any },
  ];
  const maxSteps = cfg.maxSteps ?? 6;
  const agentName = cfg.agentName ?? "Agent";
  const provider = cfg.provider ?? "qwen";

  for (let step = 1; step <= maxSteps; step++) {
    let res: OpenAI.Chat.Completions.ChatCompletion;
    try {
      res = await cfg.openai.chat.completions.create({
        model: cfg.model,
        messages,
        tools: cfg.tools,
        tool_choice: cfg.tools?.length ? "auto" : undefined,
        temperature: cfg.temperature ?? 0.4,
      });
    } catch (e: any) {
      throw formatLlmError(e, provider, agentName);
    }

    const msg = res.choices[0].message;
    messages.push(msg as ChatCompletionMessageParam);

    // No tool calls -> the agent is done thinking.
    if (!msg.tool_calls?.length) {
      cfg.onStep?.({ step, type: "final" });
      return { text: msg.content ?? "", messages };
    }

    // Otherwise run every requested tool and feed results back.
    for (const call of msg.tool_calls) {
      if (call.type !== "function") continue;
      const fnCall = (call as any).function;
      const name = fnCall?.name;
      if (!name) continue;
      let args: any = {};
      try {
        args = JSON.parse(fnCall.arguments || "{}");
      } catch {
        /* leave args empty on malformed json */
      }


      const impl = cfg.toolImpls?.[name];
      let result: unknown;
      try {
        result = impl ? await impl(args) : { error: `no implementation for tool "${name}"` };
      } catch (e: any) {
        result = { error: String(e?.message ?? e) };
      }

      cfg.onStep?.({ step, type: "tool_call", name, args, result });
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: typeof result === "string" ? result : JSON.stringify(result),
      });
    }
  }

  // Hit the iteration cap: force a final answer with tools disabled.
  try {
    const res = await cfg.openai.chat.completions.create({
      model: cfg.model,
      messages: [
        ...messages,
        { role: "user", content: "Stop calling tools. Give your final answer now using what you already have." },
      ],
      temperature: cfg.temperature ?? 0.4,
    });
    return { text: res.choices[0].message.content ?? "", messages };
  } catch (e: any) {
    throw formatLlmError(e, provider, agentName);
  }
}

/** Pull the first JSON object out of a model response, tolerant of stray prose/fences. */
export function extractJson<T = any>(s: string): T {
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : s;
  const braced = candidate.match(/\{[\s\S]*\}/);
  try {
    return JSON.parse(braced ? braced[0] : candidate) as T;
  } catch {
    return {} as T;
  }
}

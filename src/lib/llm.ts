import OpenAI from "openai";

/**
 * Every sponsor exposes an OpenAI-compatible endpoint, so one client shape
 * covers all of them — you just swap baseURL + apiKey + model. Routing
 * different agents to different providers is honest multi-sponsor usage
 * (which the rubric scores directly) AND gives you real fallback.
 *
 * Confirmed endpoints (Jul 2026):
 *   qwen     -> https://dashscope-intl.aliyuncs.com/compatible-mode/v1   (DASHSCOPE_API_KEY)
 *   qwen-vl  -> same base, model qwen3-vl-plus (reads the Source Post image)
 *   gmi      -> https://api.gmi-serving.com/v1                           (GMI_API_KEY)
 *   aiand    -> set AIAND_BASE_URL from your ai& dashboard               (AIAND_API_KEY)
 */
export type Provider = "qwen" | "qwen-vl" | "gmi" | "aiand";

export interface ProviderConfig {
  baseURL: string;
  apiKeyEnv: string;
  model: string;
}

const registry: Record<Provider, ProviderConfig> = {
  qwen: {
    baseURL: process.env.QWEN_BASE_URL ?? "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    apiKeyEnv: "DASHSCOPE_API_KEY",
    model: process.env.QWEN_MODEL ?? "qwen-max",
  },
  "qwen-vl": {
    baseURL: process.env.QWEN_BASE_URL ?? "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    apiKeyEnv: "DASHSCOPE_API_KEY",
    model: process.env.QWEN_VL_MODEL ?? "qwen3-vl-plus",
  },
  gmi: {
    baseURL: process.env.GMI_BASE_URL ?? "https://api.gmi-serving.com/v1",
    apiKeyEnv: "GMI_API_KEY",
    model: process.env.GMI_MODEL ?? "meta-llama/Llama-3.3-70B-Instruct",
  },
  aiand: {
    baseURL: process.env.AIAND_BASE_URL ?? "",
    apiKeyEnv: "AIAND_API_KEY",
    model: process.env.AIAND_MODEL ?? "",
  },
};

export function client(provider: Provider) {
  const cfg = registry[provider];
  const apiKey = process.env[cfg.apiKeyEnv];

  if (!apiKey || !apiKey.trim()) {
    throw new Error(
      `[LLM Configuration Error] Provider "${provider}" requires environment variable "${cfg.apiKeyEnv}", which is missing or empty in .env. ` +
      `Target Model: "${cfg.model}", Base URL: "${cfg.baseURL}". Please add ${cfg.apiKeyEnv}=your_key to your .env file.`
    );
  }

  return {
    openai: new OpenAI({ baseURL: cfg.baseURL, apiKey: apiKey.trim() }),
    model: cfg.model,
    provider,
    apiKeyEnv: cfg.apiKeyEnv,
    baseURL: cfg.baseURL,
  };
}

export function formatLlmError(err: any, provider: Provider, agentName: string): Error {
  const cfg = registry[provider];
  const status = err?.status ?? err?.response?.status;
  const rawMessage = err?.message || String(err);

  if (status === 401 || rawMessage.includes("401") || rawMessage.toLowerCase().includes("api key") || rawMessage.toLowerCase().includes("unauthorized")) {
    return new Error(
      `[${agentName}] 🔒 401 Unauthorized Error on provider "${provider}" (Model: "${cfg.model}"). ` +
      `The API key in process.env.${cfg.apiKeyEnv} is either missing or invalid. ` +
      `Check your .env file and ensure ${cfg.apiKeyEnv} is set correctly. (Details: ${rawMessage})`
    );
  }

  if (status === 404 || rawMessage.includes("404") || rawMessage.toLowerCase().includes("target server") || rawMessage.toLowerCase().includes("not found")) {
    return new Error(
      `[${agentName}] 🔍 404 Model Not Found on provider "${provider}" (Model: "${cfg.model}"). ` +
      `The model "${cfg.model}" was not found on ${cfg.baseURL}. ` +
      `Please check GMI_MODEL in your .env file or check available models on GMI. (Details: ${rawMessage})`
    );
  }

  if (status === 429 || rawMessage.includes("429") || rawMessage.toLowerCase().includes("rate limit")) {
    return new Error(
      `[${agentName}] ⏳ Rate Limit Exceeded (429) on provider "${provider}" (Model: "${cfg.model}"). ` +
      `Please check your quota or wait before retrying. (Details: ${rawMessage})`
    );
  }

  return new Error(
    `[${agentName}] Error on provider "${provider}" (Model: "${cfg.model}") using ${cfg.apiKeyEnv}: ${rawMessage}`
  );
}

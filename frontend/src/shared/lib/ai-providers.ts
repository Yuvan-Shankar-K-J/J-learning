import { z } from 'zod';

export type AIProviderName = 'cerebras' | 'groq' | 'gemini' | 'openrouter';

interface ChatMessageContentPart {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: { url: string };
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | ChatMessageContentPart[];
}

interface ProviderConfig {
  name: AIProviderName;
  apiKey: string | undefined;
  endpoint: string;
  model: string;
  extraHeaders?: Record<string, string>;
}

/**
 * Extracts a JSON object from an LLM response, stripping optional markdown fences.
 */
export function extractJsonFromText(raw: string): unknown {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new Error('AI response did not contain valid JSON');
  }
}

async function callOpenAICompatible(
  provider: ProviderConfig,
  messages: ChatMessage[],
  temperature = 0.6
): Promise<string> {
  if (!provider.apiKey) {
    throw new Error(`${provider.name} API key is not configured`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${provider.apiKey}`,
        ...provider.extraHeaders,
      },
      body: JSON.stringify({
        model: provider.model,
        messages,
        temperature,
        max_tokens: 900,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      throw new Error(`${provider.name} HTTP ${response.status}: ${errBody.slice(0, 200)}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error(`${provider.name} returned empty content`);
    }
    return content;
  } finally {
    clearTimeout(timeout);
  }
}

function getTextProviders(): ProviderConfig[] {
  return [
    {
      name: 'cerebras',
      apiKey: process.env.CEREBRAS_API_KEY,
      endpoint: 'https://api.cerebras.ai/v1/chat/completions',
      model: process.env.CEREBRAS_MODEL || 'qwen-3.8-27b',
    },
    {
      name: 'groq',
      apiKey: process.env.GROQ_API_KEY,
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      model: process.env.GROQ_MODEL || 'qwen/qwen3.8-27b',
    },
    {
      name: 'gemini',
      apiKey: process.env.GEMINI_API_KEY,
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    },
    {
      name: 'openrouter',
      apiKey: process.env.OPENROUTER_API_KEY,
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      model: process.env.OPENROUTER_TEXT_MODEL || 'openrouter/free',
      extraHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'J learning AI Trainer',
      },
    },
  ];
}

function getVisionProviders(): ProviderConfig[] {
  return [
    {
      name: 'gemini',
      apiKey: process.env.GEMINI_API_KEY,
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      model: process.env.GEMINI_VISION_MODEL || 'gemini-2.5-flash',
    },
    {
      name: 'groq',
      apiKey: process.env.GROQ_API_KEY,
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      model: process.env.GROQ_VISION_MODEL || 'qwen/qwen3.8-27b',
    },
    {
      name: 'openrouter',
      apiKey: process.env.OPENROUTER_API_KEY,
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      model: process.env.OPENROUTER_VISION_MODEL || 'google/gemma-4-31b-it:free',
      extraHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'J learning AI Trainer',
      },
    },
  ];
}

/**
 * Runs a chat completion with automatic multi-provider fallback and Zod validation.
 */
export async function runStructuredAI<T>(
  mode: 'text' | 'vision',
  messages: ChatMessage[],
  schema: z.ZodType<T>,
  temperature = 0.5
): Promise<{ data: T; provider: AIProviderName }> {
  const candidates = (mode === 'vision' ? getVisionProviders() : getTextProviders()).filter(
    (p) => Boolean(p.apiKey)
  );

  if (candidates.length === 0) {
    const needed =
      mode === 'vision'
        ? 'GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY'
        : 'CEREBRAS_API_KEY, GROQ_API_KEY, GEMINI_API_KEY, or OPENROUTER_API_KEY';
    throw new Error(`No AI API keys configured. Add ${needed} to frontend/.env.local`);
  }

  const errors: string[] = [];
  for (const provider of candidates) {
    try {
      const raw = await callOpenAICompatible(provider, messages, temperature);
      const parsed = extractJsonFromText(raw);
      const validated = schema.parse(parsed);
      return { data: validated, provider: provider.name };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`${provider.name}: ${msg}`);
    }
  }

  throw new Error(`All configured AI providers failed (${errors.join(' | ')})`);
}

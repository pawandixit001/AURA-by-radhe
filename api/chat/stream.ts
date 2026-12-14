import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildKnowledgeSystemPrompt } from '../../src/config/chatbotKnowledge';

interface StreamRequest {
  method?: string;
  body?: {
    message?: unknown;
    history?: unknown;
    lang?: unknown;
  };
}

interface StreamResponse {
  status: (code: number) => StreamResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  write: (chunk: string) => void;
  end: () => void;
  writableEnded?: boolean;
}

const MODEL_CANDIDATES: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
  { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
  { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
];

function buildPrompt(message: string, history: unknown[]): string {
  const ctx = history
    .slice(-12)
    .filter(
      (item): item is { role: string; text: string } =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as { text?: unknown }).text === 'string'
    )
    .map(
      (item) =>
        `${item.role === 'user' ? 'Visitor' : 'AURA Assistant'}: ${item.text.slice(0, 800)}`
    )
    .join('\n');
  return ctx ? `${ctx}\nVisitor: ${message}\nAURA Assistant:` : `Visitor: ${message}\nAURA Assistant:`;
}

export default async function handler(req: StreamRequest, res: StreamResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  const preferredLang = req.body?.lang === 'hi' || req.body?.lang === 'en' ? req.body.lang : 'auto';

  if (!message || message.length > 2000) {
    res.status(400).json({ error: 'Please enter a valid message.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      code: 'NO_API_KEY',
      error: 'Live AI chat requires GEMINI_API_KEY to be set in your deployment environment variables.',
    });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.write(': connected\n\n');

  const sendEvent = (event: string, data: unknown) => {
    if (res.writableEnded) return;
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const contents = buildPrompt(message, history);
  const systemInstruction = buildKnowledgeSystemPrompt(preferredLang);
  let deliveredAny = false;

  for (const candidate of MODEL_CANDIDATES) {
    try {
      const stream = await ai.models.generateContentStream({
        model: candidate.model,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
        },
      });
      for await (const chunk of stream) {
        const delta = chunk.text ?? '';
        if (delta) {
          deliveredAny = true;
          sendEvent('chunk', { text: delta });
        }
      }
      if (deliveredAny) break;
    } catch (err) {
      console.error(`Vercel /api/chat/stream error (${candidate.model}):`, err);
      if (deliveredAny) break;
    }
  }

  if (deliveredAny) {
    sendEvent('done', { done: true });
  } else {
    sendEvent('error', {
      error: 'AI concierge service is temporarily busy. Please try again in a moment.',
    });
  }
  res.end();
}

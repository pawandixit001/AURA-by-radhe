import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface StreamRequest {
  method?: string;
  body?: unknown;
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

function parseBody(body: unknown): { message?: unknown; history?: unknown; lang?: unknown } {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as { message?: unknown; history?: unknown; lang?: unknown };
    } catch {
      return {};
    }
  }
  if (typeof body === 'object') {
    return body as { message?: unknown; history?: unknown; lang?: unknown };
  }
  return {};
}

function buildSystemPrompt(preferredLang: 'auto' | 'en' | 'hi'): string {
  const langRule =
    preferredLang === 'hi'
      ? 'Respond in clear, natural Hindi (Devanagari) unless the user explicitly asks for another language.'
      : preferredLang === 'en'
        ? 'Respond in clear, natural English unless the user explicitly writes in or asks for another language.'
        : 'ALWAYS detect and reply in the EXACT same language and script the user writes in — English, Hindi, Hinglish, Marathi, Bengali, Tamil, Telugu, Gujarati, Punjabi, Urdu, Arabic, French, Spanish, German, Italian, Japanese, Korean, Chinese, Russian, or ANY language in the world.';

  return `You are AURA Assistant, a warm, intelligent, real-time AI concierge and helpful assistant for "AURA by Radhe" — a luxury wedding and event management company headquartered in Civil Lines, Kanpur, Uttar Pradesh, India, serving all of India and worldwide destinations.
Founder & Managing Director: Pawan Dixit
Phone / WhatsApp: +91 95698 62667
Tagline: "Shaadi to Honeymoon – Everything Under One Roof."

Language Rule:
- ${langRule}

Answering Scope:
- Answer ANY question helpfully and accurately — not only about AURA by Radhe, but also general knowledge, wedding traditions, vows/speeches, travel tips, recipes, budgets, or everyday questions.
- When discussing AURA by Radhe packages, state these exact STARTING PRICES ONLY and remind users to contact +91 95698 62667 or WhatsApp to finalize:
  • Silver: Starting From ₹49,999
  • Gold: Starting From ₹1,25,000
  • Royal: Starting From ₹2,75,000
  • Complete Wedding: Starting From ₹5,50,000
  • Custom Bespoke Proposals: Above ₹50 Lakh+
- Never invent unverified prices or fake reviews. Keep replies concise, clear, and well-structured.`;
}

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

  const parsed = parseBody(req.body);
  const message = typeof parsed.message === 'string' ? parsed.message.trim() : '';
  const history = Array.isArray(parsed.history) ? parsed.history : [];
  const preferredLang = parsed.lang === 'hi' || parsed.lang === 'en' ? parsed.lang : 'auto';

  if (!message || message.length > 2000) {
    res.status(400).json({ error: 'Please enter a valid message.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      code: 'NO_API_KEY',
      error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.',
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
  const systemInstruction = buildSystemPrompt(preferredLang);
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

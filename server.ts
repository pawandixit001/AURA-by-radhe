import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { buildKnowledgeSystemPrompt } from './src/config/chatbotKnowledge.ts';
import { SITE_CONFIG } from './src/config/siteConfig.ts';
import { THEMES } from './src/data/themes.ts';
import { searchCatalogByKeywords } from './src/utils/catalogSearch.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Lazy-init Gemini client on the server (API key stays strictly server-side)
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

interface ConsultationRecord {
  referenceId: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  city: string;
  notes?: string;
  shortlistedThemes?: string[];
  createdAt: string;
}

const consultations: ConsultationRecord[] = [];
const DATA_DIR = path.join(__dirname, 'data');
const CONSULTATIONS_FILE = path.join(DATA_DIR, 'consultations.json');

function persistConsultation(record: ConsultationRecord) {
  consultations.push(record);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let existing: ConsultationRecord[] = [];
    if (fs.existsSync(CONSULTATIONS_FILE)) {
      existing = JSON.parse(fs.readFileSync(CONSULTATIONS_FILE, 'utf-8'));
    }
    existing.push(record);
    fs.writeFileSync(CONSULTATIONS_FILE, JSON.stringify(existing, null, 2));
  } catch {
    // Keep in-memory record if filesystem write is restricted
  }
}

interface CatalogItem {
  id: string;
  type: 'theme' | 'service';
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  searchText: string;
}

const CATALOG_ITEMS: CatalogItem[] = [
  ...THEMES.map((t) => ({
    id: t.id,
    type: 'theme' as const,
    title: t.name,
    category: t.categoryLabel,
    description: t.shortDescription,
    imageUrl: t.imageUrl,
    searchText: `${t.name} | ${t.categoryLabel} | ${t.shortDescription} | Palette: ${t.palette} | Stage: ${t.stage} | Lighting: ${t.lighting} | Custom: ${t.custom}`,
  })),
  ...SITE_CONFIG.coreServices.map((s) => ({
    id: s.id,
    type: 'service' as const,
    title: s.title,
    category: s.subtitle,
    description: s.description,
    imageUrl: s.imageUrl,
    searchText: `${s.title} | ${s.subtitle} | ${s.description} | Highlights: ${s.highlights.join(', ')}`,
  })),
];

let cachedEmbeddings: number[][] | null = null;
let embeddingBuildPromise: Promise<number[][]> | null = null;

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

async function getCatalogEmbeddings(ai: GoogleGenAI): Promise<number[][]> {
  if (cachedEmbeddings && cachedEmbeddings.length === CATALOG_ITEMS.length) {
    return cachedEmbeddings;
  }
  if (embeddingBuildPromise) {
    return embeddingBuildPromise;
  }
  embeddingBuildPromise = (async () => {
    const vectors: number[][] = new Array(CATALOG_ITEMS.length);
    const concurrency = 8;
    for (let i = 0; i < CATALOG_ITEMS.length; i += concurrency) {
      const slice = CATALOG_ITEMS.slice(i, i + concurrency);
      await Promise.all(
        slice.map(async (item, offset) => {
          const res = await ai.models.embedContent({
            model: 'gemini-embedding-2',
            contents: item.searchText,
          });
          vectors[i + offset] = res.embeddings?.[0]?.values ?? [];
        })
      );
    }
    const valid = vectors.every((v) => Array.isArray(v) && v.length > 0);
    if (valid && vectors.length === CATALOG_ITEMS.length) {
      cachedEmbeddings = vectors;
    }
    return vectors;
  })();
  try {
    return await embeddingBuildPromise;
  } finally {
    embeddingBuildPromise = null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  // Cache static images aggressively for fast repeat loads and route switches
  app.use(['/src/assets/images', '/images'], (_req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
    next();
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'AURA by Radhe' });
  });

  // AI Chatbot endpoint — AURA Assistant (non-streaming & real-time SSE streaming)
  const buildChatPrompt = (message: string, history: unknown[]) => {
    const conversationContext = history
      .slice(-12)
      .filter(
        (item: unknown): item is { role: string; text: string } =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as { text?: unknown }).text === 'string'
      )
      .map(
        (item: { role: string; text: string }) =>
          `${item.role === 'user' ? 'Visitor' : 'AURA Assistant'}: ${item.text.slice(0, 800)}`
      )
      .join('\n');

    return conversationContext
      ? `${conversationContext}\nVisitor: ${message}\nAURA Assistant:`
      : `Visitor: ${message}\nAURA Assistant:`;
  };

  const normalizePreferredLang = (val: unknown): 'auto' | 'en' | 'hi' =>
    val === 'hi' || val === 'en' ? val : 'auto';

  const CHAT_MODEL_CANDIDATES: Array<{
    model: string;
    thinkingLevel: ThinkingLevel;
  }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const classifyGeminiError = (error: unknown): { status: number; message: string } => {
    const err = error as { status?: number; message?: string };
    const status = typeof err?.status === 'number' ? err.status : 0;
    const msg = String(err?.message ?? '');
    if (status === 401 || status === 403 || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
      return {
        status: 403,
        message: 'Your Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
      };
    }
    if (status === 429 || msg.includes('RESOURCE_EXHAUSTED')) {
      return {
        status: 429,
        message: 'AI rate limit reached. Please wait a few seconds and try again.',
      };
    }
    if (status === 503 || msg.includes('UNAVAILABLE') || msg.includes('high demand')) {
      return {
        status: 503,
        message: 'AI service is busy right now due to high demand. Please try again in a few seconds.',
      };
    }
    return {
      status: 502,
      message: 'AI concierge service is temporarily unavailable. Please try again shortly.',
    };
  };

  app.post('/api/chat', async (req, res) => {
    const message =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    const preferredLang = normalizePreferredLang(req.body?.lang);

    if (!message || message.length > 2000) {
      res.status(400).json({ error: 'Please enter a valid message.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'NO_API_KEY',
        error:
          'Live AI chat requires a Gemini API key in Settings > Secrets.',
      });
      return;
    }

    const contents = buildChatPrompt(message, history);
    const systemInstruction = buildKnowledgeSystemPrompt(preferredLang);
    let lastError: unknown = null;

    for (let i = 0; i < CHAT_MODEL_CANDIDATES.length; i++) {
      const candidate = CHAT_MODEL_CANDIDATES[i];
      try {
        const response = await ai.models.generateContent({
          model: candidate.model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
          },
        });

        const reply = response.text?.trim();
        if (reply) {
          res.json({ reply, model: candidate.model });
          return;
        }
      } catch (error) {
        lastError = error;
        console.error(`Gemini chat error (${candidate.model}, attempt ${i + 1}):`, error);
        const info = classifyGeminiError(error);
        if (info.status === 403) {
          res.status(403).json({ error: info.message });
          return;
        }
        if (i < CHAT_MODEL_CANDIDATES.length - 1) {
          await sleep(500 * (i + 1));
        }
      }
    }

    const info = classifyGeminiError(lastError);
    res.status(info.status).json({ error: info.message });
  });

  // Real-time Server-Sent Events (SSE) streaming endpoint for AURA Assistant
  app.post('/api/chat/stream', async (req, res) => {
    const message =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    const preferredLang = normalizePreferredLang(req.body?.lang);

    if (!message || message.length > 2000) {
      res.status(400).json({ error: 'Please enter a valid message.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'NO_API_KEY',
        error:
          'Live real-time AI replies require a Gemini API key configured in Settings > Secrets.',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();
    res.write(': connected\n\n');

    let closed = false;
    const heartbeat = setInterval(() => {
      if (!closed && !res.writableEnded) {
        res.write(': ping\n\n');
      }
    }, 8000);

    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
      }
      clearInterval(heartbeat);
    });

    const sendEvent = (event: string, data: unknown) => {
      if (closed || res.writableEnded) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    const contents = buildChatPrompt(message, history);
    const systemInstruction = buildKnowledgeSystemPrompt(preferredLang);
    let lastError: unknown = null;
    let deliveredAny = false;

    try {
      for (let i = 0; i < CHAT_MODEL_CANDIDATES.length; i++) {
        if (closed) break;
        const candidate = CHAT_MODEL_CANDIDATES[i];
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
            if (closed) break;
            const delta = chunk.text ?? '';
            if (delta) {
              deliveredAny = true;
              sendEvent('chunk', { text: delta });
            }
          }

          if (deliveredAny || closed) {
            break;
          }
        } catch (error) {
          lastError = error;
          console.error(`Gemini stream error (${candidate.model}, attempt ${i + 1}):`, error);
          if (deliveredAny) break;
          const info = classifyGeminiError(error);
          if (info.status === 403) {
            sendEvent('error', { error: info.message });
            clearInterval(heartbeat);
            if (!closed && !res.writableEnded) res.end();
            return;
          }
          if (i < CHAT_MODEL_CANDIDATES.length - 1) {
            await sleep(500 * (i + 1));
          }
        }
      }

      if (!closed) {
        if (!deliveredAny) {
          const info = classifyGeminiError(lastError);
          sendEvent('error', { error: info.message });
        } else {
          sendEvent('done', { done: true });
        }
        res.end();
      }
    } finally {
      clearInterval(heartbeat);
    }
  });

  // Smart Semantic & Multimodal Search/Match endpoint (gemini-embedding-2)
  app.post('/api/smart-match', async (req, res) => {
    const query =
      typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    const imageBase64 =
      typeof req.body?.imageBase64 === 'string'
        ? req.body.imageBase64.replace(/^data:[^;]+;base64,/, '').trim()
        : '';
    const imageMimeType =
      typeof req.body?.imageMimeType === 'string'
        ? req.body.imageMimeType.trim()
        : 'image/jpeg';
    const rawLimit = Number(req.body?.limit);
    const limit =
      Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 12) : 6;

    if (!query && !imageBase64) {
      res.status(400).json({
        error: 'Please describe your dream event or upload an inspiration image.',
      });
      return;
    }
    if (query.length > 600) {
      res.status(400).json({ error: 'Search description is too long.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      if (query) {
        const matches = searchCatalogByKeywords(query, limit);
        res.json({
          matches,
          mode: 'catalog',
          notice: imageBase64
            ? 'Visual photo matching requires a Gemini API key in Settings > Secrets. Showing catalog matches for your description.'
            : 'Showing direct catalog matches across our themes and services.',
        });
        return;
      }
      res.status(503).json({
        error:
          'Photo matching requires a Gemini API key. Please configure it in Settings > Secrets or describe your celebration style in words.',
      });
      return;
    }

    try {
      const catalogVectors = await getCatalogEmbeddings(ai);
      if (catalogVectors.length !== CATALOG_ITEMS.length) {
        res.status(502).json({
          error: 'Could not index themes right now. Please try again.',
        });
        return;
      }

      const contentParts: Array<
        string | { inlineData: { data: string; mimeType: string } }
      > = [];
      if (query) contentParts.push(query);
      if (imageBase64) {
        contentParts.push({
          inlineData: {
            data: imageBase64,
            mimeType: imageMimeType.startsWith('image/')
              ? imageMimeType
              : 'image/jpeg',
          },
        });
      }

      const queryRes = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents:
          contentParts.length === 1 && typeof contentParts[0] === 'string'
            ? [contentParts[0]]
            : contentParts,
      });

      const returned = queryRes.embeddings ?? [];
      if (returned.length === 0 || !returned[0].values?.length) {
        res.status(502).json({
          error: 'Unable to analyze your query right now.',
        });
        return;
      }

      // Average vector if both text and image were provided
      const dim = returned[0].values.length;
      const queryVec = new Array<number>(dim).fill(0);
      for (const emb of returned) {
        const vals = emb.values ?? [];
        for (let i = 0; i < Math.min(dim, vals.length); i++) {
          queryVec[i] += vals[i];
        }
      }
      for (let i = 0; i < dim; i++) {
        queryVec[i] /= returned.length;
      }

      const scored = CATALOG_ITEMS.map((item, idx) => {
        const score = cosineSimilarity(queryVec, catalogVectors[idx]);
        return {
          id: item.id,
          type: item.type,
          title: item.title,
          category: item.category,
          description: item.description,
          imageUrl: item.imageUrl,
          score,
          matchPercent: Math.max(0, Math.min(100, Math.round(((score + 0.15) / 1.0) * 100))),
        };
      })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      res.json({ matches: scored, mode: 'semantic' });
    } catch (error) {
      console.error('Smart match embedding error:', error);
      if (query) {
        const matches = searchCatalogByKeywords(query, limit);
        res.json({
          matches,
          mode: 'catalog',
          notice: imageBase64
            ? 'Visual photo matching is temporarily unavailable. Showing catalog matches for your description.'
            : 'Semantic matching is temporarily unavailable. Showing direct catalog matches for your description.',
        });
        return;
      }
      res.status(502).json({
        error: 'Smart matching encountered an error. Please try again shortly.',
      });
    }
  });

  // Consultation booking submission endpoint
  app.post('/api/consultation', (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const phone =
      typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
    const eventType =
      typeof req.body?.eventType === 'string' ? req.body.eventType.trim() : '';
    const eventDate =
      typeof req.body?.eventDate === 'string' ? req.body.eventDate.trim() : '';
    const city = typeof req.body?.city === 'string' ? req.body.city.trim() : '';
    const notes =
      typeof req.body?.notes === 'string' ? req.body.notes.trim() : '';
    const shortlistedThemes = Array.isArray(req.body?.shortlistedThemes)
      ? req.body.shortlistedThemes.filter(
          (id: unknown): id is string => typeof id === 'string'
        )
      : [];

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
      return;
    }

    if (!eventType) {
      res.status(400).json({ error: 'Please select an event type.' });
      return;
    }

    if (!city) {
      res.status(400).json({ error: 'Please enter your preferred city.' });
      return;
    }

    const referenceId = `AURA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: ConsultationRecord = {
      referenceId,
      name,
      phone,
      eventType,
      eventDate: eventDate || 'Flexible',
      city,
      notes,
      shortlistedThemes,
      createdAt: new Date().toISOString(),
    };

    persistConsultation(record);

    res.status(201).json({
      referenceId: record.referenceId,
      createdAt: record.createdAt,
      message: 'Your consultation request has been logged with our planning desk.',
    });
  });

  if (isProduction) {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AURA by Radhe server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

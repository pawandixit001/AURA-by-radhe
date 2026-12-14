import { GoogleGenAI } from '@google/genai';
import { SITE_CONFIG } from '../src/config/siteConfig';
import { THEMES } from '../src/data/themes';
import { searchCatalogByKeywords } from '../src/utils/catalogSearch';

interface MatchRequest {
  method?: string;
  body?: {
    query?: unknown;
    imageBase64?: unknown;
    imageMimeType?: unknown;
    limit?: unknown;
  };
}

interface MatchResponse {
  status: (code: number) => MatchResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const CATALOG_ITEMS = [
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

let cachedVectors: number[][] | null = null;

export default async function handler(req: MatchRequest, res: MatchResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const imageBase64 =
    typeof req.body?.imageBase64 === 'string'
      ? req.body.imageBase64.replace(/^data:[^;]+;base64,/, '').trim()
      : '';
  const imageMimeType =
    typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : 'image/jpeg';
  const rawLimit = Number(req.body?.limit);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 12) : 6;

  if (!query && !imageBase64) {
    res.status(400).json({ error: 'Please describe your event vision or upload an inspiration photo.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    if (query) {
      res.status(200).json({
        matches: searchCatalogByKeywords(query, limit),
        mode: 'catalog',
        notice: imageBase64
          ? 'Visual photo matching requires GEMINI_API_KEY in environment variables. Showing catalog matches for your description.'
          : 'Showing direct catalog matches across our themes and services.',
      });
      return;
    }
    res.status(503).json({
      error: 'Photo matching requires GEMINI_API_KEY in your deployment environment variables.',
    });
    return;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  try {
    if (!cachedVectors || cachedVectors.length !== CATALOG_ITEMS.length) {
      const vectors: number[][] = new Array(CATALOG_ITEMS.length);
      const concurrency = 8;
      for (let i = 0; i < CATALOG_ITEMS.length; i += concurrency) {
        const slice = CATALOG_ITEMS.slice(i, i + concurrency);
        await Promise.all(
          slice.map(async (item, offset) => {
            const emb = await ai.models.embedContent({
              model: 'gemini-embedding-2',
              contents: item.searchText,
            });
            vectors[i + offset] = emb.embeddings?.[0]?.values ?? [];
          })
        );
      }
      if (vectors.every((v) => v.length > 0)) {
        cachedVectors = vectors;
      }
    }

    const catalogVectors = cachedVectors;
    if (!catalogVectors) {
      throw new Error('Could not index catalog');
    }

    const contentParts: Array<string | { inlineData: { data: string; mimeType: string } }> = [];
    if (query) contentParts.push(query);
    if (imageBase64) {
      contentParts.push({
        inlineData: {
          data: imageBase64,
          mimeType: imageMimeType.startsWith('image/') ? imageMimeType : 'image/jpeg',
        },
      });
    }

    const queryRes = await ai.models.embedContent({
      model: 'gemini-embedding-2',
      contents: contentParts.length === 1 && typeof contentParts[0] === 'string' ? [contentParts[0]] : contentParts,
    });

    const returned = queryRes.embeddings ?? [];
    if (returned.length === 0 || !returned[0].values?.length) {
      throw new Error('Empty query embedding');
    }

    const dim = returned[0].values.length;
    const queryVec = new Array<number>(dim).fill(0);
    for (const emb of returned) {
      const vals = emb.values ?? [];
      for (let i = 0; i < Math.min(dim, vals.length); i++) {
        queryVec[i] += vals[i];
      }
    }
    for (let i = 0; i < dim; i++) queryVec[i] /= returned.length;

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

    res.status(200).json({ matches: scored, mode: 'semantic' });
  } catch (err) {
    console.error('Vercel /api/smart-match error:', err);
    if (query) {
      res.status(200).json({
        matches: searchCatalogByKeywords(query, limit),
        mode: 'catalog',
        notice: 'Showing direct catalog matches across our themes and services.',
      });
      return;
    }
    res.status(502).json({ error: 'Smart matching encountered an error. Please try again.' });
  }
}

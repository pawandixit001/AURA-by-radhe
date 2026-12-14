import { SITE_CONFIG } from '../config/siteConfig.ts';
import { THEMES } from '../data/themes.ts';

export interface SmartMatchItem {
  id: string;
  type: 'theme' | 'service';
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  score: number;
  matchPercent: number;
}

interface SearchableEntry {
  id: string;
  type: 'theme' | 'service';
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  searchText: string;
  titleTokens: Set<string>;
  bodyTokens: Set<string>;
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'in', 'is', 'it', 'of', 'on', 'or', 'that', 'the', 'to', 'with',
  'your', 'my', 'our', 'want', 'need', 'looking', 'like', 'setup',
  'style', 'theme', 'event', 'mood',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function stem(token: string): string {
  if (token.length > 5 && token.endsWith('ing')) return token.slice(0, -3);
  if (token.length > 4 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
  if (token.length > 4 && token.endsWith('es')) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith('s')) return token.slice(0, -1);
  return token;
}

function buildEntries(): SearchableEntry[] {
  const themeEntries: SearchableEntry[] = THEMES.map((t) => {
    const titleStr = `${t.name} ${t.categoryLabel}`;
    const bodyStr = `${t.shortDescription} ${t.palette} ${t.stage} ${t.lighting} ${t.custom}`;
    return {
      id: t.id,
      type: 'theme',
      title: t.name,
      category: t.categoryLabel,
      description: t.shortDescription,
      imageUrl: t.imageUrl,
      searchText: `${titleStr} ${bodyStr}`.toLowerCase(),
      titleTokens: new Set(tokenize(titleStr).map(stem)),
      bodyTokens: new Set(tokenize(bodyStr).map(stem)),
    };
  });

  const serviceEntries: SearchableEntry[] = SITE_CONFIG.coreServices.map((s) => {
    const titleStr = `${s.title} ${s.subtitle}`;
    const bodyStr = `${s.description} ${s.highlights.join(' ')}`;
    return {
      id: s.id,
      type: 'service',
      title: s.title,
      category: s.subtitle,
      description: s.description,
      imageUrl: s.imageUrl,
      searchText: `${titleStr} ${bodyStr}`.toLowerCase(),
      titleTokens: new Set(tokenize(titleStr).map(stem)),
      bodyTokens: new Set(tokenize(bodyStr).map(stem)),
    };
  });

  return [...themeEntries, ...serviceEntries];
}

const CATALOG_ENTRIES = buildEntries();

export function searchCatalogByKeywords(query: string, limit = 6): SmartMatchItem[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  const rawTokens = tokenize(cleanQuery);
  const queryTokens = Array.from(new Set(rawTokens.map(stem)));
  if (queryTokens.length === 0) return [];

  const scored = CATALOG_ENTRIES.map((entry) => {
    let rawScore = 0;
    let matchedCount = 0;

    if (entry.searchText.includes(cleanQuery)) {
      rawScore += 6;
    }

    for (const q of queryTokens) {
      let matched = false;
      if (entry.titleTokens.has(q)) {
        rawScore += 3.0;
        matched = true;
      } else if (entry.bodyTokens.has(q)) {
        rawScore += 1.5;
        matched = true;
      } else if (entry.searchText.includes(q)) {
        rawScore += 0.85;
        matched = true;
      }
      if (matched) matchedCount += 1;
    }

    const coverage = matchedCount / queryTokens.length;
    const score = rawScore * (0.45 + 0.55 * coverage);
    return { entry, score, coverage };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  if (scored.length === 0) return [];

  const maxScore = scored[0].score;
  return scored.map(({ entry, score, coverage }) => {
    const normalized = maxScore > 0 ? score / maxScore : 0;
    const matchPercent = Math.max(
      35,
      Math.min(98, Math.round(normalized * 58 + coverage * 40))
    );
    return {
      id: entry.id,
      type: entry.type,
      title: entry.title,
      category: entry.category,
      description: entry.description,
      imageUrl: entry.imageUrl,
      score,
      matchPercent,
    };
  });
}

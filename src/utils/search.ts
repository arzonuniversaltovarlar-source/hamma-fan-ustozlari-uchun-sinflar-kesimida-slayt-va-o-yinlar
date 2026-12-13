import { TopicData } from '../types/curriculum';

/**
 * Normalizes Uzbek apostrophe variants (oʻ, o', o’, o‘, gʻ, g', ʼ, `)
 * and lowercases text for accent/apostrophe-insensitive search.
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u02BB\u02BC\u2018\u2019\u201B\u0060\u00B4']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function scoreTopicMatch(topic: TopicData, rawQuery: string): { matched: boolean; distance: number } {
  const q = normalizeSearchText(rawQuery);
  if (!q) return { matched: true, distance: 0 };

  const candidates = [
    topic.title.uz,
    topic.title.ru,
    topic.title.en,
    topic.subtitle.uz,
    topic.subtitle.ru,
    topic.subtitle.en,
    ...topic.keywords.uz,
    ...topic.keywords.ru,
    ...topic.keywords.en,
  ].map(normalizeSearchText);

  let bestDist = Infinity;

  for (const cand of candidates) {
    if (!cand) continue;
    if (cand.includes(q) || q.includes(cand)) {
      return { matched: true, distance: 0 };
    }
    const words = cand.split(' ');
    for (const w of words) {
      if (!w) continue;
      if (w.startsWith(q)) {
        return { matched: true, distance: 0.2 };
      }
      const dist = levenshtein(q, w);
      const maxAllowed = q.length >= 6 ? 2 : q.length >= 3 ? 1 : 0;
      if (dist <= maxAllowed && dist < bestDist) {
        bestDist = dist;
      }
    }
    const fullDist = levenshtein(q, cand);
    if (fullDist < bestDist) {
      bestDist = fullDist;
    }
  }

  const maxFullAllowed = q.length >= 6 ? 2 : q.length >= 3 ? 1 : 0;
  return {
    matched: bestDist <= maxFullAllowed,
    distance: bestDist,
  };
}

export function searchTopics(
  topics: TopicData[],
  query: string
): { matches: TopicData[]; similar: TopicData[] } {
  const trimmed = query.trim();
  if (!trimmed) {
    return { matches: topics, similar: [] };
  }

  const scored = topics.map((topic) => ({
    topic,
    ...scoreTopicMatch(topic, trimmed),
  }));

  const matches = scored
    .filter((s) => s.matched)
    .sort((a, b) => a.distance - b.distance)
    .map((s) => s.topic);

  if (matches.length > 0) {
    return { matches, similar: [] };
  }

  // Provide up to 3 closest topics as "similar" suggestions (prefer ready topics)
  const similar = scored
    .sort((a, b) => {
      const aReady = a.topic.status === 'ready' ? 0 : 1;
      const bReady = b.topic.status === 'ready' ? 0 : 1;
      if (aReady !== bReady) return aReady - bReady;
      return a.distance - b.distance;
    })
    .slice(0, 3)
    .map((s) => s.topic);

  return { matches: [], similar };
}

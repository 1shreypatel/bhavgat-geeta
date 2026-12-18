import { CHAPTERS, TOTAL_VERSES } from '../data/gitaData';

const verseCache = new Map();
let chaptersCache = null;

export async function fetchVerse(chapter, verse) {
  const key = `${chapter}:${verse}`;
  if (verseCache.has(key)) {
    return verseCache.get(key);
  }

  const res = await fetch(`https://vedicscriptures.github.io/slok/${chapter}/${verse}/`);
  if (!res.ok) {
    throw new Error(`Unable to fetch Chapter ${chapter}, Verse ${verse} (HTTP ${res.status})`);
  }

  const data = await res.json();
  verseCache.set(key, data);
  return data;
}

export async function fetchChaptersMetadata() {
  if (chaptersCache) return chaptersCache;

  try {
    const res = await fetch('https://vedicscriptures.github.io/chapters/');
    if (!res.ok) throw new Error('Chapters request failed');
    const apiChapters = await res.json();

    chaptersCache = CHAPTERS.map((local) => {
      const remote = apiChapters.find((item) => item.chapter_number === local.n);
      return {
        ...local,
        meaningEn: remote?.meaning?.en || local.meaning,
        summaryEn: remote?.summary?.en || local.theme,
        apiTranslation: remote?.translation || local.en,
      };
    });
    return chaptersCache;
  } catch {
    return CHAPTERS.map((local) => ({
      ...local,
      meaningEn: local.meaning,
      summaryEn: local.theme,
      apiTranslation: local.en,
    }));
  }
}

export function getDailyVerseCoordinates(date = new Date()) {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date - startOfYear;
  const dayOfYear = Math.floor(diff / 86400000);
  const index = dayOfYear % TOTAL_VERSES;

  let cumulative = 0;
  for (const ch of CHAPTERS) {
    if (index < cumulative + ch.v) {
      return { chapter: ch.n, verse: index - cumulative + 1 };
    }
    cumulative += ch.v;
  }
  return { chapter: 2, verse: 47 };
}

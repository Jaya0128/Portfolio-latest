import Fuse from "fuse.js";
import { QUESTIONS } from "@/content/questions";
import type { Question } from "@/content/types";

const STRICT_THRESHOLD = 0.42;

const strictFuse = new Fuse(QUESTIONS, {
  keys: [
    { name: "text", weight: 0.6 },
    { name: "aliases", weight: 0.4 },
  ],
  includeScore: true,
  threshold: STRICT_THRESHOLD,
  ignoreLocation: true,
  minMatchCharLength: 2,
});

const fallbackFuse = new Fuse(QUESTIONS, {
  keys: [
    { name: "text", weight: 0.6 },
    { name: "aliases", weight: 0.4 },
  ],
  includeScore: true,
  threshold: 1.0,
  ignoreLocation: true,
  minMatchCharLength: 1,
});

export interface SearchResult {
  matched: boolean;
  items: Question[];
}

/**
 * Fuzzy-searches QUESTIONS (text + aliases) with Fuse.js.
 * Returns up to 3 matches when above threshold, or 3 nearest fallback
 * questions with `matched: false` when nothing matches well enough.
 */
export function searchQuestions(rawQuery: string): SearchResult {
  const query = rawQuery.trim();
  if (!query) {
    return { matched: true, items: [] };
  }

  const hits = strictFuse.search(query, { limit: 3 });
  if (hits.length > 0) {
    return {
      matched: true,
      items: hits.map((h) => h.item),
    };
  }

  const nearest = fallbackFuse.search(query, { limit: 3 });
  const fallbackItems =
    nearest.length > 0 ? nearest.map((h) => h.item) : QUESTIONS.slice(0, 3);

  return {
    matched: false,
    items: fallbackItems,
  };
}

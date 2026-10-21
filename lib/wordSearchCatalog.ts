import indexingBaseline from "@/data/word-search-indexing-baseline.json";
import { wordSearches, type WordSearch } from "@/data/wordSearches";

const normalize = (value: string) => value
  .toLowerCase()
  .replace(/&/g, " and ")
  .replace(/[^a-z0-9]+/g, " ")
  .trim()
  .replace(/\s+/g, " ");

const normalizedWords = (wordSearch: WordSearch) =>
  [...new Set(wordSearch.wordList.map(normalize))].sort();

export const getWordSearchWordListKey = (wordSearch: WordSearch) =>
  normalizedWords(wordSearch).join("|");

export const getWordSearchIntentKey = (wordSearch: WordSearch) =>
  [wordSearch.animal, wordSearch.theme, wordSearch.difficulty].map(normalize).join("|");

// Preserve the pre-task indexing policy. Content corrections must not silently
// mark additional historical URLs noindex through changing heuristic rankings.
// New content is not silently excluded: only the historical noindex list is frozen.
const excludedSlugs = new Set<string>(indexingBaseline.noindexSlugs);

export const indexableWordSearches = wordSearches.filter(wordSearch => !excludedSlugs.has(wordSearch.slug));

export const isIndexableWordSearch = (slug: string) => !excludedSlugs.has(slug);

const titleCase = (value: string) => value
  .split(/[\s-]+/)
  .filter(Boolean)
  .map(part => part.charAt(0).toUpperCase() + part.slice(1))
  .join(" ");

export const getWordSearchPageTitle = (wordSearch: WordSearch) =>
  `${titleCase(wordSearch.animal)} ${wordSearch.theme} ${wordSearch.difficulty} Word Search — ${normalizedWords(wordSearch).length} Words`;

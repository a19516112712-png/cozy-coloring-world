import wordSearchCurated from "@/data/word-search-curated.json";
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

// Curated unique-wordlist, theme-matched animal word search puzzles.
// Duplicate, off-topic, and holiday-stuffed permutations remain accessible at their
// historical URLs with noindex and zero ad tags to protect overall site quality.
const curatedSlugs = new Set<string>(wordSearchCurated.indexableSlugs);

export const indexableWordSearches = wordSearches.filter((wordSearch) => curatedSlugs.has(wordSearch.slug));

export const isIndexableWordSearch = (slug: string) => curatedSlugs.has(slug);

const titleCase = (value: string) => value
  .split(/[\s-]+/)
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(" ");

export const getWordSearchPageTitle = (wordSearch: WordSearch) =>
  `${titleCase(wordSearch.animal)} ${wordSearch.theme} ${wordSearch.difficulty} Word Search — ${normalizedWords(wordSearch).length} Words`;

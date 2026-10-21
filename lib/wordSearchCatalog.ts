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

const relevanceScore = (wordSearch: WordSearch) => {
  const words = new Set(normalizedWords(wordSearch));
  const subjectTokens = normalize(`${wordSearch.animal} ${wordSearch.theme}`).split(" ");
  return subjectTokens.filter(token => token.length > 2 && words.has(token)).length;
};

const originalOrder = new Map(wordSearches.map((wordSearch, index) => [wordSearch.slug, index]));
const rankedWordSearches = [...wordSearches].sort((a, b) =>
  relevanceScore(b) - relevanceScore(a)
  || normalizedWords(b).length - normalizedWords(a).length
  || a.slug.length - b.slug.length
  || (originalOrder.get(a.slug) ?? 0) - (originalOrder.get(b.slug) ?? 0)
);

const retainedSlugs = new Set<string>();
const retainedWordLists = new Set<string>();
const retainedIntents = new Set<string>();

for (const wordSearch of rankedWordSearches) {
  const wordListKey = getWordSearchWordListKey(wordSearch);
  const intentKey = getWordSearchIntentKey(wordSearch);
  if (retainedWordLists.has(wordListKey) || retainedIntents.has(intentKey)) continue;
  retainedWordLists.add(wordListKey);
  retainedIntents.add(intentKey);
  retainedSlugs.add(wordSearch.slug);
}

export const indexableWordSearches = wordSearches.filter(wordSearch => retainedSlugs.has(wordSearch.slug));

export const isIndexableWordSearch = (slug: string) => retainedSlugs.has(slug);

const titleCase = (value: string) => value
  .split(/[\s-]+/)
  .filter(Boolean)
  .map(part => part.charAt(0).toUpperCase() + part.slice(1))
  .join(" ");

export const getWordSearchPageTitle = (wordSearch: WordSearch) =>
  `${titleCase(wordSearch.animal)} ${wordSearch.theme} ${wordSearch.difficulty} Word Search — ${normalizedWords(wordSearch).length} Words`;

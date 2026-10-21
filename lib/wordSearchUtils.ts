// Generate once during static rendering; clients consume the serialized result.
export type WordSearchDifficulty = "Easy" | "Medium" | "Hard";
export interface PuzzleWord {
  word: string;
  labels: string[];
}
const DIRECTIONS = [
  { dr: 0, dc: 1, name: "right" }, { dr: 0, dc: -1, name: "left" },
  { dr: 1, dc: 0, name: "down" }, { dr: -1, dc: 0, name: "up" },
  { dr: 1, dc: 1, name: "diag-down-right" }, { dr: 1, dc: -1, name: "diag-down-left" },
  { dr: -1, dc: 1, name: "diag-up-right" }, { dr: -1, dc: -1, name: "diag-up-left" },
] as const;
type Direction = (typeof DIRECTIONS)[number];
export interface PlacedWord extends PuzzleWord {
  row: number;
  col: number;
  direction: Direction["name"];
  dr: number;
  dc: number;
}
export interface WordSearchPuzzle {
  slug: string;
  seed: number;
  difficulty: WordSearchDifficulty;
  size: number;
  words: PuzzleWord[];
  grid: string[][];
  placedWords: PlacedWord[];
  success: true;
  failedWords: [];
}
const GRID_SIZES = { Easy: 10, Medium: 12, Hard: 15 };
const MAX_GRID_SIZE = 40;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function getGridSize(difficulty: WordSearchDifficulty): number {
  const size = GRID_SIZES[difficulty];
  if (!size) throw new Error("Unknown word search difficulty: " + difficulty);
  return size;
}

export function normalizeWordSearchWords(wordList: string[]): PuzzleWord[] {
  const words = new Map<string, PuzzleWord>();
  for (const input of wordList) {
    const label = input.normalize("NFC").trim().replace(/\s+/gu, " ");
    // English grid letters: fold accents; omit word separators, never letters.
    const word = label.normalize("NFKD").replace(/\p{M}/gu, "")
      .toUpperCase().replace(/[\s\-\u2010-\u2015'\u2018\u2019]/gu, "");
    if (!/^[A-Z]+$/.test(word)) throw new Error("Invalid word: " + JSON.stringify(input));
    const existing = words.get(word);
    if (!existing) words.set(word, { word, labels: [label] });
    else if (!existing.labels.some((value) => value.toLowerCase() === label.toLowerCase())) {
      // Keep distinct readable aliases; do not silently discard their meaning.
      existing.labels.push(label);
    }
  }
  if (!words.size) throw new Error("At least one word is required");
  return [...words.values()];
}

function hashSeed(slug: string): number {
  let value = 2166136261;
  for (let i = 0; i < slug.length; i++) value = Math.imul(value ^ slug.charCodeAt(i), 16777619);
  return value >>> 0;
}

// Mulberry32, local to this puzzle: no global randomness or time dependence.
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function placeWords(words: PuzzleWord[], size: number, directions: readonly Direction[], random: () => number) {
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(""));
  const placedWords: PlacedWord[] = [];
  for (const word of words) {
    let selected: PlacedWord | undefined;
    let candidates = 0;
    // Enumerate every legal fit; seeded reservoir sampling chooses one.
    for (const direction of directions) {
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          const endRow = row + direction.dr * (word.word.length - 1);
          const endCol = col + direction.dc * (word.word.length - 1);
          if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) continue;
          let fits = true;
          for (let i = 0; i < word.word.length; i++) {
            const cell = grid[row + direction.dr * i][col + direction.dc * i];
            if (cell && cell !== word.word[i]) { fits = false; break; }
          }
          if (fits && random() < 1 / ++candidates) {
            selected = { ...word, row, col, direction: direction.name, dr: direction.dr, dc: direction.dc };
          }
        }
      }
    }
    if (!selected) return null; // Discard the whole attempt, not this word.
    for (let i = 0; i < word.word.length; i++) {
      grid[selected.row + selected.dr * i][selected.col + selected.dc * i] = word.word[i];
    }
    placedWords.push(selected);
  }
  return { grid, placedWords };
}

export function generateWordSearchGrid(wordList: string[], difficulty: WordSearchDifficulty, slug: string): WordSearchPuzzle {
  try {
    if (!slug.trim()) throw new Error("A stable slug is required");
    const words = normalizeWordSearchWords(wordList);
    const longest = Math.max(...words.map((word) => word.word.length));
    const baseSize = getGridSize(difficulty);
    const initialSize = longest > baseSize ? longest + 2 : baseSize;
    const finalSize = Math.max(initialSize, words.length);
    if (finalSize > MAX_GRID_SIZE) {
      throw new Error("Puzzle exceeds the supported 40×40 grid: " + words.length + " words, longest " + longest);
    }
    const seed = hashSeed(slug);
    const sorted = [...words].sort((a, b) => b.word.length - a.word.length);
    const directions = difficulty === "Easy" ? [DIRECTIONS[0], DIRECTIONS[2]]
      : difficulty === "Medium" ? [DIRECTIONS[0], DIRECTIONS[2], DIRECTIONS[4]] : DIRECTIONS;
    const finish = (size: number, result: { grid: string[][]; placedWords: PlacedWord[] }, random: () => number): WordSearchPuzzle => {
      if (result.placedWords.length !== words.length) throw new Error("Incomplete placements");
      for (const placed of result.placedWords) {
        for (let i = 0; i < placed.word.length; i++) {
          if (result.grid[placed.row + placed.dr * i]?.[placed.col + placed.dc * i] !== placed.word[i]) {
            throw new Error("Invalid placement: " + placed.word);
          }
        }
      }
      for (const row of result.grid) {
        for (let col = 0; col < size; col++) if (!row[col]) row[col] = LETTERS[Math.floor(random() * LETTERS.length)];
      }
      return { slug, seed, difficulty, size, words, ...result, success: true, failedWords: [] };
    };
    for (let size = initialSize; size <= finalSize; size++) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const random = seededRandom(seed ^ Math.imul(size, 0x9e3779b1) ^ attempt);
        const result = placeWords(sorted, size, directions, random);
        if (result) return finish(size, result, random);
      }
    }
    // Guaranteed bounded fallback: one distinct row per word. Rightward is
    // legal at every difficulty. No recursion, silent drops or infinite retry.
    const random = seededRandom(seed ^ 0xa5a5a5a5);
    const rows = Array.from({ length: finalSize }, (_, row) => row);
    for (let i = rows.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [rows[i], rows[j]] = [rows[j], rows[i]];
    }
    const grid: string[][] = Array.from({ length: finalSize }, () => Array(finalSize).fill(""));
    const placedWords = sorted.map((word, index): PlacedWord => {
      const row = rows[index];
      const col = Math.floor(random() * (finalSize - word.word.length + 1));
      for (let i = 0; i < word.word.length; i++) grid[row][col + i] = word.word[i];
      return { ...word, row, col, direction: "right", dr: 0, dc: 1 };
    });
    return finish(finalSize, { grid, placedWords }, random);
  } catch (error) {
    throw new Error('Word search "' + slug + '" failed: ' + (error instanceof Error ? error.message : String(error)));
  }
}

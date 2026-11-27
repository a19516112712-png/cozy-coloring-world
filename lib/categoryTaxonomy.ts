import { indexableColoringPages as coloringPages, type ColoringPage } from "@/lib/coloringCatalog";

// Public category slugs are the canonical IDs. Keep legacy resource IDs as
// explicit aliases; the broad "cozy-coloring" bucket is deliberately NOT one.
export const coloringCategorySlugs = [
  "cute-animals", "tiny-animal-worlds", "cottagecore-coloring",
  "rainy-day-coloring", "fantasy-coloring", "seasonal-coloring",
  "food-bakery", "coffee-shop-scenes", "bookstore-coloring",
  "garden-coloring", "christmas-coloring", "halloween-coloring",
  "village-life", "reading-coloring", "tea-party-scenes",
] as const;

export type ColoringCategorySlug = typeof coloringCategorySlugs[number];
const aliases: Readonly<Record<string, ColoringCategorySlug>> = {
  fantasy: "fantasy-coloring",
  "bakery-coloring": "food-bakery",
  "tea-party-coloring": "tea-party-scenes",
  "coffee-shop": "coffee-shop-scenes",
};
const canonicalSlugs = new Set<string>(coloringCategorySlugs);
type CategoryEvidence = { slug: ColoringCategorySlug; source: "category" | "tags"; value: string };

// Reviewed source-label errors: these titles/tags describe outdoor scenery or
// astronomy, not a garden or a season. Do not silently migrate the source data.
const excludedPrimaryCategories: Readonly<Record<string, ColoringCategorySlug>> = {
  "bold-easy-lakeside-afternoon": "garden-coloring",
  "bold-easy-woodland-morning": "garden-coloring",
  "bold-easy-nature-walk": "garden-coloring",
  "bold-easy-forest-adventure": "garden-coloring",
  "bold-easy-river-bend": "garden-coloring",
  "bold-easy-forest-path": "garden-coloring",
  "bold-easy-mountain-scene": "garden-coloring",
  "bold-easy-star-pattern": "seasonal-coloring",
  "bold-easy-star-cluster": "seasonal-coloring",
  "bold-easy-crescent-moon": "seasonal-coloring",
};

// Only existing tags are tokenized, including existing multi-word topic tags.
// Never inspect slug, boilerplate descriptions or SEO keywords to invent a topic.
const tagTopics: Partial<Record<ColoringCategorySlug, readonly string[]>> = {
  "cottagecore-coloring": ["cottage", "cottages", "countryside", "farmhouse", "thatched"],
  "rainy-day-coloring": ["rain", "rainy", "rainstorm", "raindrops", "puddle"],
  "fantasy-coloring": ["fantasy", "unicorn", "dragon", "wizard", "enchanted", "potion"],
  "seasonal-coloring": ["spring", "summer", "autumn", "winter", "seasonal", "christmas", "halloween", "easter"],
  "food-bakery": ["bakery", "baking", "bread", "pastry", "pastries", "cake", "cakes", "cupcake", "cupcakes", "cookie", "cookies", "pancake", "pancakes", "candy", "dessert", "croissant", "scones", "muffins", "donuts", "pie", "pies", "jam", "cheese", "noodle"],
  "coffee-shop-scenes": ["cafe", "café", "caf", "coffee", "espresso", "latte"],
  "bookstore-coloring": ["bookstore", "bookshop", "library"],
  "garden-coloring": ["garden", "gardens", "gardening", "greenhouse", "botanical", "florist"],
  "christmas-coloring": ["christmas"],
  "halloween-coloring": ["halloween"],
  "village-life": ["village", "town", "market", "community"],
  "reading-coloring": ["reading", "book", "books", "library", "relaxing", "meditation"],
  "tea-party-scenes": ["tea", "teapot", "teacup"],
};
const animalTags = new Set([
  "cat", "cats", "kitten", "bear", "bunny", "rabbit", "fox", "mouse",
  "hamster", "frog", "duck", "duckling", "penguin", "squirrel", "hedgehog",
  "deer", "otter", "raccoon", "owl", "panda", "beaver", "badger", "mole",
  "chipmunk", "goose", "turtle", "puppy", "dog", "animals", "animal",
]);

export function getCategoryEvidence(page: Pick<ColoringPage, "slug" | "category" | "tags">): CategoryEvidence[] {
  const evidence: CategoryEvidence[] = [];
  const primary = canonicalSlugs.has(page.category)
    ? page.category as ColoringCategorySlug : aliases[page.category];
  if (primary && excludedPrimaryCategories[page.slug] !== primary) {
    evidence.push({ slug: primary, source: "category", value: page.category });
  }
  const tokens = new Set(page.tags.flatMap(tag => tag.toLowerCase().split(/[\s-]+/)));
  for (const slug of coloringCategorySlugs) {
    if (slug === primary) continue;
    let match = tagTopics[slug]?.find(token => tokens.has(token));
    if (slug === "cute-animals") match = [...tokens].find(token => animalTags.has(token));
    if (slug === "tiny-animal-worlds" && tokens.has("tiny") && [...tokens].some(token => animalTags.has(token))) match = "tiny + animal";
    if (match) evidence.push({ slug, source: "tags", value: match });
  }
  return evidence;
}

const evidenceBySlug = new Map(coloringPages.map(page => [page.slug, getCategoryEvidence(page)]));
const pagesByCategory = new Map<ColoringCategorySlug, ColoringPage[]>(coloringCategorySlugs.map(slug => [slug, []]));
// Sort once, retaining the existing newest-first / later-entry tie break.
const orderedPages = coloringPages.map((page, index) => ({ page, index }))
  .sort((a, b) => b.page.createdAt.localeCompare(a.page.createdAt) || b.index - a.index);
for (const { page } of orderedPages) {
  for (const { slug } of evidenceBySlug.get(page.slug) ?? []) pagesByCategory.get(slug)!.push(page);
}

export function getCategoryPages(slug: string): readonly ColoringPage[] {
  return pagesByCategory.get(slug as ColoringCategorySlug) ?? [];
}

export function getColoringCategorySlugs(page: ColoringPage): ColoringCategorySlug[] {
  return (evidenceBySlug.get(page.slug) ?? getCategoryEvidence(page)).map(entry => entry.slug);
}

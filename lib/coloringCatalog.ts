import {
  coloringPages as sourceColoringPages,
  type ColoringPage,
} from "@/data/coloring-pages";

export const noindexColoringSlugs = new Set([
  "owl-relaxing-in-a-reading-chai-1",
  "owl-cute-owl-reading-a-book-in-a",
]);

const titleOverrides: Record<string, string> = {
  "cat-bedroom-with-blankets-and": "Cat Bedroom with Blankets",
  "cute-owl-reading-a-book-in-a-c": "Cute Owl Reading a Book in a Library",
  "owl-cute-owl-reading-a-book-in-a": "Cute Owl Reading a Book in a Library",
  "owl-relaxing-in-a-reading-chai": "Owl Relaxing in a Reading Chair",
  "owl-relaxing-in-a-reading-chai-1": "Owl Relaxing in a Reading Chair",
};

const descriptionOverrides: Record<string, string> = {
  "cute-owl-reading-a-book-in-a-c": "A cute owl reads a book in front of library shelves on this free printable coloring page.",
  "owl-cute-owl-reading-a-book-in-a": "This alternate page shows the same cute owl reading a book in front of library shelves.",
  "owl-relaxing-in-a-reading-chai": "A relaxed owl reads a book in a cozy armchair on this free printable coloring page.",
  "owl-relaxing-in-a-reading-chai-1": "This alternate page shows the same relaxed owl reading a book in a cozy armchair.",
};

const descriptionCounts = new Map<string, number>();
for (const page of sourceColoringPages) {
  const description = page.description.trim();
  descriptionCounts.set(description, (descriptionCounts.get(description) ?? 0) + 1);
}

const titleOccurrencesByDescription = new Map<string, Map<string, number>>();

function normalizeTitle(page: ColoringPage) {
  const override = titleOverrides[page.slug];
  if (override) return override;

  return page.title.replace(/\s+(?:Colo|Colori|Colorin)$/i, "").trim();
}

function formatCategory(category: string) {
  return category.replace(/-/g, " ");
}

function meaningfulTags(page: ColoringPage, title: string) {
  const normalizedTitle = title.toLowerCase();
  return page.tags
    .filter((tag) => !["coloring page", "printable", "free", "kids", "adults"].includes(tag.toLowerCase()))
    .filter((tag) => !normalizedTitle.includes(tag.toLowerCase()))
    .slice(0, 2);
}

function uniqueDescription(page: ColoringPage, title: string) {
  const subject = title.replace(/\s+Coloring Page$/i, "").trim();
  const category = formatCategory(page.category);
  const tags = meaningfulTags(page, title);
  const tagText = tags.length > 0 ? ` with ${tags.join(" and ")} details` : "";
  const difficulty = page.difficulty.toLowerCase();
  const difficultyArticle = page.difficulty === "Easy" ? "an" : "a";
  const descriptionKey = page.description.trim();
  const titleKey = title.toLowerCase();
  const titleOccurrences = titleOccurrencesByDescription.get(descriptionKey) ?? new Map<string, number>();
  const occurrence = titleOccurrences.get(titleKey) ?? 0;
  titleOccurrences.set(titleKey, occurrence + 1);
  titleOccurrencesByDescription.set(descriptionKey, titleOccurrences);

  const variants = [
    `Download this free printable ${subject} coloring page${tagText}. It is ${difficultyArticle} ${difficulty} design from the ${category} collection.`,
    `Print this free ${subject} coloring page from the ${category} collection. The ${difficulty} design features the page's ${tags.length > 0 ? tags.join(" and ") : "existing theme"}.`,
    `Enjoy a free printable ${subject} coloring page${tagText}. This resource is labeled ${difficulty} in the ${category} collection.`,
  ];

  return variants[occurrence % variants.length];
}

export const allColoringPages: ColoringPage[] = sourceColoringPages.map((page) => {
  const title = normalizeTitle(page);
  const hasDuplicateDescription = (descriptionCounts.get(page.description.trim()) ?? 0) > 1;

  return {
    ...page,
    title,
    description: descriptionOverrides[page.slug]
      ?? (hasDuplicateDescription ? uniqueDescription(page, title) : page.description),
    longDescription: title === page.title
      ? page.longDescription
      : page.longDescription.replaceAll(page.title, title),
    altText: title === page.title
      ? page.altText
      : page.altText.replaceAll(page.title, title),
  };
});

export const indexableColoringPages = allColoringPages.filter(
  (page) => !noindexColoringSlugs.has(page.slug),
);

export function isIndexableColoringPage(slug: string) {
  return !noindexColoringSlugs.has(slug);
}

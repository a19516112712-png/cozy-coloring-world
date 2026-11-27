import coloringQualityNoindex from "@/data/coloring-quality-noindex.json";
import {
  coloringPages as sourceColoringPages,
  type ColoringPage,
} from "@/data/coloring-pages";
import { getColoringAsset } from "@/lib/coloringAssets";

export const noindexColoringSlugs = new Set<string>([
  ...coloringQualityNoindex.noindexSlugs,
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

function normalizeTitle(page: ColoringPage) {
  return titleOverrides[page.slug] ?? page.title;
}

export const allColoringPages: ColoringPage[] = sourceColoringPages.map((page) => {
  const title = normalizeTitle(page);

  return {
    ...page,
    title,
    description: descriptionOverrides[page.slug] ?? page.description,
    longDescription: title === page.title
      ? page.longDescription
      : page.longDescription.replaceAll(page.title, title),
    altText: title === page.title
      ? page.altText
      : page.altText.replaceAll(page.title, title),
  };
});

export const indexableColoringPages = allColoringPages.filter(
  (page) => !noindexColoringSlugs.has(page.slug) && getColoringAsset(page.imageUrl)?.available === true,
);

const indexableColoringSlugSet = new Set(indexableColoringPages.map((page) => page.slug));

export function isIndexableColoringPage(slug: string) {
  return indexableColoringSlugSet.has(slug);
}

export type { ColoringPage } from "@/data/coloring-pages";

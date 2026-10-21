import { coloringPages } from "@/data/coloring-pages";
import { wordSearches } from "@/data/wordSearches";
import { blogPosts } from "@/data/blogPosts";
import { getColoringAsset } from "@/lib/coloringAssets";
import { indexableColoringPages } from "@/lib/coloringCatalog";
import { indexableWordSearches } from "@/lib/wordSearchCatalog";
// These are repository inventories, never a claim about Google indexing.
// Generated HTML and sitemap counts are measured separately after a fresh build.
export const contentStats = {
  coloring: {
    records: coloringPages.length,
    downloadable: coloringPages.filter(p => getColoringAsset(p.imageUrl)?.available).length,
    indexEligible: indexableColoringPages.length,
  },
  wordSearch: { records: wordSearches.length, indexEligible: indexableWordSearches.length },
  blog: { records: blogPosts.length },
};

import type { MetadataRoute } from "next";
import { getColoringAsset } from "@/lib/coloringAssets";
import { SITE_URL } from "@/lib/site";
import { categories } from "@/data/categories";
import { indexableColoringPages as coloringPages } from "@/lib/coloringCatalog";
import { blogPosts } from "@/data/blogPosts";
import { faqPages } from "@/data/faqs";
import { indexableWordSearches } from "@/lib/wordSearchCatalog";
import blogNoindex from "@/data/blog-noindex.json";

export const dynamic = "force-static";

const noindexBlogSlugs = new Set<string>(blogNoindex.noindexSlugs);

const noindexCategorySlugs = new Set([
  "christmas-coloring",
  "halloween-coloring",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  // Core static and trust routes
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/categories`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/coloring-pages`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/collections`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/word-search`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/editorial-policy`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/cookie-policy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/how-we-create-content`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/educational-purpose`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure`, changeFrequency: "monthly", priority: 0.3 },
  ];

  // Category hub routes (page 1 only)
  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((cat) => !noindexCategorySlugs.has(cat.slug))
    .map((cat) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  // Verified, unique-artwork coloring detail routes
  const coloringRoutes: MetadataRoute.Sitemap = coloringPages
    .filter((page) => getColoringAsset(page.imageUrl)?.available === true)
    .map((page) => ({
      url: `${baseUrl}/coloring/${page.slug}`,
      lastModified: new Date(page.updatedAt ?? page.createdAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  // Substantive blog article routes
  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((post) => !noindexBlogSlugs.has(post.slug))
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt ?? post.date),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  // Expanded printing & licensing FAQ guides
  const faqRoutes: MetadataRoute.Sitemap = faqPages.map((faq) => ({
    url: `${baseUrl}/faq/${faq.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Curated, unique-wordlist, theme-matched word search routes
  const wordSearchRoutes: MetadataRoute.Sitemap = indexableWordSearches.map((ws) => ({
    url: `${baseUrl}/word-search/${ws.slug}`,
    lastModified: new Date(ws.updatedAt ?? ws.createdAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...coloringRoutes,
    ...blogRoutes,
    ...faqRoutes,
    ...wordSearchRoutes,
  ];
}

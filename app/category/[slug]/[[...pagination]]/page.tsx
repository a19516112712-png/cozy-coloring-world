import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { getPaginationPath, parsePaginationSegments } from "@/lib/pagination";
import AdBanner from "@/components/AdBanner";
import RelatedArticles from "@/components/RelatedArticles";
import Breadcrumb from "@/components/Breadcrumb";
import CategoryColoringCard from "@/components/CategoryColoringCard";
import Pagination from "@/components/Pagination";
import { categories } from "@/data/categories";
import { getCategoryPages } from "@/lib/categoryTaxonomy";
import { indexableWordSearches as wordSearches } from "@/lib/wordSearchCatalog";

interface Props {
  params: Promise<{ slug: string; pagination?: string[] }>;
}

const PAGE_SIZE = 50;
const noindexCategorySlugs = new Set(["christmas-coloring", "halloween-coloring"]);
const sortedWordSearches = [...wordSearches].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

function getCategoryCount(slug: string): number {
  return slug === "word-search" ? sortedWordSearches.length : getCategoryPages(slug).length;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((category) => {
    const totalPages = Math.ceil(getCategoryCount(category.slug) / PAGE_SIZE);
    return Array.from({ length: totalPages }, (_, index) => ({
      slug: category.slug,
      pagination: index === 0 ? [] : ["page", String(index + 1)],
    }));
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, pagination } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const count = getCategoryCount(slug);
  const totalPages = Math.ceil(count / PAGE_SIZE);
  const page = parsePaginationSegments(pagination);
  if (!page || page > totalPages) notFound();

  const isWordSearch = slug === "word-search";
  const basePath = `/category/${slug}`;
  const metadata = generatePageMetadata({
    title: `${category.name}${page > 1 ? ` — Page ${page} of ${totalPages}` : ""} | ${count} Free Printable ${isWordSearch ? "Puzzles" : "Coloring Pages"}`,
    description: `Browse page ${page} of ${totalPages} in our ${count}-item ${category.name} ${isWordSearch ? "word search" : "coloring page"} collection.`,
    path: getPaginationPath(basePath, page),
  });
  if (!noindexCategorySlugs.has(slug) && page === 1) return metadata;
  return {
    ...metadata,
    robots: {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug, pagination } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const isWordSearch = slug === "word-search";
  const coloringResources = isWordSearch ? [] : getCategoryPages(slug);
  const count = isWordSearch ? sortedWordSearches.length : coloringResources.length;
  if (count === 0) notFound();
  const totalPages = Math.ceil(count / PAGE_SIZE);
  const currentPage = parsePaginationSegments(pagination);
  if (!currentPage || currentPage > totalPages) notFound();

  const start = (currentPage - 1) * PAGE_SIZE;
  const puzzles = isWordSearch ? sortedWordSearches.slice(start, start + PAGE_SIZE) : [];
  const pages = isWordSearch ? [] : coloringResources.slice(start, start + PAGE_SIZE);
  const basePath = `/category/${slug}`;
  const currentPath = getPaginationPath(basePath, currentPage);
  const resourceLabel = isWordSearch ? "word search puzzles" : "coloring pages";
  const shouldShowAds = !noindexCategorySlugs.has(slug) && currentPage === 1;
  const visibleResources = isWordSearch
    ? puzzles.map(item => ({ title: item.title, url: `/word-search/${item.slug}` }))
    : pages.map(item => ({ title: item.title, url: `/coloring/${item.slug}` }));
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name}${currentPage > 1 ? ` — Page ${currentPage}` : ""}`,
    url: `https://tinyanimalworlds.com${currentPath}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: visibleResources.length,
      itemListElement: visibleResources.map((resource, index) => ({
        "@type": "ListItem",
        position: start + index + 1,
        name: resource.title,
        url: `https://tinyanimalworlds.com${resource.url}`,
      })),
    },
  };

  return (
    <div className="page-container py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[
        { name: "Home", url: "https://tinyanimalworlds.com" },
        { name: "Categories", url: "https://tinyanimalworlds.com/categories" },
        { name: category.name, url: `https://tinyanimalworlds.com${basePath}` },
        ...(currentPage > 1 ? [{ name: `Page ${currentPage}`, url: `https://tinyanimalworlds.com${currentPath}` }] : []),
      ]} />

      <div className="text-center mb-10">
        <div className="inline-flex w-20 h-20 rounded-3xl items-center justify-center text-4xl mb-5" style={{ backgroundColor: `${category.color}60` }}>{category.emoji}</div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa">
          {category.name}{isWordSearch ? " Puzzles" : " Coloring Pages"}{currentPage > 1 ? ` — Page ${currentPage}` : ""}
        </h1>
        <p className="mt-4 text-lg text-cocoa/70 max-w-2xl mx-auto leading-relaxed">
          {category.description}. Browse {count} free printable {resourceLabel}; page {currentPage} of {totalPages}.
        </p>
      </div>

      {shouldShowAds && <AdBanner slot="1111111111" className="mb-10" />}

      <div data-category-resources={slug} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-10">
        {isWordSearch ? puzzles.map((puzzle) => (
          <Link prefetch={false} key={puzzle.slug} href={`/word-search/${puzzle.slug}`}
            className="rounded-cozy border border-blush/20 bg-white p-5 shadow-card hover:shadow-hover">
            <h2 className="font-semibold text-cocoa">{puzzle.title}</h2>
            <p className="mt-2 text-sm text-cocoa/60">{puzzle.difficulty} · {puzzle.wordList.length} words</p>
          </Link>
        )) : pages.map((page) => <CategoryColoringCard key={page.id} page={page} />)}
      </div>

      <Pagination basePath={basePath} currentPage={currentPage} totalPages={totalPages} />
      {shouldShowAds && <AdBanner slot="2222222222" className="mt-10" />}
      <RelatedArticles categoryId={category.id} type="article" count={6} title="Related Articles" />

      <section className="mt-16 pt-10 border-t border-blush/20">
        <h2 className="text-lg font-semibold text-cocoa mb-5 text-center">Explore More Categories</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.filter(item => item.slug !== slug).map((item) => (
            <Link prefetch={false} key={item.id} href={`/category/${item.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill border border-blush/30 bg-white text-cocoa text-sm font-medium hover:border-rose hover:text-rose shadow-card">
              <span>{item.emoji}</span>{item.name}<span className="text-xs text-cocoa/30">({getCategoryCount(item.slug)})</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

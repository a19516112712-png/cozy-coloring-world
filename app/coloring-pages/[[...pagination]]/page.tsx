import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/seo";
import { getPaginationPath, parsePaginationSegments } from "@/lib/pagination";
import ColoringCard from "@/components/ColoringCard";
import Pagination from "@/components/Pagination";
import AdBanner from "@/components/AdBanner";
import Breadcrumb from "@/components/Breadcrumb";
import { indexableColoringPages as coloringPages } from "@/lib/coloringCatalog";

interface Props {
  params: Promise<{ pagination?: string[] }>;
}

const PAGE_SIZE = 24;
const sortedPages = [...coloringPages].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const totalPages = Math.ceil(sortedPages.length / PAGE_SIZE);

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: totalPages }, (_, index) => ({
    pagination: index === 0 ? [] : ["page", String(index + 1)],
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pagination } = await params;
  const page = parsePaginationSegments(pagination);
  if (!page || page > totalPages) notFound();
  const path = getPaginationPath("/coloring-pages", page);
  const metadata = generatePageMetadata({
    title: page === 1 ? "All Free Coloring Pages | Tiny Animal Worlds" : `All Free Coloring Pages — Page ${page} of ${totalPages}`,
    description: page === 1
      ? "Browse and download free printable coloring pages for families, teachers, and adults."
      : `Browse free printable coloring pages on page ${page} of ${totalPages}.`,
    path,
  });
  if (page === 1) return metadata;
  return {
    ...metadata,
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default async function AllPagesPage({ params }: Props) {
  const { pagination } = await params;
  const currentPage = parsePaginationSegments(pagination);
  if (!currentPage || currentPage > totalPages) notFound();

  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePages = sortedPages.slice(start, start + PAGE_SIZE);
  const currentPath = getPaginationPath("/coloring-pages", currentPage);

  return (
    <div className="page-container py-12 sm:py-16">
      <Breadcrumb items={[
        { name: "Home", url: "https://tinyanimalworlds.com" },
        { name: "All Coloring Pages", url: "https://tinyanimalworlds.com/coloring-pages" },
        ...(currentPage > 1 ? [{ name: `Page ${currentPage}`, url: `https://tinyanimalworlds.com${currentPath}` }] : []),
      ]} />
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-cocoa">
          All Coloring Pages ✨{currentPage > 1 ? ` — Page ${currentPage}` : ""}
        </h1>
        <p className="mt-3 text-cocoa/60 max-w-lg mx-auto">
          Browse all {coloringPages.length} free printable coloring pages — page {currentPage} of {totalPages}.
        </p>
      </div>

      <div className="card-grid mb-8">
        {visiblePages.map((page) => <ColoringCard key={page.id} page={page} />)}
      </div>

      <Pagination basePath="/coloring-pages" currentPage={currentPage} totalPages={totalPages} />
      {currentPage === 1 && <AdBanner slot="5555555555" />}
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { getPaginationPath, parsePaginationSegments } from "@/lib/pagination";
import RelatedArticles from "@/components/RelatedArticles";
import Pagination from "@/components/Pagination";
import { collections, getCollectionPages } from "@/data/collections";

interface Props {
  params: Promise<{ slug: string; pagination?: string[] }>;
}

const PAGE_SIZE = 24;
const baseUrl = "https://tinyanimalworlds.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.flatMap((collection) => {
    const totalPages = Math.ceil(getCollectionPages(collection).length / PAGE_SIZE);
    return Array.from({ length: totalPages }, (_, index) => ({
      slug: collection.slug,
      pagination: index === 0 ? [] : ["page", String(index + 1)],
    }));
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, pagination } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  const count = getCollectionPages(collection).length;
  const totalPages = Math.ceil(count / PAGE_SIZE);
  const page = parsePaginationSegments(pagination);
  if (!page || page > totalPages) notFound();
  const metadata = generatePageMetadata({
    title: `${collection.title}${page > 1 ? ` — Page ${page} of ${totalPages}` : ""} | Free Printable Coloring Pages`,
    description: page === 1 ? collection.description : `${collection.description} Page ${page} of ${totalPages}.`,
    path: getPaginationPath(`/collections/${slug}`, page),
  });
  return {
    ...metadata,
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug, pagination } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  const matchingPages = getCollectionPages(collection);
  const totalPages = Math.ceil(matchingPages.length / PAGE_SIZE);
  const currentPage = parsePaginationSegments(pagination);
  if (!currentPage || currentPage > totalPages) notFound();

  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePages = matchingPages.slice(start, start + PAGE_SIZE);
  const basePath = `/collections/${slug}`;
  const currentPath = getPaginationPath(basePath, currentPage);
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${collection.title}${currentPage > 1 ? ` — Page ${currentPage}` : ""}`,
    description: collection.description,
    url: `${baseUrl}${currentPath}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: visiblePages.length,
      itemListElement: visiblePages.map((page, index) => ({
        "@type": "ListItem",
        position: start + index + 1,
        url: `${baseUrl}/coloring/${page.slug}`,
        name: page.title,
      })),
    },
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Collections", url: `${baseUrl}/collections` },
    { name: collection.title, url: `${baseUrl}${basePath}` },
    ...(currentPage > 1 ? [{ name: `Page ${currentPage}`, url: `${baseUrl}${currentPath}` }] : []),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <article className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-6 text-sm" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <Link prefetch={false} href="/collections" className="text-rose hover:underline">Collections</Link>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa leading-tight mb-3">
            {collection.title}{currentPage > 1 ? ` — Page ${currentPage}` : ""}
          </h1>
          <p className="text-cocoa/50 mb-8">{matchingPages.length} coloring pages · page {currentPage} of {totalPages}</p>
          <div className="prose prose-cocoa max-w-none">
            <p className="text-lg text-cocoa/70 leading-relaxed mb-6">{collection.description}</p>
            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Pages in This Collection</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {visiblePages.map((page) => (
                <Link prefetch={false} key={page.slug} href={`/coloring/${page.slug}`}
                  className="group bg-white rounded-xl border border-blush/20 p-3 hover:shadow-md hover:-translate-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎨</span>
                    <span className="text-xs text-cocoa/70 group-hover:text-rose line-clamp-2">{page.title.replace(" Coloring Page", "")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <Pagination basePath={basePath} currentPage={currentPage} totalPages={totalPages} />
          <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-6">You May Also Like</h2><RelatedArticles currentSlug={slug} type="article" count={3} title="Explore More" /></section>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-cocoa mb-6">Explore More</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link prefetch={false} href="/collections" className="bg-white rounded-xl border border-blush/20 p-4 text-center hover:shadow-md">📚 Collections</Link>
            <Link prefetch={false} href="/categories" className="bg-white rounded-xl border border-blush/20 p-4 text-center hover:shadow-md">🏷️ Categories</Link>
            <Link prefetch={false} href="/coloring-pages" className="bg-white rounded-xl border border-blush/20 p-4 text-center hover:shadow-md">🎨 All Pages</Link>
            <Link prefetch={false} href="/" className="bg-white rounded-xl border border-blush/20 p-4 text-center hover:shadow-md">🏠 Home</Link>
          </div>
        </section>
      </article>
    </>
  );
}

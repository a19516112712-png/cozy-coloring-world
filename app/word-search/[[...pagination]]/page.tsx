import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Pagination from "@/components/Pagination";
import { generatePageMetadata } from "@/lib/seo";
import { getPaginationPath, parsePaginationSegments } from "@/lib/pagination";
import { getWordSearchPageTitle, indexableWordSearches as wordSearches } from "@/lib/wordSearchCatalog";

interface Props {
  params: Promise<{ pagination?: string[] }>;
}

const PAGE_SIZE = 24;
const sorted = [...wordSearches].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const totalPages = Math.ceil(sorted.length / PAGE_SIZE);

const animalEmojis: Record<string, string> = {
  fox: "🦊", bunny: "🐰", bear: "🐻", duck: "🦆", cat: "🐱", dog: "🐶",
  hedgehog: "🦔", squirrel: "🐿️", raccoon: "🦝", deer: "🦌", owl: "🦉",
  penguin: "🐧", koala: "🐨", panda: "🐼", tiger: "🐯", lion: "🦁",
  elephant: "🐘", monkey: "🐵", giraffe: "🦒", zebra: "🦓",
};

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

const popularThemes = [
  { animal: "fox", label: "Fox", emoji: "🦊" },
  { animal: "bunny", label: "Bunny", emoji: "🐰" },
  { animal: "bear", label: "Bear", emoji: "🐻" },
  { animal: "duck", label: "Duck", emoji: "🦆" },
  { animal: "cat", label: "Cat", emoji: "🐱" },
  { animal: "dog", label: "Dog", emoji: "🐶" },
  { animal: "deer", label: "Deer", emoji: "🦌" },
  { animal: "penguin", label: "Penguin", emoji: "🐧" },
];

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
  const metadata = generatePageMetadata({
    title: page === 1
      ? "Animal Word Search Printables | Free Printable Word Searches"
      : `Animal Word Search Printables — Page ${page} of ${totalPages}`,
    description: page === 1
      ? "Browse our curated library of free printable animal word search puzzles for families, classrooms, and homeschool activities."
      : `Browse printable animal word searches on page ${page} of ${totalPages}.`,
    path: getPaginationPath("/word-search", page),
  });
  if (page === 1) return metadata;
  return {
    ...metadata,
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

function PuzzleLinks({ puzzles }: { puzzles: typeof wordSearches }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {puzzles.map((ws) => (
        <Link prefetch={false} key={ws.id} href={`/word-search/${ws.slug}`} data-indexable-word-search={ws.slug}
          className="bg-white rounded-cozy border border-blush/20 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{animalEmojis[ws.animal] || "🔍"}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-cocoa group-hover:text-rose transition-colors line-clamp-2">
                {getWordSearchPageTitle(ws)}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className={`px-2 py-0.5 rounded-full ${difficultyColors[ws.difficulty]}`}>{ws.difficulty}</span>
            <span className="text-cocoa/40">{ws.wordCount} words</span>
            <span className="text-cocoa/40">Ages {ws.ageRange}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default async function WordSearchListPage({ params }: Props) {
  const { pagination } = await params;
  const currentPage = parsePaginationSegments(pagination);
  if (!currentPage || currentPage > totalPages) notFound();

  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePuzzles = sorted.slice(start, start + PAGE_SIZE);
  const easyCount = wordSearches.filter(ws => ws.difficulty === "Easy").length;
  const mediumCount = wordSearches.filter(ws => ws.difficulty === "Medium").length;
  const hardCount = wordSearches.filter(ws => ws.difficulty === "Hard").length;

  return (
    <div className="min-h-screen">
      <section className="bg-cream/50 border-b border-blush/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-rose bg-rose/10 px-3 py-1 rounded-full mb-4">🔍 Word Search Puzzles</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-4">
              Free Printable Animal Word Searches{currentPage > 1 ? ` — Page ${currentPage}` : ""}
            </h1>
            <p className="text-cocoa/60 text-lg leading-relaxed mb-6">Browse our curated collection of {wordSearches.length} free printable animal word search puzzles.</p>
            <div className="flex justify-center gap-6 sm:gap-10">
              <div className="text-center"><p className="text-2xl sm:text-3xl font-bold text-rose">{wordSearches.length}</p><p className="text-xs text-cocoa/50">Puzzles</p></div>
              <div className="text-center"><p className="text-2xl sm:text-3xl font-bold text-cocoa">{easyCount}</p><p className="text-xs text-cocoa/50">Easy</p></div>
              <div className="text-center"><p className="text-2xl sm:text-3xl font-bold text-cocoa">{mediumCount}</p><p className="text-xs text-cocoa/50">Medium</p></div>
              <div className="text-center"><p className="text-2xl sm:text-3xl font-bold text-cocoa">{hardCount}</p><p className="text-xs text-cocoa/50">Hard</p></div>
            </div>
          </div>
        </div>
      </section>

      {currentPage === 1 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-2xl font-bold text-cocoa mb-6 flex items-center gap-2"><span>⭐</span> Popular Themes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {popularThemes.map((theme) => {
              const count = wordSearches.filter(ws => ws.animal === theme.animal).length;
              const featuredPuzzle = wordSearches.find(ws => ws.animal === theme.animal);
              if (!featuredPuzzle) return null;
              return (
                <Link prefetch={false} key={theme.animal} href={`/word-search/${featuredPuzzle.slug}`}
                  className="bg-white rounded-cozy border border-blush/20 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all text-center group">
                  <span className="text-3xl block mb-2">{theme.emoji}</span>
                  <p className="text-sm font-semibold text-cocoa group-hover:text-rose">{theme.label}</p>
                  <p className="text-xs text-cocoa/40">{count} puzzles</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-bold text-cocoa mb-6 flex flex-wrap items-center gap-2">
          <span>📋</span> Word Searches
          <span className="text-sm font-normal text-cocoa/40">(page {currentPage} of {totalPages})</span>
        </h2>
        <PuzzleLinks puzzles={visiblePuzzles} />
        <Pagination basePath="/word-search" currentPage={currentPage} totalPages={totalPages} />
      </section>

      <section className="bg-cream/30 border-t border-blush/20 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: "🎨", label: "Coloring Pages", href: "/coloring-pages" },
              { icon: "🏷️", label: "Categories", href: "/categories" },
              { icon: "📝", label: "Blog", href: "/blog" },
            ].map((item) => (
              <Link prefetch={false} key={item.href} href={item.href}
                className="bg-white rounded-cozy border border-blush/20 p-5 hover:shadow-md text-center group">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <p className="text-sm font-semibold text-cocoa group-hover:text-rose">{item.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

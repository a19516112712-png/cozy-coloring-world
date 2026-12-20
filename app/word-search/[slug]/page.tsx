import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { indexableColoringPages as coloringPages } from "@/lib/coloringCatalog";
import AdBanner from "@/components/AdBanner";
import WordSearchGrid from "@/components/WordSearchGrid";
import PrintButton from "@/components/PrintButton";
import { generateWordSearchGrid } from "@/lib/wordSearchUtils";
import { getWordSearchPageTitle, indexableWordSearches, isIndexableWordSearch } from "@/lib/wordSearchCatalog";
import wordGlossary from "@/data/word-search-glossary.json";

const glossaryMap: Record<string, string> = wordGlossary;

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export function generateStaticParams() {
  return indexableWordSearches.map((ws) => ({ slug: ws.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ws = indexableWordSearches.find((w) => w.slug === slug);
  if (!ws) return {};
  return generatePageMetadata({
    title: `${getWordSearchPageTitle(ws)} | Free Printable`,
    description: ws.description,
    path: `/word-search/${slug}`,
  });
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Hard: "bg-red-100 text-red-800",
};

const animalEmojis: Record<string, string> = {
  fox: "🦊", bunny: "🐰", bear: "🐻", duck: "🦆", cat: "🐱", dog: "🐶",
  hedgehog: "🦔", squirrel: "🐿️", raccoon: "🦝", deer: "🦌", owl: "🦉",
  penguin: "🐧", koala: "🐨", panda: "🐼", tiger: "🐯", lion: "🦁",
  elephant: "🐘", monkey: "🐵", giraffe: "🦒", zebra: "🦓",
};


function puzzleDirections(difficulty: string) {
  return difficulty === "Easy" ? "left to right and top to bottom" : difficulty === "Medium" ? "left to right, top to bottom, and diagonally down to the right" : "horizontally, vertically, and diagonally, including backward directions";
}

export default async function WordSearchPage({ params }: Props) {
  const { slug } = await params;
  const ws = indexableWordSearches.find((w) => w.slug === slug);
  if (!ws) notFound();

  const isIndexable = isIndexableWordSearch(slug);
  const pageTitle = getWordSearchPageTitle(ws);
  const puzzle = generateWordSearchGrid(ws.wordList, ws.difficulty, ws.slug);
  const wordCount = puzzle.words.length;
  const baseUrl = "https://tinyanimalworlds.com";

  const sameAnimalSearches = indexableWordSearches
    .filter((w) => w.animal === ws.animal && w.slug !== ws.slug)
    .slice(0, 3);

  const sameDifficultySearches = indexableWordSearches
    .filter((w) => w.difficulty === ws.difficulty && w.animal !== ws.animal)
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .slice(0, 3);

  const relatedColoring = coloringPages
    .filter((p) => p.slug.includes(ws.animal))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

  const animalName = ws.animal.charAt(0).toUpperCase() + ws.animal.slice(1);
  const directions = puzzleDirections(ws.difficulty);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Word Search", url: `${baseUrl}/word-search` },
    { name: pageTitle, url: `${baseUrl}/word-search/${ws.slug}` },
  ]);

  const teacherNote = `This ${puzzle.size}×${puzzle.size} ${animalName.toLowerCase()} puzzle hides ${wordCount} vocabulary words (${directions}), including ${puzzle.words.slice(0, 3).map(w => w.labels[0]).join(", ")}. Review the glossary below before printing or solving on screen.`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-cream/50 border-b border-blush/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-xs text-cocoa/50">
              <Link prefetch={false} href="/" className="hover:text-rose transition-colors">Home</Link>
              <span>/</span>
              <Link prefetch={false} href="/categories" className="hover:text-rose transition-colors">Categories</Link>
              <span>/</span>
              <span className="text-cocoa/70">Word Search</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <Link prefetch={false} href="/word-search" className="inline-flex items-center gap-1 text-sm text-cocoa/50 hover:text-rose transition-colors">
            <span>←</span> Back to All Word Searches
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Hero */}
              <div className="mb-8">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-rose bg-rose/10 px-3 py-1 rounded-full mb-4">
                  🔍 Word Search Puzzle
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-3">
                  {pageTitle}
                </h1>
                <p className="text-cocoa/60 text-lg leading-relaxed max-w-2xl">
                  {ws.description}
                </p>
              {/* Learning Goal */}
              <div className="mb-6 p-5 bg-mint/20 rounded-xl border border-mint/30">
                <h2 className="text-lg font-bold text-cocoa mb-2 flex items-center gap-2">
                  <span>🎯</span> Learning Goal
                </h2>
                <p className="text-cocoa/70 text-sm leading-relaxed">
                  Find {wordCount} words in this {puzzle.size} × {puzzle.size} grid. Search {directions}. The displayed list defines the vocabulary for this activity.
                </p>
              </div>

              </div>

              {/* Word Search Grid Visual */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 sm:p-8 shadow-card mb-8">
                <h2 className="text-xl font-bold text-cocoa mb-4 flex items-center gap-2">
                  <span>🔍</span> {animalName} {ws.theme} Word Search
                </h2>
                <WordSearchGrid puzzle={puzzle} />
              </div>

              {/* Print Button */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 p-6 bg-cream/50 rounded-cozy border border-blush/20">
                <div className="flex-1">
                  <h3 className="font-semibold text-cocoa mb-1">Ready to Print!</h3>
                  <p className="text-sm text-cocoa/60">Use your browser print function (Ctrl+P / Cmd+P) to print this word search puzzle.</p>
                </div>
                <PrintButton puzzle={puzzle} title={pageTitle} />
              </div>

              {/* Puzzle Information */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-8">
                <h2 className="text-xl font-bold text-cocoa mb-4 flex items-center gap-2">
                  <span>📋</span> Puzzle Information
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-cream/50 rounded-xl p-4 text-center">
                    <span className="text-2xl block mb-1">🎨</span>
                    <p className="text-xs text-cocoa/50 uppercase tracking-wide">Theme</p>
                    <p className="text-sm font-semibold text-cocoa">{animalName} {ws.theme}</p>
                  </div>
                  <div className="bg-cream/50 rounded-xl p-4 text-center">
                    <span className="text-2xl block mb-1">📊</span>
                    <p className="text-xs text-cocoa/50 uppercase tracking-wide">Difficulty</p>
                    <p className="text-sm font-semibold text-cocoa">{ws.difficulty}</p>
                  </div>
                  <div className="bg-cream/50 rounded-xl p-4 text-center">
                    <span className="text-2xl block mb-1">🔤</span>
                    <p className="text-xs text-cocoa/50 uppercase tracking-wide">Word Count</p>
                    <p className="text-sm font-semibold text-cocoa">{wordCount} words</p>
                  </div>
                  <div className="bg-cream/50 rounded-xl p-4 text-center">
                    <span className="text-2xl block mb-1">👶</span>
                    <p className="text-xs text-cocoa/50 uppercase tracking-wide">Suggested Ages</p>
                    <p className="text-sm font-semibold text-cocoa">Ages {ws.ageRange}</p>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-cream/30 rounded-xl">
                  <h3 className="font-semibold text-cocoa mb-3 flex items-center gap-2">
                    <span>📝</span> Words to Find
                  </h3>

              {/* Teacher Note */}
              <div className="mb-8 p-5 bg-lavender/20 rounded-xl border border-lavender/30">
                <h2 className="text-lg font-bold text-cocoa mb-2 flex items-center gap-2">
                  <span>🍎</span> Teacher Note
                </h2>
                <p className="text-cocoa/70 text-sm leading-relaxed">
                  {teacherNote}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                    {puzzle.words.map((word) => (
                      <span key={word.word} className="px-3 py-1 bg-white border border-blush/20 rounded-full text-sm font-medium text-cocoa capitalize">
                        {word.labels.join(" / ")}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vocabulary Glossary — Educational Value */}
              {puzzle.words.some((w) => glossaryMap[w.labels[0].toLowerCase().trim()]) && (
                <section className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-8">
                  <h2 className="text-xl font-bold text-cocoa mb-2 flex items-center gap-2">
                    <span>📖</span> {animalName} Vocabulary &amp; Nature Glossary
                  </h2>
                  <p className="text-sm text-cocoa/60 mb-5">
                    Use these concise definitions before or after solving the puzzle to build animal and nature vocabulary in classrooms, homeschool lessons, or family reading time.
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {puzzle.words.map((word) => {
                      const key = word.labels[0].toLowerCase().trim();
                      const definition = glossaryMap[key];
                      if (!definition) return null;
                      return (
                        <div key={word.word} className="p-3.5 rounded-xl bg-cream/40 border border-blush/15">
                          <dt className="text-sm font-semibold text-cocoa capitalize mb-1">{word.labels[0]}</dt>
                          <dd className="text-xs text-cocoa/70 leading-relaxed">{definition}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </section>
              )}

              <p className="text-xs text-cocoa/60 bg-cream/40 rounded-xl p-4 border border-blush/15 mb-8">
                <strong>Printing tip:</strong> Use the Print button above with <em>Fit to Page</em> on US Letter or A4 paper. See our{" "}
                <Link prefetch={false} href="/faq/faq-how-do-i-print-coloring-pages-at-home" className="text-rose hover:underline">Home Printing Guide</Link>{" "}
                for classroom printing tips.
              </p>

              {isIndexable && (
                <div className="mb-8">
                  <AdBanner slot="below-content" />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {sameAnimalSearches.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>🔍</span> More {animalName} Puzzles
                  </h3>
                  <div className="space-y-3">
                    {sameAnimalSearches.map((rws) => (
                      <Link prefetch={false} key={rws.id} href={`/word-search/${rws.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group">
                        <span className="text-xl flex-shrink-0">🔍</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">{getWordSearchPageTitle(rws)}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[rws.difficulty]}`}>{rws.difficulty}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {sameDifficultySearches.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>📊</span> {ws.difficulty} Level Puzzles
                  </h3>
                  <div className="space-y-3">
                    {sameDifficultySearches.map((rws) => (
                      <Link prefetch={false} key={rws.id} href={`/word-search/${rws.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group">
                        <span className="text-lg flex-shrink-0">{animalEmojis[rws.animal] || "🔍"}</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">{getWordSearchPageTitle(rws)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedColoring.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>🎨</span> Related {animalName} Coloring Pages
                  </h3>
                  <div className="space-y-3">
                    {relatedColoring.map((cp) => (
                      <Link prefetch={false} key={cp.slug} href={`/coloring/${cp.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group">
                        <span className="text-xl flex-shrink-0">🎨</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">{cp.title}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card">
                <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                  <span>🔍</span> All Word Searches
                </h3>
                <p className="text-xs text-cocoa/60 mb-4">
                  Explore our curated library of {indexableWordSearches.length} free printable animal word search puzzles!
                </p>
                <Link prefetch={false} href="/word-search" className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-rose text-white rounded-pill text-sm font-semibold hover:bg-rose/90 transition-all">
                  Browse All Puzzles →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}

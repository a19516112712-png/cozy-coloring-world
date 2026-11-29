import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { wordSearches } from "@/data/wordSearches";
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
  return wordSearches.map((ws) => ({ slug: ws.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ws = wordSearches.find((w) => w.slug === slug);
  if (!ws) return {};
  const metadata = generatePageMetadata({
    title: `${getWordSearchPageTitle(ws)} | Free Printable`,
    description: ws.description,
    path: `/word-search/${slug}`,
  });
  if (isIndexableWordSearch(slug)) return metadata;
  return {
    ...metadata,
    robots: {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    },
  };
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Hard: "bg-red-100 text-red-800",
};

const commonFAQs = [
  {
    question: "How do I download and print this word search?",
    answer: "Simply view the puzzle and use your browser's print function (Ctrl+P or Cmd+P) to print. For best results, select 'Fit to Page' in print settings. You can also screenshot the puzzle to save it digitally.",
  },
  {
    question: "Are these word search puzzles really free?",
    answer: "Yes! All word search puzzles on Tiny Animal Worlds are 100% free to view, print, and use for personal and classroom purposes. No sign-up required.",
  },
  {
    question: "What age group are these word searches for?",
    answer: "Age labels are suggestions. Review the displayed word list, grid size, word lengths, and search directions; a simple grid can still contain advanced vocabulary.",
  },
  {
    question: "Can teachers use these in classrooms?",
    answer: "Yes. Teachers can print these word search puzzles for classroom activities, optional homework, or quiet activity time after reviewing the displayed words and difficulty.",
  },
  {
    question: "How does this word search activity work?",
    answer: "Simply print the grid or solve it directly on screen by locating and circling each vocabulary word in the letter grid. Use the built-in Show Solution toggle whenever you want to verify row and column coordinates.",
  },
];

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
  const ws = wordSearches.find((w) => w.slug === slug);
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
  const pageFAQs = [...commonFAQs, {
    question: "Which directions and words does this puzzle use?",
    answer: `This ${puzzle.size} by ${puzzle.size} grid contains ${wordCount} words. Search ${directions}. The longest listed word has ${Math.max(...puzzle.words.map(w => w.word.length))} letters.`,
  }];
  const faqSchema = generateFAQSchema(pageFAQs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Word Search", url: `${baseUrl}/word-search` },
    { name: pageTitle, url: `${baseUrl}/word-search/${ws.slug}` },
  ]);



  const teacherNote = `Preview the ${wordCount} listed words, including ${puzzle.words.slice(0, 3).map(w => w.labels[0]).join(", ")}, before assigning this activity. Difficulty describes the search directions, not a verified reading level. The age label is a suggestion; explain unfamiliar vocabulary first.`;
  const howToUseSteps = [
    { step: 1, title: "Read the list", desc: "Check the meaning and spelling of each displayed word. Spaces, hyphens, and apostrophes are omitted in the letter grid." },
    { step: 2, title: "Print the puzzle", desc: "Use the Print Word Search button for a clean copy of this same grid. Select Fit to Page on US Letter or A4 paper." },
    { step: 3, title: "Search the grid", desc: `Look ${directions}. Mark each found word on the list.` },
    { step: 4, title: "Check the answer", desc: "Open Show Solution to see each word's start and end row and column. Row and column numbers start at 1." },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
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

              {/* Educational Benefits */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-8">
                {/* How to Use + Print Instructions */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-8">
                <h2 className="text-xl font-bold text-cocoa mb-4 flex items-center gap-2">
                  <span>📋</span> How to Use This {animalName} Word Search
                </h2>
                <ol className="space-y-4">
                  {howToUseSteps.map((s) => (
                    <li key={s.step} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-rose/10 text-rose rounded-full flex items-center justify-center text-xs font-bold">{s.step}</span>
                      <div>
                        <p className="text-sm font-medium text-cocoa">{s.title}</p>
                        <p className="text-xs text-cocoa/60 mt-0.5">{s.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 pt-6 border-t border-blush/10">
                  <h3 className="text-sm font-semibold text-cocoa mb-3 flex items-center gap-2">
                    <span>🖨️</span> Print Settings
                  </h3>
                  <ul className="space-y-2 text-xs text-cocoa/60">
                    <li>• Use standard 8.5"x11" letter paper or A4</li>
                    <li>• Select <strong>Fit to Page</strong> in your print dialog</li>
                    <li>• Choose <strong>Portrait</strong> orientation for best fit</li>
                    <li>• Cardstock recommended for classroom reuse</li>
                  </ul>
                </div>
              </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-8">
                <h2 className="text-xl font-bold text-cocoa mb-4 flex items-center gap-2">
                  <span>❓</span> Frequently Asked Questions
                </h2>
                <div className="space-y-2">
                  {pageFAQs.map((faq, i) => (
                    <details key={i} className="group bg-cream/50 rounded-xl border border-blush/10 overflow-hidden">
                      <summary className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-cream transition-colors font-medium text-cocoa text-sm">
                        {faq.question}
                        <span className="text-rose text-xs group-open:rotate-180 transition-transform ml-2">▼</span>
                      </summary>
                      <p className="px-3.5 pb-3.5 text-xs text-cocoa/65 leading-relaxed">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>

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

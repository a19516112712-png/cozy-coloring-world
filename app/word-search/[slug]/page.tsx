import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { wordSearches } from "@/data/wordSearches";
import { coloringPages } from "@/data/coloring-pages";
import AdBanner from "@/components/AdBanner";
import WordSearchGrid from "@/components/WordSearchGrid";
import PrintButton from "@/components/PrintButton";
import { generateWordSearchGrid } from "@/lib/wordSearchUtils";
import { getWordSearchPageTitle, indexableWordSearches, isIndexableWordSearch } from "@/lib/wordSearchCatalog";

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

const pageFAQs = [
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
    answer: "We offer puzzles for ages 4 through 12. Easy puzzles (ages 4-7) have 8-10 short words with simple layouts. Medium (ages 6-10) have 10-12 words. Hard (ages 8-12) have 15 words with diagonal and backward placements.",
  },
  {
    question: "Can teachers use these in classrooms?",
    answer: "Yes. Teachers can print these word search puzzles for classroom activities, optional homework, or quiet activity time after reviewing the displayed words and difficulty.",
  },
  {
    question: "How does this word search activity work?",
    answer: "A word search is a screen-free activity in which the listed words are located and circled in a letter grid. Results vary by user and context, so this site does not promise a specific result.",
  },
];

const animalEmojis: Record<string, string> = {
  fox: "🦊", bunny: "🐰", bear: "🐻", duck: "🦆", cat: "🐱", dog: "🐶",
  hedgehog: "🦔", squirrel: "🐿️", raccoon: "🦝", deer: "🦌", owl: "🦉",
  penguin: "🐧", koala: "🐨", panda: "🐼", tiger: "🐯", lion: "🦁",
  elephant: "🐘", monkey: "🐵", giraffe: "🦒", zebra: "🦓",
};


// Helper: generate unique learning goal per puzzle
function generateLearningGoal(animal: string, theme: string, difficulty: string, wordCount: number, ageRange: string, slug: string): string {
  const animalName = animal.charAt(0).toUpperCase() + animal.slice(1);
  const goals: Record<string, string[]> = {
    "Easy": [
      `Find and circle ${wordCount} ${animalName.toLowerCase()}-related words in an Easy grid labeled for ages ${ageRange}.`,
      `Locate ${wordCount} simple ${animalName.toLowerCase()}-themed words in a beginner-friendly grid labeled for ages ${ageRange}.`,
      `Search the grid for ${wordCount} ${animalName.toLowerCase()}-themed words using the displayed word list. Suggested age range: ${ageRange}.`,
    ],
    "Medium": [
      `Find ${wordCount} ${animalName.toLowerCase()}-related words placed horizontally, vertically, or diagonally. Suggested age range: ${ageRange}.`,
      `Use the displayed list to locate ${wordCount} ${animalName.toLowerCase()}-themed words in multiple directions. Suggested age range: ${ageRange}.`,
      `Search the Medium grid for ${wordCount} ${animalName.toLowerCase()}-themed words. Suggested age range: ${ageRange}.`,
    ],
    "Hard": [
      `Find ${wordCount} ${animalName.toLowerCase()}-related words with backward, diagonal, and multi-directional placements. Suggested age range: ${ageRange}.`,
      `Use the displayed list to locate ${wordCount} ${animalName.toLowerCase()}-themed words in a complex multi-directional grid. Suggested age range: ${ageRange}.`,
      `Search the Hard grid for ${wordCount} ${animalName.toLowerCase()}-themed words with more complex letter arrangements. Suggested age range: ${ageRange}.`,
    ],
  };
  const pool = goals[difficulty] || goals["Easy"];
  // Deterministic selection based on slug hash
  let hash = 0;
  for (let i = 0; i < (slug?.length || 0); i++) {
    hash = ((hash << 5) - hash) + (slug?.charCodeAt(i) || 0);
    hash |= 0;
  }
  return pool[Math.abs(hash) % pool.length];
}

// Helper: generate teacher note per puzzle
function generateTeacherNote(animal: string, theme: string, difficulty: string, wordCount: number): string {
  const animalName = animal.charAt(0).toUpperCase() + animal.slice(1);
  const themeDesc = theme.replace(/-/g, " ");
  if (difficulty === "Easy") {
    return `This Easy ${animalName.toLowerCase()} ${themeDesc} word search contains ${wordCount} listed words. It can be offered as an optional morning warm-up, literacy-center item, or early-finisher activity after the teacher reviews the puzzle.`;
  } else if (difficulty === "Medium") {
    return `This Medium ${animalName.toLowerCase()} ${themeDesc} puzzle contains ${wordCount} words placed in multiple directions. It can be used individually or with a partner after the teacher reviews the word list and difficulty.`;
  } else {
    return `This Hard ${animalName.toLowerCase()} ${themeDesc} word search contains ${wordCount} words with backward, diagonal, and multi-directional placements. It can be offered as an optional challenge after the teacher reviews the puzzle.`;
  }
}

// Helper: generate how-to-use steps per puzzle
function generateHowToUse(animal: string, difficulty: string, ageRange: string): Array<{step: number, title: string, desc: string}> {
  const animalName = animal.charAt(0).toUpperCase() + animal.slice(1);
  return [
    { step: 1, title: "Preview the Words", desc: `Read the ${animalName.toLowerCase()}-themed word list before starting and check any unfamiliar terms. Suggested age range: ${ageRange}.` },
    { step: 2, title: "Print at the Right Size", desc: "Use standard letter paper (8.5x11) or A4. Select 'Fit to Page' in your print settings for optimal sizing. For classroom reuse, print on cardstock and slip into sheet protectors — students can use dry-erase markers and puzzles last for years." },
    { step: 3, title: difficulty === "Easy" ? "Start with Horizontal Words" : "Scan Methodically", desc: difficulty === "Easy" ? `Scan left-to-right for horizontal words, then top-to-bottom for vertical words. Suggested age range: ${ageRange}.` : "Scan row by row for the first letter of each target word. Remember that Hard and Medium grids may include diagonal or backward placements." },
    { step: 4, title: "Mark Each Word", desc: `Circle each word in the grid and mark it off the displayed list. Continue until all words in the ${difficulty.toLowerCase()} puzzle have been found.` },
    { step: 5, title: "Optional Follow-Up", desc: `After the puzzle, users can write a sentence using words from the list or draw a ${animalName.toLowerCase()} in its habitat if they want another activity.` },
  ];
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
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const relatedColoring = coloringPages
    .filter((p) => p.slug.includes(ws.animal))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

  const animalName = ws.animal.charAt(0).toUpperCase() + ws.animal.slice(1);
  const faqSchema = generateFAQSchema(pageFAQs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Word Search", url: `${baseUrl}/word-search` },
    { name: pageTitle, url: `${baseUrl}/word-search/${ws.slug}` },
  ]);


  
  const teacherNote = generateTeacherNote(ws.animal, ws.theme, ws.difficulty, wordCount);
  const howToUseSteps = generateHowToUse(ws.animal, ws.difficulty, ws.ageRange);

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
                  {generateLearningGoal(ws.animal, ws.theme, ws.difficulty, wordCount, ws.ageRange, ws.slug)}
                </p>
              </div>

              </div>

              {/* Ad Banner */}
              {isIndexable && (
                <div className="mb-8">
                  <AdBanner slot="above-content" />
                </div>
              )}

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
                    <p className="text-xs text-cocoa/50 uppercase tracking-wide">Age Range</p>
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
                      <Link prefetch={false} key={cp.id} href={`/coloring/${cp.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group">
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
                  Explore our full collection of 100+ free printable word search puzzles featuring your favorite animals!
                </p>
                <Link prefetch={false} href="/categories" className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-rose text-white rounded-pill text-sm font-semibold hover:bg-rose/90 transition-all">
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

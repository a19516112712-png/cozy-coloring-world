import { contentStats } from '@/lib/contentStats';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'Tiny Animal Worlds | Free Printable Coloring Pages',
  description: 'Download free cute printable coloring pages for kids and adults. Cozy, kawaii, and cottagecore designs. Browse available image downloads and printable puzzles.',
  path: '/',
});

import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ColoringCard from "@/components/ColoringCard";
import AdBanner from "@/components/AdBanner";
import Newsletter from "@/components/Newsletter";
import Link from "next/link";
import { categories } from "@/data/categories";
import { indexableColoringPages as coloringPages } from "@/lib/coloringCatalog";
import { getCategoryPages } from "@/lib/categoryTaxonomy";
import { blogPosts } from "@/data/blogPosts";
import { faqPages } from "@/data/faqs";
import { indexableWordSearches as wordSearches } from "@/lib/wordSearchCatalog";

const FEATURED_GUIDE_SLUGS = [
  "alcohol-marker-botanical-coloring-guide",
  "ink-tracing-coloring-guide-ocean-nature",
  "floral-mandala-ink-tracing-mindful-coloring",
  "watercolor-coloring-guide-paper-brushes-techniques",
  "woodland-fox-coloring-guide-fur-shading-palettes",
];

export default function HomePage() {
  const latestPages = (() => {
    const indexMap = new Map(coloringPages.map((p, i) => [p.slug, i]));
    return [...coloringPages].sort((a, b) => {
      const dateCmp = b.createdAt.localeCompare(a.createdAt);
      if (dateCmp !== 0) return dateCmp;
      return (indexMap.get(b.slug) ?? 0) - (indexMap.get(a.slug) ?? 0);
    });
  })().slice(0, 12);

  // Deterministic curated selections (no random shuffling across builds)
  const latestSlugSet = new Set(latestPages.map((p) => p.slug));
  const remainingPages = coloringPages.filter((p) => !latestSlugSet.has(p.slug));
  const popularPages = remainingPages.filter((_, idx) => idx % 7 === 0).slice(0, 8);
  const popularSlugSet = new Set(popularPages.map((p) => p.slug));
  const trendingPages = remainingPages
    .filter((p) => !popularSlugSet.has(p.slug))
    .filter((_, idx) => idx % 5 === 0)
    .slice(0, 8);

  const latestWordSearches = [...wordSearches]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  const featuredGuideSet = new Set(FEATURED_GUIDE_SLUGS);
  const featuredGuides = FEATURED_GUIDE_SLUGS
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recentBlogs = [...blogPosts]
    .filter((p) => !featuredGuideSet.has(p.slug))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const topFaqs = faqPages.slice(0, 6);
  const getLiveCategoryCount = (slug: string) =>
    slug === "word-search" ? wordSearches.length : getCategoryPages(slug).length;

  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Tiny Animal Worlds - Free Printable Coloring Pages",
      "description": "Browse free printable coloring pages. Cute animals, cozy cottages, tea parties, gardens, and more!",
      "url": "https://tinyanimalworlds.com"
    }) }} />

    <Hero />

    {/* ===== Featured Original Technique Guides (Editorial Highlight) ===== */}
    <section className="page-container py-10 sm:py-14 bg-cream/40">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-rose mb-1">
            Original Tutorials &amp; Free Sample Sheets
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>✨</span> Featured Coloring Technique Guides
          </h2>
          <p className="mt-1 text-sm text-cocoa/60">
            Step-by-step blending, ink tracing, watercolor, and colored-pencil shading guides with printable practice pages
          </p>
        </div>
        <Link prefetch={false} href="/blog" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          View All {blogPosts.length} Guides →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {featuredGuides.map((guide) => (
          <Link
            prefetch={false}
            key={guide.slug}
            href={`/blog/${guide.slug}`}
            className="bg-white rounded-cozy border border-blush/25 p-5 shadow-card hover:shadow-md hover:-translate-y-0.5 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-rose bg-rose/10 px-2.5 py-0.5 rounded-full">
                  {guide.category}
                </span>
                <span className="text-xs text-cocoa/45">{guide.readTime}</span>
              </div>
              <h3 className="text-base font-bold text-cocoa group-hover:text-rose transition-colors leading-snug">
                {guide.title}
              </h3>
              <p className="text-xs text-cocoa/60 mt-2 line-clamp-3 leading-relaxed">
                {guide.description}
              </p>
            </div>
            <span className="inline-block mt-4 text-xs font-semibold text-rose group-hover:underline">
              Read Guide &amp; Print Free Samples →
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* ===== Latest Coloring Pages — 12 cards ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>🆕</span> Latest Coloring Pages
          </h2>
          <p className="mt-1 text-sm text-cocoa/55">
            Fresh free printable coloring pages — download and start coloring today
          </p>
        </div>
        <Link prefetch={false} href="/coloring-pages" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          Browse {coloringPages.length} Catalog Entries →
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {latestPages.map((page) => (
          <ColoringCard key={page.slug} page={page} />
        ))}
      </div>
    </section>


    {/* ===== Latest Word Searches — 6 cards ===== */}
    <section className="page-container py-10 sm:py-14 bg-cream/30">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>🔍</span> Latest Word Search Puzzles
          </h2>
          <p className="mt-1 text-sm text-cocoa/55">
            Curated printable animal word searches — fun vocabulary activities for classrooms &amp; families
          </p>
        </div>
        <Link prefetch={false} href="/word-search" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          Explore {contentStats.wordSearch.indexEligible} Curated Puzzles →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {latestWordSearches.map((ws) => (
          <Link prefetch={false} key={ws.id}
            href={`/word-search/${ws.slug}`}
            className="bg-white rounded-cozy border border-blush/20 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">
                {ws.animal === "fox" ? "🦊" : ws.animal === "bunny" ? "🐰" : ws.animal === "bear" ? "🐻" : ws.animal === "duck" ? "🦆" : ws.animal === "cat" ? "🐱" : ws.animal === "dog" ? "🐶" : ws.animal === "hedgehog" ? "🦔" : ws.animal === "squirrel" ? "🐿️" : ws.animal === "raccoon" ? "🦝" : ws.animal === "deer" ? "🦌" : ws.animal === "owl" ? "🦉" : ws.animal === "penguin" ? "🐧" : ws.animal === "koala" ? "🐨" : ws.animal === "panda" ? "🐼" : ws.animal === "tiger" ? "🐯" : ws.animal === "lion" ? "🦁" : ws.animal === "elephant" ? "🐘" : ws.animal === "monkey" ? "🐵" : ws.animal === "giraffe" ? "🦒" : ws.animal === "zebra" ? "🦓" : "🔍"}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-cocoa group-hover:text-rose transition-colors line-clamp-2">
                  {ws.title}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-cocoa/50">
              <span className="px-2 py-0.5 bg-cream/50 rounded-full">{ws.difficulty}</span>
              <span>{ws.wordCount} words</span>
              <span>Ages {ws.ageRange}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
{/* ===== Explore Hub — Quick Links ===== */}
    <section className="page-container py-8 sm:py-10 bg-cream/50">
      <h2 className="text-xl sm:text-2xl font-bold text-cocoa text-center mb-6">
        <span>🧭</span> Explore Tiny Animal Worlds
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-4xl mx-auto">
        {[
          { emoji: "🎨", label: "All Pages", href: "/coloring-pages" },
          { emoji: "🏷️", label: "Categories", href: "/categories" },
          { emoji: "📚", label: "Collections", href: "/collections" },
          { emoji: "📝", label: "Blog", href: "/blog" },
          { emoji: "❓", label: "FAQ", href: faqPages.length > 0 ? `/faq/${faqPages[0].slug}` : "/faq" },
          { emoji: "🔍", label: "Word Search", href: "/word-search" },
        ].map((item) => (
          <Link prefetch={false} key={item.label}
            href={item.href}
            className="bg-white rounded-xl border border-blush/20 p-3 sm:p-4 hover:shadow-md hover:-translate-y-0.5 transition-all text-center group"
          >
            <span className="text-xl sm:text-2xl block mb-1">{item.emoji}</span>
            <span className="text-xs sm:text-sm font-medium text-cocoa group-hover:text-rose transition-colors">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* ===== Categories ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
          <span>🎨</span> Choose Your Coloring Adventure
        </h2>
        <p className="mt-1 text-sm text-cocoa/55">
          Browse our cozy collections — cute animals, kawaii, fantasy, and more
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>

    {/* ===== Popular Categories — Text Quick Links ===== */}
    <section className="page-container py-8 sm:py-10">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-lg font-bold text-cocoa mb-4 flex items-center gap-2">
          <span>🏷️</span> Popular Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link prefetch={false} key={cat.id}
              href={`/category/${cat.slug}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blush/20 rounded-full text-xs sm:text-sm text-cocoa/70 hover:text-rose hover:border-rose hover:bg-blush/10 transition-all"
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
              <span className="text-cocoa/30">({getLiveCategoryCount(cat.slug)})</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ===== Popular Coloring Pages — 8 cards ===== */}
    <section className="page-container py-10 sm:py-14 bg-gradient-to-b from-transparent to-blush/10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>💖</span> Popular Coloring Pages
          </h2>
          <p className="mt-1 text-sm text-cocoa/55">
            Most loved by our community — free to download and print
          </p>
        </div>
        <Link prefetch={false} href="/coloring-pages" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          See All →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {popularPages.map((page) => (
          <ColoringCard key={page.slug} page={page} />
        ))}
      </div>
    </section>

    {/* ===== Trending This Week — 8 cards ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>🔥</span> Trending This Week
          </h2>
          <p className="mt-1 text-sm text-cocoa/55">
            What&apos;s hot — hand-picked coloring pages everyone is downloading
          </p>
        </div>
        <Link prefetch={false} href="/coloring-pages" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          Discover More →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {trendingPages.map((page) => (
          <ColoringCard key={page.slug} page={page} />
        ))}
      </div>
    </section>

    {/* ===== From Our Blog — 6 more editorial articles ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
            <span>📝</span> From Our Coloring Blog
          </h2>
          <p className="mt-1 text-sm text-cocoa/55">
            Tips, ideas, and inspiration for coloring enthusiasts
          </p>
        </div>
        <Link prefetch={false} href="/blog" className="text-sm font-medium text-rose hover:underline whitespace-nowrap">
          Read All {blogPosts.length} Articles →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {recentBlogs.map((post) => (
          <Link prefetch={false} key={post.slug}
            href={`/blog/${post.slug}`}
            className="bg-white rounded-xl border border-blush/20 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all group"
          >
            <span className="text-xs text-cocoa/40">{post.date}</span>
            <h3 className="text-sm font-semibold text-cocoa mt-1 group-hover:text-rose transition-colors line-clamp-2">
              {post.title}
            </h3>
            <p className="text-xs text-cocoa/50 mt-2 line-clamp-2">{post.description}</p>
            <span className="inline-block mt-3 text-xs font-medium text-rose group-hover:underline">
              Read Article →
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* ===== FAQ Quick Answers ===== */}
    <section className="page-container py-10 sm:py-14 bg-gradient-to-b from-transparent to-lavender/10">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cocoa flex items-center gap-2">
              <span>❓</span> Frequently Asked Questions
            </h2>
            <p className="mt-1 text-sm text-cocoa/55">
              Quick answers to common coloring questions
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {topFaqs.map((faq) => (
            <Link prefetch={false} key={faq.slug}
              href={`/faq/${faq.slug}`}
              className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group"
            >
              <h3 className="text-sm font-semibold text-cocoa group-hover:text-rose transition-colors">
                {faq.title}
              </h3>
              <p className="text-xs text-cocoa/50 mt-1 line-clamp-2">{faq.description}</p>
              <span className="inline-block mt-2 text-xs font-medium text-rose group-hover:underline">
                Read More →
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link prefetch={false} href="/blog" className="text-sm font-medium text-rose hover:underline">
            Browse All Resources →
          </Link>
        </div>
      </div>
    </section>

    {/* ===== Pinterest Save Board ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-cocoa mb-3 flex items-center justify-center gap-2">
          <span>📌</span> Save to Pinterest
        </h2>
        <p className="text-sm text-cocoa/55 mb-6 max-w-lg mx-auto">
          Love our coloring pages? Save them to your Pinterest boards and share with friends!
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link prefetch={false} href="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#e60023] text-white rounded-full text-sm font-semibold hover:bg-[#cc001f] transition-colors shadow-md">
            <span>✨</span> Explore Technique Guides
          </Link>
          <a
            href="https://www.pinterest.com/fy7766/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-[#e60023] text-[#e60023] rounded-full text-sm font-semibold hover:bg-red-50 transition-colors"
          >
            Follow on Pinterest ↗
          </a>
        </div>
      </div>
    </section>

    {/* ===== How It Works ===== */}
    <section className="page-container py-10 sm:py-14 bg-cream/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-cocoa text-center mb-8">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-2xl mx-auto">
          {[
            { emoji: "🔍", title: "Browse & Choose", desc: "Pick a design from our themed coloring collections" },
            { emoji: "📥", title: "Download Free Printables", desc: "One click — no sign-up, no subscription needed" },
            { emoji: "🖍️", title: "Print & Color", desc: "Print at home and enjoy relaxing coloring time" },
          ].map((item, i) => (
            <div key={i} className="text-center p-5 rounded-cozy border border-blush/20 bg-white shadow-card">
              <span className="text-3xl block mb-3">{item.emoji}</span>
              <h3 className="font-semibold text-cocoa text-sm">{item.title}</h3>
              <p className="mt-1.5 text-xs text-cocoa/55">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ===== Ad Banner ===== */}
    <div className="page-container py-6">
      <AdBanner slot="mid-content" />
    </div>

    {/* ===== SEO Content + FAQ ===== */}
    <section className="page-container py-10 sm:py-14">
      <div className="max-w-3xl mx-auto">
        <div className="prose prose-cocoa max-w-none">
          <h2 className="text-2xl sm:text-3xl font-bold text-cocoa text-center mb-2">
            Free Printable Coloring Pages for Families, Teachers &amp; Adults
          </h2>
          <p className="text-center text-cocoa/45 text-sm mb-8">
            Discover the joy of coloring — download, print, and relax with our curated printable collection
          </p>

          <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">What Are Coloring Pages?</h3>
          <p className="text-cocoa/70 text-sm leading-relaxed mb-5">
            Coloring pages are printable black-and-white illustrations designed for creative relaxation and screen-free fun. Our free printable library features cozy, kawaii, and cottagecore designs — from cute woodland animals and miniature villages to peaceful tea rooms and flower gardens. Browse our <Link prefetch={false} href="/coloring-pages" className="text-rose hover:underline">collection of {contentStats.coloring.indexEligible.toLocaleString("en-US")} curated coloring illustrations</Link>, explore <Link prefetch={false} href="/categories" className="text-rose hover:underline">all categories</Link>, or read our <Link prefetch={false} href="/blog" className="text-rose hover:underline">coloring blog</Link> for printing tips and creative ideas.
          </p>

          <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">Ways to Enjoy Coloring</h3>
          <ul className="space-y-2 text-sm text-cocoa/70">
            <li><strong>Quiet creative time</strong> — Choose colors and work through the illustration at your own pace</li>
            <li><strong>Flexible detail</strong> — Choose simple color blocks or add shading and patterns</li>
            <li><strong>Multiple supplies</strong> — Use crayons, colored pencils, markers, or other suitable materials</li>
            <li><strong>Screen-free fun</strong> — A calming analog break from digital devices</li>
          </ul>

          <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">How to Print</h3>
          <p className="text-cocoa/70 text-sm leading-relaxed mb-5">
            Use standard 8.5×11 letter paper or A4. For markers and watercolors, use cardstock (80lb+). Select &ldquo;High Quality&rdquo; in printer settings. Click download, open image, print — as many copies as you want! Check our <Link prefetch={false} href="/faq/faq-what-paper-is-best-for-coloring-pages" className="text-rose hover:underline">paper guide FAQ</Link> for detailed recommendations.
          </p>

          <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">Popular Coloring Categories</h3>
          <div className="flex flex-wrap gap-2 mb-5 not-prose">
            {categories.slice(0, 8).map((cat) => (
              <Link prefetch={false} key={cat.id}
                href={`/category/${cat.slug}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-cream border border-blush/20 rounded-full text-xs text-cocoa/70 hover:text-rose hover:border-rose transition-all"
              >
                {cat.emoji} {cat.name}
              </Link>
            ))}
            <Link prefetch={false} href="/categories" className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-blush/20 rounded-full text-xs text-rose hover:underline transition-all">
              + More Categories →
            </Link>
          </div>

          <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">Frequently Asked Questions</h3>
          <div className="space-y-2 not-prose">
            {[
              { q: "Are these coloring pages really free?", a: "Yes! All pages are 100% free — no sign-up, no subscription, no hidden costs." },
              { q: "Can I use these in my classroom?", a: "Absolutely! Teachers can print for classroom use. Kids pages have simple bold outlines." },
              { q: "How often do you add new pages?", a: "We add new seasonal themes, illustrations, and guides regularly. Follow us on Pinterest or check our Latest Coloring Pages section for fresh additions." },
              { q: "What materials work best?", a: "Crayons, colored pencils, markers, gel pens, watercolors. Use cardstock for wet media." },
              { q: "Can I share colored pages online?", a: "We love seeing your work! Tag us and link back to our site so others can download originals." },
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-xl border border-blush/20 shadow-card overflow-hidden">
                <summary className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-cream/50 transition-colors font-medium text-cocoa text-xs sm:text-sm">
                  {faq.q}
                  <span className="text-rose text-[10px] group-open:rotate-180 transition-transform ml-2">▼</span>
                </summary>
                <p className="px-3.5 pb-3.5 text-xs sm:text-sm text-cocoa/65 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="text-center mt-6">
            <Link prefetch={false} href="/blog" className="text-sm font-medium text-rose hover:underline">
              Browse More FAQs & Resources →
            </Link>
          </p>
        </div>
      </div>
    </section>

    {/* ===== Bottom Quick Links ===== */}
    <section className="page-container py-10 sm:py-14 bg-cocoa/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-cocoa text-center mb-8">
          <span>🔗</span> Quick Links
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-cocoa mb-3">🎨 Coloring</h3>
            <ul className="space-y-1.5">
              <li><Link prefetch={false} href="/coloring-pages" className="text-xs text-cocoa/60 hover:text-rose transition-colors">All Pages</Link></li>
              <li><Link prefetch={false} href="/categories" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Categories</Link></li>
              <li><Link prefetch={false} href="/word-search" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Word Search</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cocoa mb-3">📝 Resources</h3>
            <ul className="space-y-1.5">
              <li><Link prefetch={false} href="/blog" className="text-xs text-cocoa/60 hover:text-rose transition-colors">All Guides &amp; Blog</Link></li>
              <li><Link prefetch={false} href="/faq/faq-what-paper-is-best-for-coloring-pages" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Paper &amp; Printing FAQ</Link></li>
              <li><a href="https://www.pinterest.com/fy7766/" target="_blank" rel="noopener noreferrer" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Pinterest Boards ↗</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cocoa mb-3">🐾 Top Categories</h3>
            <ul className="space-y-1.5">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link prefetch={false} href={`/category/${cat.slug}`} className="text-xs text-cocoa/60 hover:text-rose transition-colors">
                    {cat.emoji} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cocoa mb-3">📄 Info</h3>
            <ul className="space-y-1.5">
              <li><Link prefetch={false} href="/about" className="text-xs text-cocoa/60 hover:text-rose transition-colors">About</Link></li>
              <li><Link prefetch={false} href="/privacy-policy" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Privacy</Link></li>
              <li><Link prefetch={false} href="/cookie-policy" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Cookie Policy</Link></li>
              <li><Link prefetch={false} href="/terms" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Terms of Use</Link></li>
              <li><Link prefetch={false} href="/editorial-policy" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Editorial Policy</Link></li>
              <li><Link prefetch={false} href="/affiliate-disclosure" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Affiliate Disclosure</Link></li>
              <li><Link prefetch={false} href="/educational-purpose" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Educational Purpose</Link></li>
              <li><Link prefetch={false} href="/how-we-create-content" className="text-xs text-cocoa/60 hover:text-rose transition-colors">How We Create Content</Link></li>
              <li><Link prefetch={false} href="/contact" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Contact</Link></li>
              <li><a href="https://www.pinterest.com/fy7766/" target="_blank" rel="noopener noreferrer" className="text-xs text-cocoa/60 hover:text-rose transition-colors">Pinterest ↗</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* ===== Newsletter ===== */}
    <Newsletter />

  </>);
}

import { getColoringAsset, getAssetFormatLabel } from "@/lib/coloringAssets";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import DownloadButton from "@/components/DownloadButton";
import PrintColoringButton from "@/components/PrintColoringButton";
import PinterestSaveButton from "@/components/PinterestSaveButton";
import AdBanner from "@/components/AdBanner";
import AmazonBookPromo from "@/components/AmazonBookPromo";
import RelatedArticles from "@/components/RelatedArticles";
import {
  allColoringPages,
  indexableColoringPages,
  isIndexableColoringPage,
} from "@/lib/coloringCatalog";
import { generateFAQSchema, generateImageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { categories } from "@/data/categories";
import { getCategoryPages, getColoringCategorySlugs } from "@/lib/categoryTaxonomy";
import { getColoringPaletteGuide } from "@/lib/coloringPalette";

interface Props {
  params: Promise<{ slug: string }>;
}
export const dynamicParams = false;

export function generateStaticParams() {
  return allColoringPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = allColoringPages.find((p) => p.slug === slug);
  if (!page) return {};
  const asset = getColoringAsset(page.imageUrl);
  const metadata = generatePageMetadata({
    title: `${page.title}${asset?.available ? " | " + getAssetFormatLabel(asset) + " Download" : " | Artwork Unavailable"}`,
    description: page.description,
    path: `/coloring/${slug}`,
    imageUrl: page.imageUrl,
  });
  if (isIndexableColoringPage(slug)) return metadata;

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
  Easy: "bg-mint/60 text-cocoa",
  Medium: "bg-butter text-cocoa",
  Hard: "bg-lavender/60 text-cocoa",
};

const commonFAQs = [
  {
    question: "How do I download and print this coloring page?",
    answer: "Use the download button, which identifies the actual file format. Open the file and print on standard 8.5x11 letter paper or A4 size. For best results, use cardstock or thicker paper, especially if using markers or watercolors.",
  },
  {
    question: "Are these coloring pages really free?",
    answer: "Yes! All coloring pages on Tiny Animal Worlds are 100% free to download and print for personal use. You can print as many copies as you like for yourself, your family, or your classroom.",
  },
  {
    question: "What materials work best for coloring these pages?",
    answer: "These coloring pages work great with colored pencils, crayons, gel pens, fine-tip markers, and even watercolor paints. We recommend printing on slightly thicker paper if you plan to use markers or paints to prevent bleed-through.",
  },
  {
    question: "Can I share my colored pages online?",
    answer: "Absolutely! We love seeing your creativity. Share your finished coloring pages on social media and tag us. Please link back to tinyanimalworlds.com when sharing so others can download the original pages too.",
  },
  {
    question: "Are these coloring pages suitable for both kids and adults?",
    answer: "Yes! We design pages with varying difficulty levels. Easy pages with bold outlines are perfect for young children, while Medium and Hard pages with intricate details are ideal for older kids and adults who enjoy detailed coloring.",
  },
];

export default async function ColoringDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = allColoringPages.find((p) => p.slug === slug);
  if (!page) notFound();
  const asset = getColoringAsset(page.imageUrl);
  const available = asset?.available === true;
  const format = getAssetFormatLabel(asset);
  const isIndexable = isIndexableColoringPage(slug);

  if (!available) {
    const alternatives = allColoringPages
      .filter(item => getColoringAsset(item.imageUrl)?.available)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6);
    return (
      <article className="page-container py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-cocoa mb-4">{page.title} — Artwork Unavailable</h1>
        <p role="status" className="text-lg text-cocoa/70 mb-6">This entry currently has a placeholder title card. A printable illustration and download are not available while it awaits review.</p>
        <Image src={page.imageUrl} alt={page.altText} width={asset?.width || 400} height={asset?.height || 500} className="max-w-full h-auto mb-8" />
        <h2 className="text-xl font-semibold mb-4">Available coloring illustrations</h2>
        <ul className="space-y-2">{alternatives.map(item => <li key={item.slug}><Link prefetch={false} href={`/coloring/${item.slug}`} className="text-rose hover:underline">{item.title}</Link></li>)}</ul>
        <p className="mt-8"><Link prefetch={false} href="/coloring-pages" className="text-rose hover:underline">Browse the coloring catalog</Link></p>
      </article>
    );
  }

  const categorySlug = getColoringCategorySlugs(page)[0];
  const category = categories.find((c) => c.slug === categorySlug);
  const palette = getColoringPaletteGuide(page);
  const baseUrl = "https://tinyanimalworlds.com";

  // Detect animal from slug
  const animals = ["fox", "bunny", "rabbit", "deer", "hedgehog", "mouse", "cat", "bear", "frog", "hamster", "squirrel", "raccoon", "otter", "ferret", "mole", "chinchilla", "duck", "penguin", "owl", "panda", "dragon", "unicorn"];
  const pageAnimal = animals.find((a) => page.slug.includes(a));

  // Same animal pages
  const sameAnimalPages = pageAnimal
    ? indexableColoringPages
        .filter((p) => p.slug.includes(pageAnimal) && p.slug !== page.slug)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5)
    : [];

  // Same category pages
  const categoryPages = getCategoryPages(categorySlug ?? "");
  const categoryResourceSlugs = new Set(categoryPages.map(p => p.slug));
  const relatedPages = categoryPages
    .filter((p) => p.slug !== page.slug && isIndexableColoringPage(p.slug))
    .slice(0, 5);

  // Related theme pages (based on keyword overlap in title)
  const titleWords = page.title.toLowerCase().replace(/coloring page/gi, "").split(/\s+/).filter(w => w.length > 3);
  const themePages = indexableColoringPages
    .filter((p) => {
      if (p.id === page.id || categoryResourceSlugs.has(p.slug)) return false;
      if (sameAnimalPages.find(s => s.id === p.id)) return false;
      return titleWords.some(w => p.title.toLowerCase().includes(w));
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  // Popular from other categories
  const popularPages = indexableColoringPages
    .filter((p) => p.slug !== page.slug && !categoryResourceSlugs.has(p.slug))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);
  const pageFAQs = available ? commonFAQs : [{
    question: "Is printable artwork available for this entry?",
    answer: "This entry currently has a placeholder preview. Printable artwork and downloads are unavailable while it awaits review. Browse the related pages for available illustrations.",
  }];
  const faqSchema = generateFAQSchema(pageFAQs);
  const breadcrumbItems = [
    { name: "Home", url: baseUrl },
    { name: "Coloring Pages", url: `${baseUrl}/coloring-pages` },
  ];
  if (category) {
    breadcrumbItems.push({ name: category.name, url: `${baseUrl}/category/${category.slug}` });
  }
  breadcrumbItems.push({ name: page.title, url: `${baseUrl}/coloring/${page.slug}` });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const imageSchema = generateImageSchema(
    `${baseUrl}${page.imageUrl}`,
    page.title,
    page.description,
    asset?.width,
    asset?.height
  );

  return (
    <>
      {/* Structured Data */}
      <script key="breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script key="faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script key="image"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageSchema) }}
      />

      <article key={page.slug} className="page-container py-12 sm:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
          <span className="mx-2 text-cocoa/30">/</span>
          <Link prefetch={false} href="/coloring-pages" className="text-rose hover:underline">Coloring Pages</Link>
          {category && (
            <>
              <span className="mx-2 text-cocoa/30">/</span>
              <Link prefetch={false} href={`/category/${category.slug}`} className="text-rose hover:underline">
                {category.name}
              </Link>
            </>
          )}
          <span className="mx-2 text-cocoa/30">/</span>
          <span className="text-cocoa/60">{page.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-3">
            {/* Image Preview */}
            <div className="relative group aspect-[2/3] bg-cream rounded-cozy border-2 border-blush/20 overflow-hidden mb-6">
              <Image
                src={page.imageUrl}
                alt={page.altText}
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              {/* Pinterest Save overlay on hover */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                <PinterestSaveButton
                  imageUrl={page.imageUrl}
                  description={`Free printable ${page.title} coloring page from Tiny Animal Worlds. Download this cute coloring page image! ${page.description}`}
                />
              </div>
            </div>

            {/* Meta badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className={`text-sm font-medium px-3 py-1 rounded-pill ${difficultyColors[page.difficulty]}`}>
                {page.difficulty}
              </span>
              <span className="text-sm font-medium px-3 py-1 rounded-pill bg-mint/30 text-cocoa/70 border border-mint/20">
                US Letter &amp; A4 Ready
              </span>
              {category && (
                <Link prefetch={false} href={`/category/${category.slug}`}
                  className="text-sm font-medium px-3 py-1 rounded-pill bg-cream border border-blush/30 text-cocoa/70 hover:text-rose hover:border-rose transition-colors"
                >
                  {category.emoji} {category.name}
                </Link>
              )}
              <span className="text-xs text-cocoa/40">📅 {new Date(page.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-4 leading-tight">
              {page.title} <span className="text-rose font-normal text-lg">— Free Printable Coloring Page</span>
            </h1>

            {/* Intro description */}
            <p className="text-lg text-cocoa/70 leading-relaxed mb-6">
              {page.description}
            </p>


            {/* Suggested Use */}
            <div className="mb-6 p-5 bg-lavender/20 rounded-xl border border-lavender/30">
              <h2 className="text-lg font-bold text-cocoa mb-2 flex items-center gap-2">
                <span>🎨</span> Coloring &amp; Supply Tips
              </h2>
              <p className="text-cocoa/70 text-sm leading-relaxed">
                {page.difficulty === "Easy"
                  ? "This Easy-level illustration features open shapes and clear outlines, making it comfortable for crayons, washable markers, or quick relaxing sessions on standard 20–32 lb printer paper."
                  : page.difficulty === "Hard"
                  ? "This detailed Hard-level scene shines with sharp colored pencils, fine-liner gel pens, or alcohol markers on 80 lb+ cardstock for smooth blending and subtle shading."
                  : "This Medium-detail illustration balances bold focal shapes with charming background elements—great for colored pencils, fine-tip markers, or crayons on standard matte paper or light cardstock."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              {available ? (
                <>
                  <div className="min-w-[180px] flex-1 sm:flex-none">
                    <DownloadButton imageUrl={page.imageUrl} title={page.title} format={format} />
                  </div>
                  <PrintColoringButton imageUrl={page.imageUrl} title={page.title} />
                </>
              ) : (
                <p role="status" className="rounded-xl bg-cream p-4 text-cocoa">Printable artwork is currently unavailable. This preview is a placeholder title card.</p>
              )}
              <div className="mt-4">
                <PinterestSaveButton
                  imageUrl={page.imageUrl}
                  description={`Free printable ${page.title} coloring page. ${page.description}. Print or download free at Tiny Animal Worlds!`}
                />
              </div>
            </div>

            {/* Scene-Specific Color Palette & Shading Guide */}
            <section className="mb-8 p-6 bg-white rounded-cozy border border-blush/20 shadow-card">
              <h2 className="text-xl font-bold text-cocoa mb-1 flex items-center gap-2">
                <span>🎨</span> Suggested Color Palette: {palette.themeName}
              </h2>
              <p className="text-sm text-cocoa/60 mb-4">{palette.mood}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {palette.swatches.map((swatch) => (
                  <div key={swatch.name} className="flex items-start gap-3 p-3 rounded-xl bg-cream/40 border border-blush/15">
                    <span
                      className="w-8 h-8 rounded-full flex-shrink-0 border border-cocoa/10 shadow-sm mt-0.5"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-cocoa">
                        {swatch.name} <span className="text-xs font-normal text-cocoa/45">{swatch.hex}</span>
                      </p>
                      <p className="text-xs text-cocoa/65 leading-relaxed">{swatch.use}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-cocoa/70 bg-cream/50 rounded-xl p-3.5 leading-relaxed">
                <strong>Shading Tip:</strong> {palette.shadingTip}
              </p>
            </section>

            {/* Long Description — SEO Content */}
            <div className="prose prose-cocoa max-w-none mb-10">
              <h2 className="text-2xl font-bold text-cocoa mb-4">
                About This Illustration
              </h2>
              <p className="text-cocoa/75 leading-relaxed whitespace-pre-line">
                {page.longDescription}
              </p>

              <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">
                Why You&apos;ll Love This Coloring Page
              </h3>
              <ul className="space-y-2 text-cocoa/75">
                <li>🖍️ <strong>High-quality design</strong> — crisp lines and thoughtful details for an enjoyable coloring experience</li>
                <li>📄 <strong>{available ? `${format} image` : "Artwork pending review"}</strong>{available ? ` — ${asset?.width} × ${asset?.height} pixels; download for printing` : " — download unavailable"}</li>
                <li>👶👵 <strong>For all ages</strong> — suitable for kids, teens, and adults who love coloring</li>
                <li>🎨 <strong>Works with any medium</strong> — colored pencils, markers, crayons, gel pens, or watercolors</li>
                <li>💯 <strong>100% free</strong> — no sign-up required, no subscription needed</li>
              </ul>

              <h3 className="text-xl font-semibold text-cocoa mt-8 mb-3">
                Tips for Printing
              </h3>
              <p className="text-cocoa/75 leading-relaxed">
                For the best coloring experience, print this page on letter-size (8.5x11 inches) or A4 paper.
                Use cardstock or thicker paper (at least 80lb/120gsm) if you plan to use markers or watercolors
                to prevent bleed-through. Set your printer to &ldquo;Best&rdquo; or &ldquo;High Quality&rdquo;
                mode for the sharpest lines. You can also scale the print to fit different paper sizes in your
                printer settings.
              </p>
            </div>


            {/* Amazon Book Promo */}
            <AmazonBookPromo className="mb-10" categoryId={page.category} slug={page.slug} />

            {/* Ad Banner in content */}
            {isIndexable && available && <AdBanner slot="2222222222" className="mb-10" />}

            {/* FAQ Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-cocoa mb-6">
                Frequently Asked Questions 🩷
              </h2>
              <div className="space-y-4">
                {pageFAQs.map((faq, i) => (
                  <details
                    key={i}
                    className="group bg-white rounded-cozy border border-blush/20 shadow-card overflow-hidden"
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-cream/50 transition-colors font-semibold text-cocoa">
                      {faq.question}
                      <span className="text-rose group-open:rotate-180 transition-transform text-lg ml-3 flex-shrink-0">
                        ▼
                      </span>
                    </summary>
                    <div className="px-5 pb-5 text-cocoa/70 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {page.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm text-cocoa/50 bg-cream px-3 py-1.5 rounded-full border border-blush/20"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-2 space-y-6">
            <div className="lg:sticky lg:top-24">

              {/* Same Animal Pages */}
              {sameAnimalPages.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>🐾</span> More {pageAnimal ? pageAnimal.charAt(0).toUpperCase() + pageAnimal.slice(1) : "Animal"} Pages
                  </h3>
                  <div className="space-y-3">
                    {sameAnimalPages.map((ap) => (
                      <Link prefetch={false} key={ap.slug}
                        href={`/coloring/${ap.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-xl flex-shrink-0 border border-blush/10">
                          {category?.emoji || "🎨"}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">
                            {ap.title}
                          </p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[ap.difficulty]}`}>
                            {ap.difficulty}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Pages */}
              {relatedPages.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>🩷</span> More {category?.name} Pages
                  </h3>
                  <div className="space-y-3">
                    {relatedPages.map((rp) => (
                      <Link prefetch={false} key={rp.slug}
                        href={`/coloring/${rp.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-xl flex-shrink-0 border border-blush/10">
                          {category?.emoji || "🎨"}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">
                            {rp.title}
                          </p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[rp.difficulty]}`}>
                            {rp.difficulty}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Theme Pages */}
              {themePages.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>🎯</span> Related Theme Pages
                  </h3>
                  <div className="space-y-3">
                    {themePages.map((tp) => {
                      const tpCat = categories.find((c) => c.slug === getColoringCategorySlugs(tp)[0]);
                      return (
                        <Link prefetch={false} key={tp.id} href={`/coloring/${tp.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group">
                          <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-xl flex-shrink-0 border border-blush/10">
                            {tpCat?.emoji || "🎨"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">{tp.title}</p>
                            <span className="text-xs text-cocoa/40">{tpCat?.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Popular Categories */}
              <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card mb-6">
                <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                  <span>🎨</span> Popular Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <Link prefetch={false} key={cat.id}
                      href={`/category/${cat.slug}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-cream transition-colors group"
                    >
                      <span className="text-xl">{cat.emoji}</span>
                      <span className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors">
                        {cat.name}
                      </span>
                      <span className="ml-auto text-xs text-cocoa/40">{cat.count} {cat.slug === "word-search" ? "puzzles" : "pages"}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Popular from other categories */}
              {popularPages.length > 0 && (
                <div className="bg-white rounded-cozy border border-blush/20 p-6 shadow-card">
                  <h3 className="font-semibold text-cocoa mb-4 flex items-center gap-2">
                    <span>✨</span> You Might Also Like
                  </h3>
                  <div className="space-y-3">
                    {popularPages.map((pp) => {
                      const ppCat = categories.find((c) => c.slug === getColoringCategorySlugs(pp)[0]);
                      return (
                        <Link prefetch={false} key={pp.id}
                          href={`/coloring/${pp.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-xl flex-shrink-0 border border-blush/10">
                            {ppCat?.emoji || "🎨"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-cocoa group-hover:text-rose transition-colors truncate">
                              {pp.title}
                            </p>
                            <span className="text-xs text-cocoa/40">{ppCat?.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* Related Articles */}
              <RelatedArticles
                categoryId={page.category}
                categoryName={category?.name}
                currentSlug={page.slug}
                type="article"
                count={5}
              />
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}

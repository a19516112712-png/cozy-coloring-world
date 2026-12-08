import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import AdBanner from "@/components/AdBanner";
import DownloadButton from "@/components/DownloadButton";
import PrintColoringButton from "@/components/PrintColoringButton";
import AmazonBookPromo from "@/components/AmazonBookPromo";
import RelatedArticles from "@/components/RelatedArticles";

const slug = "floral-mandala-ink-tracing-mindful-coloring";
const path = `/blog/${slug}`;
const title = "Mindful Floral & Botanical Ink Tracing: Color Harmony, Line Weight & Calm Routines";
const description = "Build a restorative evening coloring routine with floral ink tracing and balanced botanical palettes—including split-complementary color formulas, gel pen highlights, and free floral printables.";
const coverImage = "/images/kdp-samples/b0h6v4zhvs-floral-mandala-trace.webp";
const secondSampleImage = "/images/kdp-samples/b0h6v4zhvs-lotus-mandala-trace.webp";

export const metadata: Metadata = generatePageMetadata({
  title,
  description,
  path,
  imageUrl: coverImage,
  imageWidth: 1200,
  imageHeight: 1552,
});

export default function FloralMindfulColoringGuide() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `https://tinyanimalworlds.com${path}`,
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: `https://tinyanimalworlds.com${coverImage}`,
    author: { "@type": "Organization", name: "Tiny Animal Worlds Editorial Team", url: "https://tinyanimalworlds.com/about" },
    publisher: {
      "@type": "Organization",
      name: "Tiny Animal Worlds",
      url: "https://tinyanimalworlds.com",
      logo: { "@type": "ImageObject", url: "https://tinyanimalworlds.com/apple-touch-icon.webp" },
    },
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://tinyanimalworlds.com" },
    { name: "Blog", url: "https://tinyanimalworlds.com/blog" },
    { name: "Floral Ink Tracing & Mindful Coloring", url: `https://tinyanimalworlds.com${path}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <article className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-6 text-sm" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <Link prefetch={false} href="/blog" className="text-rose hover:underline">Blog</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <span className="text-cocoa/60">Coloring Techniques</span>
          </nav>

          <span className="inline-block text-xs font-semibold text-rose bg-rose/10 px-3 py-1 rounded-full mb-4">
            Coloring Techniques &amp; Tutorials
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa leading-tight mb-3">{title}</h1>
          <p className="text-sm text-cocoa/50 mb-8">By Tiny Animal Worlds Editorial Team · Published December 8, 2026 · 6 min read</p>

          <div className="prose prose-cocoa max-w-none">
            <p className="text-lg text-cocoa/75 leading-relaxed mb-6">
              Floral patterns, repeating petals, and symmetrical botanical borders have a quiet rhythm that naturally slows a busy mind. Whether you trace delicate blooms with a fine brown or black ink pen or fill them with muted pastel pencils, keeping your color palette intentionally limited removes decision fatigue and makes the finished page look cohesive and frame-worthy.
            </p>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">1. Three Foolproof Floral Color Palettes</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Most beginners reach for too many unrelated hues, which makes busy flower clusters compete for attention. Instead, choose <strong>one dominant bloom color, one supporting neutral, and one contrasting foliage group</strong>:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 not-prose">
              <div className="p-4 rounded-xl bg-white border border-blush/20 shadow-card">
                <h3 className="font-semibold text-cocoa text-sm mb-2">Cottage Rose Garden</h3>
                <div className="flex gap-1.5 mb-2">
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#E48F9E" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#F6DFB7" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#7FA67D" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#6B5248" }} />
                </div>
                <p className="text-xs text-cocoa/65">Soft peony pink, warm butter cream, muted sage leaf, and sepia outlines.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-blush/20 shadow-card">
                <h3 className="font-semibold text-cocoa text-sm mb-2">Lavender &amp; Honey</h3>
                <div className="flex gap-1.5 mb-2">
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#9E8AC2" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#F2C46D" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#6F9B8C" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#544864" }} />
                </div>
                <p className="text-xs text-cocoa/65">Split-complementary purple blossoms paired with warm honey centers and eucalyptus greens.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-blush/20 shadow-card">
                <h3 className="font-semibold text-cocoa text-sm mb-2">Pressed Herbarium</h3>
                <div className="flex gap-1.5 mb-2">
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#D17A5A" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#E8C58B" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#788C64" }} />
                  <span className="w-6 h-6 rounded-full" style={{ backgroundColor: "#8A7766" }} />
                </div>
                <p className="text-xs text-cocoa/65">Vintage terracotta, ochre, olive green, and warm kraft neutral for calm autumn florals.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">2. Adding Delicate Ink-Tracing Details to Petals</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Before or after coloring your blooms, pick up a <strong>0.1 mm dark brown or burgundy fineliner</strong> instead of stark black. Trace tiny radiating stamen lines from the center of each flower outward—stopping halfway up the petal. Colored ink softens the contrast and gives printed pages a hand-illustrated botanical journal look.
            </p>
            <ul className="space-y-2 text-cocoa/75 mb-6">
              <li><strong>Start from the center and move outward:</strong> Working outward like a mandala prevents your palm from dragging across freshly laid pigment or wet gel ink.</li>
              <li><strong>Leave a 10% white breathing space:</strong> Leaving small petal tips or ribbon highlights lightly colored creates brightness without needing neon shades.</li>
              <li><strong>Set a 20-minute unwind timer:</strong> You never have to finish a detailed floral sheet in one sitting. Completing a single bouquet cluster in twenty quiet minutes keeps coloring restorative rather than a chore.</li>
            </ul>

            <AdBanner slot="blog-mid-1" className="my-8" />

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">3. Free Printable Floral &amp; Mandala Tracing Sample Sheets</h2>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              Try one of the three palettes or a 0.1 mm sepia fineliner on these two real sample sheets from our <em>Ink Tracing Coloring Book for Adults: Florals, Mandalas &amp; Relaxing Patterns</em> edition—ready for 1-click full-page printing on smooth 32 lb paper.
            </p>
          </div>

          <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={coverImage}
                  alt="Intricate Diamond Floral Mandala free printable light-gray ink tracing sample page"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 1: Diamond Floral Mandala</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Symmetrical botanical flourishes radiating from a central lotus—work outward from the center with a 0.1 mm–0.3 mm archival pen to melt away tension.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={coverImage} title="Diamond Floral Mandala Ink Tracing Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={coverImage} title="Diamond Floral Mandala Ink Tracing Sample" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={secondSampleImage}
                  alt="Blooming Lotus Mandala free printable light-gray ink tracing sample page"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 2: Blooming Lotus Mandala</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Layered repeating petals with balanced light-gray lines—try tracing in dark sepia ink before shading gently with Cottage Rose or Lavender &amp; Honey colored pencils.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={secondSampleImage} title="Blooming Lotus Mandala Ink Tracing Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={secondSampleImage} title="Blooming Lotus Mandala Ink Tracing Sample" />
              </div>
            </div>
          </div>

          <p className="mb-8 text-xs text-cocoa/55 text-center">
            Also explore{" "}
            <Link prefetch={false} href="/coloring/tiny-deer-building-a-flower-ob" className="text-rose hover:underline">
              Tiny Deer Building a Flower Observatory
            </Link>{" "}
            and{" "}
            <Link prefetch={false} href="/blog/florist-flower-market-coloring-pages" className="text-rose hover:underline">
              Florist &amp; Flower Market Coloring Guide
            </Link>.
          </p>

          <AmazonBookPromo className="mb-10" bookKey="ink-tracing-florals" />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">More Coloring Technique Guides</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="Keep Reading" />
          </section>
        </div>
      </article>
    </>
  );
}

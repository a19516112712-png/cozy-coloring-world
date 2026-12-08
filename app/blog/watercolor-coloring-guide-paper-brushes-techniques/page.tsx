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

const slug = "watercolor-coloring-guide-paper-brushes-techniques";
const path = `/blog/${slug}`;
const title = "Watercolor Coloring Pages Guide: Printable Paper, Wet-on-Wet Washes & Anti-Warp Tips";
const description = "Turn free printable coloring pages into luminous watercolor art—learn laser vs inkjet rules, how to print on heavy cardstock without jamming, and easy wet-on-wet sky and water washes.";
const coverImage = "/images/coloring/12_Cute_otter_assembling_a_rivers.webp";

export const metadata: Metadata = generatePageMetadata({
  title,
  description,
  path,
  imageUrl: coverImage,
  imageWidth: 1200,
  imageHeight: 1552,
});

export default function WatercolorColoringGuide() {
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
    { name: "Watercolor Coloring Guide", url: `https://tinyanimalworlds.com${path}` },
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
          <p className="text-sm text-cocoa/50 mb-8">By Tiny Animal Worlds Editorial Team · Published December 8, 2026 · 7 min read</p>

          <div className="prose prose-cocoa max-w-none">
            <p className="text-lg text-cocoa/75 leading-relaxed mb-6">
              Coloring printable pages with watercolors or watercolor pencils gives riverbanks, ocean waves, and woodland skies a dreamy, translucent glow that dry media rarely matches. The two hurdles most home crafters hit are smeared black outlines and buckled paper—both of which are easy to solve once you match your printer ink and paper weight correctly.
            </p>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">1. Laser vs. Inkjet Printing for Watercolor</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Not all black printer ink is waterproof. Before painting an entire sheet, check which printer you have:
            </p>
            <ul className="space-y-2 text-cocoa/75 mb-6">
              <li><strong>Laser printers (Best choice):</strong> Laser toner is heat-bonded polymer and completely waterproof. You can paint wet-on-wet washes right across laser-printed outlines with zero bleeding.</li>
              <li><strong>Pigment-ink inkjets:</strong> Many office inkjets use pigment black ink that resists light water washes once cured overnight. Always run a quick wet-brush test on a corner line first.</li>
              <li><strong>Dye-ink inkjets:</strong> Standard dye ink dissolves on contact with water. If you only have a dye inkjet, either print at a local copy shop (laser) on 110 lb cardstock, or switch to dry-applied watercolor pencils activated sparingly with a barely damp water brush inside the lines.</li>
            </ul>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">2. Printing on Heavy Paper Without Jamming</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Traditional 140 lb (300 gsm) cotton watercolor paper is too thick for most bottom-loading home printer trays, though rear straight-path feed printers can sometimes handle 90 lb (190 gsm) hot-press watercolor sheets trimmed to 8.5 × 11 inches. For everyday home printers, <strong>110 lb (200 gsm) white matte cardstock</strong> or <strong>98 lb (160 gsm) mixed-media paper</strong> feeds smoothly and handles light-to-medium washes gracefully.
            </p>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              To prevent curling while painting, tape all four edges of your printed sheet flat to a stiff backing board or desk surface using low-tack painter&apos;s tape or washi tape. Leave the tape in place until the sheet is completely dry to the touch, then peel slowly at a 45-degree angle.
            </p>

            <AdBanner slot="blog-mid-1" className="my-8" />

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">3. Two Beginner-Friendly Watercolor Techniques</h2>
            <ol className="space-y-3 text-cocoa/75 mb-6">
              <li><strong>Soft Wet-on-Wet Water &amp; Sky Washes:</strong> Brush clean water lightly across the sky or river area (glossy, not puddled). Touch a loaded round brush (#4 or #6) with diluted cerulean or teal along one edge and let capillary action pull a soft gradient across the damp zone.</li>
              <li><strong>Crisp Wet-on-Dry Foreground Details:</strong> Let background washes dry completely so colors do not bleed into neighboring objects. Then paint boats, lanterns, baskets, and animal characters with less water on your brush for rich, controlled color.</li>
            </ol>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">4. Free Printable Riverside Watercolor Practice Sheet</h2>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              This riverside market scene offers generous sky and water areas for gentle washes alongside cozy foreground details for controlled brushwork.
            </p>
          </div>

          <div className="my-8 p-6 bg-white rounded-cozy border border-blush/20 shadow-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20">
                <Image
                  src={coverImage}
                  alt="Cute Otter Assembling a Riverside Market free printable watercolor coloring page"
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 100vw, 340px"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-cocoa mb-2">Riverside Otter Watercolor Sheet</h3>
                <p className="text-sm text-cocoa/70 leading-relaxed mb-4">
                  Print on 110 lb matte cardstock or mixed-media paper via laser printer, tape the edges down, and test soft teal river washes paired with warm ochre market stalls.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-[160px]">
                    <DownloadButton imageUrl={coverImage} title="Cute Otter Assembling a Riverside Market" format="WebP" />
                  </div>
                  <PrintColoringButton imageUrl={coverImage} title="Cute Otter Assembling a Riverside Market" />
                </div>
                <p className="mt-4 text-xs text-cocoa/55">
                  More water &amp; nature pages:{" "}
                  <Link prefetch={false} href="/coloring/little-otter-running-a-river-r" className="text-rose hover:underline">
                    Little Otter Running a River Rescue Station
                  </Link>{" "}
                  and{" "}
                  <Link prefetch={false} href="/coloring/frog-carpenter-building-a-tree" className="text-rose hover:underline">
                    Frog Carpenter Building a Bridge Under a Tree
                  </Link>.
                </p>
              </div>
            </div>
          </div>

          <AmazonBookPromo className="mb-10" bookKey="watercolor-ocean" />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">More Coloring Technique Guides</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="Keep Reading" />
          </section>
        </div>
      </article>
    </>
  );
}

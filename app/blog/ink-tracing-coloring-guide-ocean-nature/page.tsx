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

const slug = "ink-tracing-coloring-guide-ocean-nature";
const path = `/blog/${slug}`;
const title = "Ink Tracing & Fineliner Coloring Guide: Calming Water, Pond & Nature Scenes";
const description = "Learn how to use archival fineliners for relaxing ink tracing and line-art coloring—covering nib sizes from 0.05 mm to 0.8 mm, paper smoothness, and free water-themed practice sheets.";
const coverImage = "/images/kdp-samples/b0h9dn6xhk-sea-turtle-trace.webp";
const secondSampleImage = "/images/kdp-samples/b0h9dn6xhk-seashell-medallion-trace.webp";

export const metadata: Metadata = generatePageMetadata({
  title,
  description,
  path,
  imageUrl: coverImage,
  imageWidth: 1200,
  imageHeight: 1552,
});

export default function InkTracingNatureGuide() {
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
    { name: "Ink Tracing & Fineliner Guide", url: `https://tinyanimalworlds.com${path}` },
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
              Ink tracing—sometimes paired with reverse coloring or quiet line-enhancement—has become one of the most calming evening creative rituals for adults. Instead of deciding on twenty different colors right away, you begin with a single archival fineliner, tracing flowing water ripples, reeds, shells, and cozy silhouettes at a steady, unhurried pace.
            </p>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              Even on standard black-and-white coloring pages, adding selective fineliner tracing, stippling, and hatching transforms flat outlines into crisp pen-and-ink artwork before you ever reach for pencils or watercolor. Here is how to set up your pens, pick nib widths, and keep every stroke steady.
            </p>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">1. Fineliner Nib Sizes Explained</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Varying line weight is the secret that makes hand-inked nature scenes look dimensional. Foreground shapes—like a dock post, a lily pad rim, or an animal silhouette—look anchored with a slightly thicker nib, while distant ripples and fine fur textures recede naturally when drawn with an ultra-fine tip.
            </p>

            <div className="overflow-x-auto my-6 not-prose">
              <table className="w-full text-sm text-left border border-blush/30 rounded-xl overflow-hidden bg-white">
                <thead className="bg-cream text-cocoa font-semibold">
                  <tr>
                    <th className="p-3 border-b border-blush/20">Nib Size</th>
                    <th className="p-3 border-b border-blush/20">Stroke Character</th>
                    <th className="p-3 border-b border-blush/20">Ideal Use in Water &amp; Nature Art</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blush/15 text-cocoa/75">
                  <tr>
                    <td className="p-3 font-medium">0.05 – 0.1 mm</td>
                    <td className="p-3">Hairline, delicate</td>
                    <td className="p-3">Distant water reflections, light cross-hatching, fine stippling</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">0.2 – 0.3 mm</td>
                    <td className="p-3">Balanced everyday line</td>
                    <td className="p-3">Tracing main ripples, feathers, leaves, and detailed contours</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">0.5 mm</td>
                    <td className="p-3">Confident medium weight</td>
                    <td className="p-3">Primary foreground outlines and framing edges</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">0.8 mm / Brush</td>
                    <td className="p-3">Bold accent line</td>
                    <td className="p-3">Deep underside shadows beneath rocks, boats, and overhangs</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">2. How to Print Light Guidelines for Tracing</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              If you want to practice true ink tracing over one of our free printable scenes, adjust your home printer settings before hitting print: lower the brightness/contrast or choose <strong>Draft / Light Grayscale</strong> mode. That produces a soft gray template that lets your fresh archival black, sepia, or navy fineliner strokes stand out clearly on top.
            </p>
            <ul className="space-y-2 text-cocoa/75 mb-6">
              <li><strong>Choose waterproof pigment ink:</strong> Look for archival pigment fineliners labeled waterproof so you can add a light watercolor or colored-pencil wash afterward without smudging your hand-traced lines.</li>
              <li><strong>Use smooth 32 lb paper or hot-press cardstock:</strong> Textured cold-press paper wears down delicate 0.05 mm felt tips quickly; smooth paper lets the nib glide effortlessly.</li>
              <li><strong>Rotate the page, not your wrist:</strong> Natural wrist curves follow a gentle arc. Turning the paper as you trace waves or circular ripples keeps every line fluid and wobble-free.</li>
            </ul>

            <AdBanner slot="blog-mid-1" className="my-8" />

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">3. Three Relaxing Pen-and-Ink Textures for Water Scenes</h2>
            <ol className="space-y-3 text-cocoa/75 mb-6">
              <li><strong>Broken horizontal ripples:</strong> Use a 0.1 mm pen to add short, horizontal dash clusters near banks and floating leaves, leaving generous white space in the center to suggest sunlight bouncing off water.</li>
              <li><strong>Contour hatching on rocks and wood:</strong> Follow the curved surface of river stones or wooden docks with short parallel strokes spaced closely in shadow areas and wider apart where light hits.</li>
              <li><strong>Gentle stippling for mist and spray:</strong> Hold a 0.2 mm pen nearly vertical and tap light dots along rainy splashes or shoreline foam for an airy vintage-etching effect.</li>
            </ol>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">4. Free Printable Ocean Ink Tracing Sample Sheets</h2>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              Try real light-gray ink tracing at home with these two sample sheets straight from our <em>Ink Tracing Ocean Coloring Book for Adults</em> edition. Print at 100% scale on smooth 32 lb paper—the soft gray marine guidelines are already calibrated so your 0.1 mm–0.5 mm archival fineliner strokes stand out cleanly.
            </p>
          </div>

          <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={coverImage}
                  alt="Ocean Sea Turtle and Kelp free printable light-gray ink tracing sample page"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 1: Sea Turtle &amp; Flowing Kelp</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Intricate shell medallions, swirling water currents, and swaying kelp fronds—ready to trace with 0.1 mm and 0.3 mm waterproof fineliners.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={coverImage} title="Ocean Sea Turtle Ink Tracing Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={coverImage} title="Ocean Sea Turtle Ink Tracing Sample" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={secondSampleImage}
                  alt="Seashell and Coral Reef Medallion free printable light-gray ink tracing sample page"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 2: Seashell &amp; Coral Medallion</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Symmetrical scallop shell framed by starfish and sea plants—a deeply calming 20-minute evening tracing ritual with zero color-choice pressure.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={secondSampleImage} title="Seashell Coral Medallion Ink Tracing Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={secondSampleImage} title="Seashell Coral Medallion Ink Tracing Sample" />
              </div>
            </div>
          </div>

          <p className="mb-8 text-xs text-cocoa/55 text-center">
            More calming water scenes:{" "}
            <Link prefetch={false} href="/coloring/baby-otter-maintaining-a-float" className="text-rose hover:underline">
              Baby Otter Maintaining a Floating Dock
            </Link>{" "}
            and{" "}
            <Link prefetch={false} href="/coloring/duck-feeding-fish" className="text-rose hover:underline">
              Duck Feeding Fish
            </Link>.
          </p>

          <AmazonBookPromo className="mb-10" bookKey="ink-tracing-ocean" />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">More Coloring Technique Guides</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="Keep Reading" />
          </section>
        </div>
      </article>
    </>
  );
}

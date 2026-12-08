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

const slug = "alcohol-marker-botanical-coloring-guide";
const path = `/blog/${slug}`;
const title = "Alcohol Marker Coloring Guide for Botanicals & Gardens: Blending, Paper & Bleed Control";
const description = "A practical studio guide to coloring botanical and garden pages with alcohol markers—covering paper weight tests, streak-free blending, nib control, and free printable practice sheets.";
const coverImage = "/images/kdp-samples/b0hb4xtqw1-botanical-bouquet.webp";
const secondSampleImage = "/images/kdp-samples/b0hb4xtqw1-lotus-bloom.webp";

export const metadata: Metadata = generatePageMetadata({
  title,
  description,
  path,
  imageUrl: coverImage,
  imageWidth: 1200,
  imageHeight: 1552,
});

export default function AlcoholMarkerBotanicalGuide() {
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
    { name: "Alcohol Marker Botanical Guide", url: `https://tinyanimalworlds.com${path}` },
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
              Alcohol markers have transformed adult and family coloring because their dye-based ink dries smoothly without the streaky overlap lines typical of water-based felt pens. Botanical scenes—layered leaves, flower petals, terracotta pots, and sunlit garden paths—are among the most rewarding subjects for alcohol markers because subtle three-tone gradients immediately bring organic shapes to life.
            </p>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              However, printing a coloring page at home for alcohol markers requires slightly different preparation than printing for crayons or colored pencils. Ink solvent reacts with both your printer ink and paper fibers. Below is our step-by-step studio workflow for choosing paper, keeping black outlines crisp, and blending smooth botanical transitions.
            </p>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">1. Choosing Printer Paper for Alcohol Markers</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Paper thickness alone is not the only factor—surface sizing (how tightly the fibers are pressed and coated) determines how far ink spreads before drying. Thin copy paper drinks ink rapidly, causing colors to feather past outlines and drain marker tips faster. Smooth heavy cardstock or dedicated marker paper holds pigment on the surface long enough to blend cleanly.
            </p>

            <div className="overflow-x-auto my-6 not-prose">
              <table className="w-full text-sm text-left border border-blush/30 rounded-xl overflow-hidden bg-white">
                <thead className="bg-cream text-cocoa font-semibold">
                  <tr>
                    <th className="p-3 border-b border-blush/20">Paper Type</th>
                    <th className="p-3 border-b border-blush/20">Weight</th>
                    <th className="p-3 border-b border-blush/20">Blending Quality</th>
                    <th className="p-3 border-b border-blush/20">Best Use</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blush/15 text-cocoa/75">
                  <tr>
                    <td className="p-3 font-medium">Standard Copy Paper</td>
                    <td className="p-3">20 lb / 75 gsm</td>
                    <td className="p-3">Low (heavy feathering)</td>
                    <td className="p-3">Color swatch testing only; always place blotter underneath</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Smooth Presentation Paper</td>
                    <td className="p-3">32 lb / 120 gsm</td>
                    <td className="p-3">Good for 2-tone blends</td>
                    <td className="p-3">Everyday botanical practice with quick drying</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Smooth White Cardstock</td>
                    <td className="p-3">80–110 lb / 199–220 gsm</td>
                    <td className="p-3">Very High (3-tone gradients)</td>
                    <td className="p-3">Framable garden &amp; floral illustrations</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Bristol Smooth / Marker Pad</td>
                    <td className="p-3">70–100 lb (trimmed to Letter)</td>
                    <td className="p-3">Studio-grade saturation</td>
                    <td className="p-3">Detailed shading with minimal ink waste</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">2. Preventing Inkjet Smearing &amp; Bleed-Through</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Before touching a marker to a freshly printed page, check what type of printer you used. Laser printer toner is fused onto the paper with heat and rarely smears under alcohol markers, though pressing a chisel nib repeatedly over thick toner can pick up a faint gray tint. Dye-based inkjet printers are usually safe with alcohol ink—unlike water-based markers—provided you let the sheet dry for at least 15 minutes first.
            </p>
            <ul className="space-y-2 text-cocoa/75 mb-6">
              <li><strong>Always slide a blotter sheet underneath:</strong> Even 110 lb cardstock will allow saturated alcohol ink to seep through to the back. A scrap sheet of cardstock or a thin plastic cutting mat protects your table and prevents ink from transferring back onto your page.</li>
              <li><strong>Work slightly inside the line:</strong> Stop your brush nib roughly half a millimeter inside narrow leaf outlines. Alcohol ink naturally expands slightly as it settles, filling right up to the black border without spilling over.</li>
              <li><strong>Test one corner first:</strong> Swipe your lightest yellow or pale green marker across a tiny corner outline to confirm your printer ink will not lift.</li>
            </ul>

            <AdBanner slot="blog-mid-1" className="my-8" />

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">3. The Three-Tone Botanical Blending Formula</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              The fastest way to give petals and foliage depth is to group three markers from the same color family—one highlight tone, one midtone, and one shadow tone—before starting a section. Keep your ink wet while blending so edges melt seamlessly together.
            </p>
            <ol className="space-y-3 text-cocoa/75 mb-6">
              <li><strong>Lay down the lightest base:</strong> Fill the entire leaf or petal using gentle circular strokes with your lightest shade. Wetting the paper fibers first helps darker shades diffuse evenly.</li>
              <li><strong>Flick in the midtone from the base:</strong> Starting at the stem or inner petal crease, pull quick, tapering brush flicks halfway toward the tip.</li>
              <li><strong>Deepen the core shadow:</strong> Touch the darkest marker only where one leaf tucks beneath another or inside the center of a blossom.</li>
              <li><strong>Re-blend while damp:</strong> Return with the midtone over the shadow edge, then pass the lightest marker over the transition zone to soften any visible step.</li>
            </ol>

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">4. Free Printable Botanical Sample Sheets</h2>
            <p className="text-cocoa/75 leading-relaxed mb-6">
              Practice three-tone petal and leaf blending on these two real sample sheets from our <em>Alcohol Marker Coloring Book for Adults: Bold Botanical Florals</em> edition. Use the <strong>Print Full Page</strong> button below to send a crisp portrait sheet straight to your printer on 80 lb+ smooth cardstock, or save the full-resolution image for later.
            </p>
          </div>

          <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={coverImage}
                  alt="Bold Botanical Rose and Lily Bouquet free printable sample coloring page for alcohol markers"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 1: Botanical Rose &amp; Lily Bouquet</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Layered rose petals, wide monstera leaves, and fern fronds designed for testing three-tone sage, blush, and sunlit yellow blends.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={coverImage} title="Botanical Rose and Lily Bouquet Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={coverImage} title="Botanical Rose and Lily Bouquet Sample" />
              </div>
            </div>

            <div className="p-5 bg-white rounded-cozy border border-blush/20 shadow-card flex flex-col">
              <div className="relative aspect-[4/5] bg-cream rounded-xl overflow-hidden border border-blush/20 mb-4">
                <Image
                  src={secondSampleImage}
                  alt="Bold Lotus Bloom and Lily Pads free printable sample coloring page for alcohol markers"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <h3 className="text-lg font-bold text-cocoa mb-1.5">Sample 2: Bold Lotus &amp; Lily Pads</h3>
              <p className="text-sm text-cocoa/70 leading-relaxed mb-4 flex-1">
                Spacious, clean lotus petals and floating pads with generous open areas—ideal for smooth beginner-friendly alcohol marker gradients.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex-1 min-w-[135px]">
                  <DownloadButton imageUrl={secondSampleImage} title="Bold Lotus and Lily Pads Sample" format="WebP" />
                </div>
                <PrintColoringButton imageUrl={secondSampleImage} title="Bold Lotus and Lily Pads Sample" />
              </div>
            </div>
          </div>

          <p className="mb-8 text-xs text-cocoa/55 text-center">
            Looking for more floral &amp; garden scenes? Browse our{" "}
            <Link prefetch={false} href="/category/garden-coloring" className="text-rose hover:underline">
              Free Garden Coloring Pages
            </Link>{" "}
            collection.
          </p>

          <div className="prose prose-cocoa max-w-none mb-10">
            <h2 className="text-2xl font-bold text-cocoa mt-8 mb-4">5. Finishing Touches With Colored Pencils &amp; Gel Pens</h2>
            <p className="text-cocoa/75 leading-relaxed mb-4">
              Once your alcohol marker layer dries completely (about 5 minutes), you can layer wax or oil-based colored pencils right on top for crisp leaf veins, soft pollen texture, and deeper crevice shadows. Finish by dotting sunlit flower edges or dew drops with an opaque white 0.8 mm gel pen.
            </p>
          </div>

          <AmazonBookPromo className="mb-10" bookKey="alcohol-marker-botanicals" />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">More Coloring Technique Guides</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="Keep Reading" />
          </section>
        </div>
      </article>
    </>
  );
}

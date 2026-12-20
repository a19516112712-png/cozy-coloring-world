import Image from "next/image";
import Link from "next/link";
import { indexableColoringPages } from "@/lib/coloringCatalog";
import { getColoringAsset } from "@/lib/coloringAssets";

interface BlogIllustrationShowcaseProps {
  blogSlug: string;
  keywords: string[];
  heading?: string;
  subtitle?: string;
  count?: number;
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export default function BlogIllustrationShowcase({
  blogSlug,
  keywords,
  heading = "Featured Free Printable Illustrations",
  subtitle = "Click any illustration below to open the full-resolution page for 1-click home printing or download.",
  count = 3,
}: BlogIllustrationShowcaseProps) {
  const normalizedKeys = keywords
    .map((k) => k.toLowerCase().trim())
    .filter((k) => k.length > 2);

  const available = indexableColoringPages.filter(
    (p) => getColoringAsset(p.imageUrl)?.available === true
  );

  const scored = available
    .map((page) => {
      const hay = `${page.slug} ${page.title} ${page.category} ${page.tags.join(" ")} ${page.description}`.toLowerCase();
      let score = 0;
      for (const kw of normalizedKeys) {
        if (page.title.toLowerCase().includes(kw) || page.slug.includes(kw)) {
          score += 5;
        } else if (page.tags.some((t) => t.toLowerCase().includes(kw))) {
          score += 3;
        } else if (hay.includes(kw)) {
          score += 1;
        }
      }
      // Deterministic tie-breaker unique per blogSlug so different posts show varied pages
      const tieBreaker = (stableHash(`${blogSlug}:${page.slug}`) % 1000) / 10000;
      return { page, score: score + tieBreaker };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((item) => item.page);

  if (scored.length === 0) return null;

  return (
    <section className="not-prose my-8 p-6 bg-cream/50 rounded-cozy border border-blush/20">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-cocoa flex items-center gap-2">
          <span>🖼️</span> {heading}
        </h2>
        <p className="text-sm text-cocoa/60 mt-1">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {scored.map((page) => (
          <Link
            prefetch={false}
            key={page.slug}
            href={`/coloring/${page.slug}`}
            className="group bg-white rounded-xl border border-blush/20 overflow-hidden shadow-card hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
          >
            <div className="relative aspect-[3/4] bg-white border-b border-blush/10 overflow-hidden">
              <Image
                src={page.imageUrl}
                alt={page.altText || `${page.title} free printable coloring page`}
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-contain p-2 group-hover:scale-[1.02] transition-transform"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-cream text-cocoa/70 mb-1.5">
                  {page.difficulty} · Free Printable
                </span>
                <h3 className="text-sm font-semibold text-cocoa group-hover:text-rose transition-colors line-clamp-2 leading-snug">
                  {page.title}
                </h3>
              </div>
              <span className="inline-block mt-2.5 text-xs font-semibold text-rose group-hover:underline">
                Open &amp; Print Free →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Newsletter from "@/components/Newsletter";
import RelatedArticles from "@/components/RelatedArticles";
import { generateBreadcrumbSchema } from "@/lib/schema";
import blogNoindex from "@/data/blog-noindex.json";

const noindexBlogSlugSet = new Set<string>(blogNoindex.noindexSlugs);

type ReviewedEditorialArticleProps = {
  title: string;
  description: string;
  path: string;
  imageUrl: string;
  date: string;
  readTime: string;
  children: ReactNode;
};

export default function ReviewedEditorialArticle({
  title,
  description,
  path,
  imageUrl,
  date,
  readTime,
  children,
}: ReviewedEditorialArticleProps) {
  const slug = path.replace("/blog/", "");
  const showAds = !noindexBlogSlugSet.has(slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `https://tinyanimalworlds.com${path}`,
    datePublished: date,
    dateModified: "2026-11-27",
    author: {
      "@type": "Organization",
      name: "Tiny Animal Worlds Editorial Team",
      url: "https://tinyanimalworlds.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Tiny Animal Worlds",
      url: "https://tinyanimalworlds.com",
      logo: {
        "@type": "ImageObject",
        url: "https://tinyanimalworlds.com/apple-touch-icon.webp",
      },
    },
    image: `https://tinyanimalworlds.com${imageUrl}`,
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://tinyanimalworlds.com" },
    { name: "Blog", url: "https://tinyanimalworlds.com/blog" },
    { name: title, url: `https://tinyanimalworlds.com${path}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <article className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-6 text-sm">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <Link prefetch={false} href="/blog" className="text-rose hover:underline">Blog</Link>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa leading-tight mb-3">{title}</h1>
          <p className="text-sm text-cocoa/40 mb-8">By Tiny Animal Worlds Editorial Team · Published {date} · {readTime}</p>
          {showAds && <AdBanner slot="blog-top" className="mb-8" />}
          <div className="prose prose-cocoa max-w-none">{children}</div>
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">You May Also Like</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="More Articles to Explore" />
          </section>
          <Newsletter />
          <section className="mt-10 p-6 bg-cream rounded-xl border border-mocha/10">
            <h2 className="text-xl font-bold text-cocoa mb-2">About Tiny Animal Worlds Editorial</h2>
            <p className="text-sm text-cocoa/60">Written and curated by the Tiny Animal Worlds team to help families, teachers, and adult coloring enthusiasts get the most out of screen-free printable activities. Have a topic suggestion? <Link prefetch={false} href="/contact" className="text-rose hover:underline">Send us a note</Link>.</p>
          </section>
          <div className="mt-8 text-center">
            <Link prefetch={false} href="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-rose text-white rounded-full shadow-md hover:bg-rose/90 transition-colors font-semibold">← Back to All Blog Posts</Link>
          </div>
        </div>
      </article>
    </>
  );
}

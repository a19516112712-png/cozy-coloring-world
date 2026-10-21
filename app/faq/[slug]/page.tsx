import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import AdBanner from "@/components/AdBanner";
import RelatedArticles from "@/components/RelatedArticles";
import { faqPages } from "@/data/faqs";

interface Props { params: Promise<{ slug: string }>; }

export function generateStaticParams() {
  return faqPages.map((f) => ({ slug: f.slug }));
}

export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const faq = faqPages.find((f) => f.slug === slug);
  if (!faq) notFound();
  return generatePageMetadata({
    title: `${faq.title} | Tiny Animal Worlds`,
    description: faq.description,
    path: `/faq/${slug}`,
  });
}

export default async function FaqPage({ params }: Props) {
  const { slug } = await params;
  const faq = faqPages.find((f) => f.slug === slug);
  if (!faq) notFound();

  const baseUrl = "https://tinyanimalworlds.com";

  const faqSchema = generateFAQSchema([{ question: faq.question, answer: faq.answer }]);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Resources", url: `${baseUrl}/blog` },
    { name: faq.title, url: `${baseUrl}/faq/${slug}` },
  ]);

  return (<>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
    <article className="page-container py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <nav className="mb-6 text-sm" aria-label="Breadcrumb">
          <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
          <span className="mx-2 text-cocoa/30">/</span>
          <Link prefetch={false} href="/blog" className="text-rose hover:underline">Resources</Link>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-cocoa leading-tight mb-3">{faq.title}</h1>
        <AdBanner slot="blog-top" className="mb-8" />
        <div className="prose prose-cocoa max-w-none">
          <p className="text-lg text-cocoa/70 leading-relaxed mb-6">{faq.description}</p>
          
          <section data-faq-answer>
            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">{faq.question}</h2>
            <p className="text-cocoa/75 leading-relaxed mb-6">{faq.answer}</p>
          </section>

          <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Related Resources</h2>
          <ul className="space-y-2 mb-6">
            <li><Link prefetch={false} href="/coloring-pages" className="text-rose hover:underline">Browse All 1700+ Coloring Pages</Link></li>
            <li><Link prefetch={false} href="/categories" className="text-rose hover:underline">Explore All Categories</Link></li>
            <li><Link prefetch={false} href="/blog" className="text-rose hover:underline">Read Our Coloring Blog</Link></li>
          </ul>
        </div>
        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-6">You May Also Like</h2><RelatedArticles currentSlug={slug} type="article" count={3} title="Explore More" /></section>
      </div>
    
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">Explore More</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Link prefetch={false} href="/collections" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">📚</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">Collections</span>
              </Link>
              <Link prefetch={false} href="/categories" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">🏷️</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">Categories</span>
              </Link>
              <Link prefetch={false} href="/blog" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">📝</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">Blog</span>
              </Link>
              <Link prefetch={false} href="/coloring-pages" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">🎨</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">All Pages</span>
              </Link>
              <Link prefetch={false} href="/faq/faq-what-paper-is-best-for-coloring-pages" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">❓</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">FAQ</span>
              </Link>
              <Link prefetch={false} href="/" className="bg-white rounded-xl border border-blush/20 p-4 hover:shadow-md transition-all text-center group">
                <span className="text-2xl block mb-1">🏠</span><span className="text-sm font-medium text-cocoa group-hover:text-rose">Home</span>
              </Link>
            </div>
          </section>
    </article>
  </>);
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import RelatedArticles from "@/components/RelatedArticles";
import { faqPages } from "@/data/faqs";
import { contentStats } from "@/lib/contentStats";

interface Props {
  params: Promise<{ slug: string }>;
}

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

  const otherFaqs = faqPages.filter((item) => item.slug !== slug);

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
      <article className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-6 text-sm" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <Link prefetch={false} href="/blog" className="text-rose hover:underline">Resources</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <span className="text-cocoa/60">{faq.title}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa leading-tight mb-4">{faq.title}</h1>
          <p className="text-lg text-cocoa/70 leading-relaxed mb-8">{faq.description}</p>

          <div className="prose prose-cocoa max-w-none">
            <section data-faq-answer className="p-6 bg-cream/60 rounded-2xl border border-blush/20 mb-8 not-prose">
              <h2 className="text-xl font-bold text-cocoa mb-3">{faq.question}</h2>
              <p className="text-cocoa/80 leading-relaxed">{faq.answer}</p>
            </section>

            {faq.sections.map((section) => (
              <section key={section.heading} className="mb-8">
                <h2 className="text-2xl font-bold text-cocoa mt-8 mb-3">{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-cocoa/75 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">More Helpful Guides</h2>
            <ul className="space-y-2 mb-6">
              {otherFaqs.map((other) => (
                <li key={other.slug}>
                  <Link prefetch={false} href={`/faq/${other.slug}`} className="text-rose hover:underline">
                    {other.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/coloring-pages" className="text-rose hover:underline">
                  Browse All {contentStats.coloring.indexEligible.toLocaleString("en-US")} Coloring Pages
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/word-search" className="text-rose hover:underline">
                  Explore {contentStats.wordSearch.indexEligible.toLocaleString("en-US")} Curated Word Search Puzzles
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/blog" className="text-rose hover:underline">
                  Read Our Coloring &amp; Activity Blog
                </Link>
              </li>
            </ul>
          </div>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-6">You May Also Like</h2>
            <RelatedArticles currentSlug={slug} type="article" count={3} title="Explore More" />
          </section>
        </div>
      </article>
    </>
  );
}

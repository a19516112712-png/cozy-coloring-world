import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import LegalNav from "@/components/LegalNav";

export const metadata: Metadata = generatePageMetadata({
  title: "How We Create Content | Our Quality Process | Tiny Animal Worlds",
  description: "Learn how Tiny Animal Worlds selects themes, prepares crisp high-resolution coloring illustrations, curates animal vocabulary word searches, and verifies print quality.",
  path: "/how-we-create-content",
});

export default function HowWeCreateContentPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How We Create Content at Tiny Animal Worlds",
    description: "Learn how Tiny Animal Worlds selects themes, prepares printable coloring pages, curates word searches, and verifies print reliability.",
    url: "https://tinyanimalworlds.com/how-we-create-content",
    datePublished: "2026-06-24",
    dateModified: "2026-11-27",
    author: { "@type": "Organization", name: "Tiny Animal Worlds Editorial Team", url: "https://tinyanimalworlds.com/about" },
    publisher: { "@type": "Organization", name: "Tiny Animal Worlds", url: "https://tinyanimalworlds.com" },
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://tinyanimalworlds.com" },
    { name: "How We Create Content", url: "https://tinyanimalworlds.com/how-we-create-content" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-8 text-sm">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <span className="text-cocoa/60">How We Create Content</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-6">How We Create Content</h1>
          <p className="text-lg text-cocoa/80 leading-relaxed mb-10">
            Every coloring page, word search puzzle, and activity guide on Tiny Animal Worlds is
            prepared with one priority: delivering clean, print-ready creative resources that families,
            educators, and hobbyists can download and enjoy right away.
          </p>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">1. Theme &amp; Subject Curation</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              We plan collections around timeless, relaxing subjects—woodland animals, cottagecore
              homes, cozy bakeries, bookshops, flower gardens, and seasonal scenes. Each topic is
              organized into clear categories so visitors can quickly find simple bold-line pages or
              intricate scenes for detailed shading.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">2. Illustration &amp; Print Preparation</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              Coloring pages are formatted in portrait proportions (1200 × 1552 px) with clean black
              outlines on crisp white backgrounds so they scale naturally onto US Letter (8.5 × 11 in)
              and A4 paper without heavy ink waste.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">3. Curated Word Search Grids &amp; Answer Verification</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              Each featured word search puzzle pairs a cohesive animal or habitat vocabulary list with
              a verified letter grid and matching solution key. Before publication, automated checks
              confirm that every listed word appears cleanly inside the grid and that the on-screen
              puzzle matches the printable copy and answer coordinates exactly.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">4. Ongoing Review &amp; Reader Feedback</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              We continuously review our library to remove duplicates, improve descriptions, and keep
              downloads working reliably across desktop and mobile browsers. If you ever spot a typo,
              an unclear label, or a file issue, please{" "}
              <Link prefetch={false} href="/contact" className="text-rose hover:underline">let us know</Link>{" "}
              and our team will update it promptly.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">Related Pages</h2>
            <ul className="space-y-2 text-cocoa/70">
              <li><Link prefetch={false} href="/about" className="text-rose hover:underline">About Us</Link> — Our story and mission</li>
              <li><Link prefetch={false} href="/editorial-policy" className="text-rose hover:underline">Editorial Policy</Link> — Content standards</li>
              <li><Link prefetch={false} href="/educational-purpose" className="text-rose hover:underline">Educational Purpose</Link> — Classroom and home use</li>
              <li><Link prefetch={false} href="/contact" className="text-rose hover:underline">Contact</Link> — Send feedback or theme ideas</li>
            </ul>
          </section>

          <LegalNav current="/how-we-create-content" />
        </div>
      </div>
    </>
  );
}

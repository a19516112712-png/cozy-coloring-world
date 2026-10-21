import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import LegalNav from "@/components/LegalNav";

export const metadata: Metadata = generatePageMetadata({
  title: "How We Create Content | Our Quality Process | Tiny Animal Worlds",
  description: "Learn how Tiny Animal Worlds uses structured data, reusable templates, programmatic puzzle generation, and technical checks to publish printable resources.",
  path: "/how-we-create-content",
});

export default function HowWeCreateContentPage() {
  const schema = {
    "@context": "https://schema.org", "@type": "Article",
    "headline": "How We Create Content at Tiny Animal Worlds",
    "description": "Learn how Tiny Animal Worlds uses structured data, reusable templates, programmatic puzzle generation, and technical checks to publish printable resources.",
    "url": "https://tinyanimalworlds.com/how-we-create-content",
    "datePublished": "2026-06-24", "dateModified": "2026-06-24",
    "author": { "@type": "Organization", "name": "Tiny Animal Worlds", "url": "https://tinyanimalworlds.com" },
    "publisher": { "@type": "Organization", "name": "Tiny Animal Worlds", "url": "https://tinyanimalworlds.com" }
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://tinyanimalworlds.com" },
    { name: "How We Create Content", url: "https://tinyanimalworlds.com/how-we-create-content" }
  ]);
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <div className="page-container py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <nav className="mb-8 text-sm"><Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link><span className="mx-2 text-cocoa/30">/</span><span className="text-cocoa/60">How We Create Content</span></nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-6">How We Create Content</h1>
        <p className="text-lg text-cocoa/80 leading-relaxed mb-10">Tiny Animal Worlds uses a mix of structured content data, reusable templates, software-assisted generation, and maintenance checks. The process differs by resource type, so this page describes what the project can document without claiming that every item has undergone the same manual or child-testing process.</p>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Step 1: Theme Selection</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">Themes are organized around the site&apos;s existing subject areas, including animals, nature, seasons, cozy scenes, and vocabulary topics. New entries are added to structured datasets so titles, descriptions, categories, and related links can be used consistently across page templates.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">Our current priorities: educational animal themes, vocabulary-building puzzles, seasonal learning activities, and screen-free creative resources.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Step 2: Design and Creation</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">Coloring resources are stored with an image, title, description, tags, and category information. The page templates use that data to present printable images and navigation consistently.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">Word searches use theme-based word lists and deterministic software generation. The same generated puzzle is shared by the on-screen grid, printable view, and answer key, and validation checks confirm that every displayed word is placed in the grid.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Step 3: Technical Checks</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">Technical checks cover whether routes build successfully, resources render at the expected URLs, and printable assets can be displayed. For word searches, validation also checks placement bounds, answer coordinates, and consistency between repeated generation of the same slug.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">These checks do not replace a parent&apos;s or educator&apos;s judgment. Adults should review a printable for the intended child, classroom, and learning context before use.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Step 4: Educational Review</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">Some resources include suggested age ranges, difficulty labels, learning goals, or teacher notes. These are general guidance rather than individualized educational advice, and users can select resources that match their own needs.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Step 5: Publication and Updates</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">Resources are published as printable pages and may be corrected when technical issues or content errors are identified. Reports sent through the contact page help locate items that need attention.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">Visit our <Link prefetch={false} href="/" className="text-rose hover:underline">homepage</Link> for recent additions, browse <Link prefetch={false} href="/categories" className="text-rose hover:underline">categories</Link> for themed coloring resources, or check the <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search hub</Link> for puzzles.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Our Commitment to Quality</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">The goal is to keep resources free, usable, and technically reliable. If you find a broken download, puzzle error, or unclear description, <Link prefetch={false} href="/contact" className="text-rose hover:underline">please tell us</Link> so it can be reviewed.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-cocoa mb-4">Related Pages</h2>
          <ul className="space-y-2 text-cocoa/70">
            <li><Link prefetch={false} href="/about" className="text-rose hover:underline">About Us</Link> — Our story and mission</li>
            <li><Link prefetch={false} href="/educational-purpose" className="text-rose hover:underline">Educational Purpose</Link> — Why we create free resources</li>
            <li><Link prefetch={false} href="/editorial-policy" className="text-rose hover:underline">Editorial Policy</Link> — Content standards</li>
            <li><Link prefetch={false} href="/contact" className="text-rose hover:underline">Contact</Link> — Get in touch</li>
          </ul>
        </section>

        <LegalNav />
      </div>
    </div>
  </>);
}

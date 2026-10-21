import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import LegalNav from "@/components/LegalNav";

export const metadata: Metadata = generatePageMetadata({
  title: "Educational Purpose | Free Printable Activity Resources | Tiny Animal Worlds",
  description: "Learn how Tiny Animal Worlds provides free printable coloring pages, word searches, and practical activity guides for home and classroom use.",
  path: "/educational-purpose",
});

export default function EducationalPurposePage() {
  const schema = {
    "@context": "https://schema.org", "@type": "Article",
    "headline": "Educational Purpose of Tiny Animal Worlds",
    "description": "Tiny Animal Worlds provides free printable coloring pages, word searches, and practical activity guides for home and classroom use.",
    "url": "https://tinyanimalworlds.com/educational-purpose",
    "datePublished": "2026-06-24", "dateModified": "2026-06-24",
    "author": { "@type": "Organization", "name": "Tiny Animal Worlds", "url": "https://tinyanimalworlds.com" },
    "publisher": { "@type": "Organization", "name": "Tiny Animal Worlds", "url": "https://tinyanimalworlds.com" }
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://tinyanimalworlds.com" },
    { name: "Educational Purpose", url: "https://tinyanimalworlds.com/educational-purpose" }
  ]);
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <div className="page-container py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <nav className="mb-8 text-sm"><Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link><span className="mx-2 text-cocoa/30">/</span><span className="text-cocoa/60">Educational Purpose</span></nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-6">Our Educational Purpose</h1>
        <p className="text-lg text-cocoa/80 leading-relaxed mb-10">Tiny Animal Worlds provides free printable coloring pages, word searches, and activity guides that can be used at home, in classrooms, or in other group settings.</p>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Why Free Matters</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">The public resource library is available without a paid subscription. Visitors can browse individual pages, choose material that fits their needs, and print or download the available files.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">Free access makes the same library available for personal, homeschool, and classroom activity planning without a recurring fee.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Available Resource Formats</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">The library includes several printable formats for different activities:</p>
          <div className="space-y-4 mt-4">
            <div className="bg-cream/50 rounded-xl p-5">
              <h3 className="font-semibold text-cocoa mb-1">🧩 Word Searches</h3>
              <p className="text-sm text-cocoa/70">Each puzzle displays a themed word list, a letter grid, difficulty information, and an answer view. Browse our <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search collection</Link>.</p>
            </div>
            <div className="bg-cream/50 rounded-xl p-5">
              <h3 className="font-semibold text-cocoa mb-1">🎨 Coloring Pages</h3>
              <p className="text-sm text-cocoa/70">Printable image pages are organized by theme and difficulty so visitors can choose a design with the level of detail they prefer. Explore <Link prefetch={false} href="/categories" className="text-rose hover:underline">all categories</Link>.</p>
            </div>
            <div className="bg-cream/50 rounded-xl p-5">
              <h3 className="font-semibold text-cocoa mb-1">📝 Blog Articles</h3>
              <p className="text-sm text-cocoa/70">Practical guides cover printable activity ideas, classroom organization, homeschool routines, and screen-free options. Read our <Link prefetch={false} href="/blog" className="text-rose hover:underline">latest articles</Link>.</p>
            </div>
          </div>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Ways to Use the Resources</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4"><strong>Classrooms</strong> can print selected word searches or coloring pages for centers, early-finisher activities, indoor breaks, or take-home packets.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4"><strong>Homeschool settings</strong> can select individual themes that match a lesson plan or use a printable as an optional creative activity.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4"><strong>Families and caregivers</strong> can choose pages for quiet time, travel, rainy days, or other screen-free activity periods. Adults should review each resource for the intended child and setting.</p>
        </section>

        <section className="mb-10"><h2 className="text-2xl font-bold text-cocoa mb-4">Our Educational Philosophy</h2>
          <p className="text-cocoa/70 leading-relaxed mb-4">We aim to make printable activities easy to find, understand, and use. The resources provide optional hands-on activities; suitability and learning outcomes depend on the individual user, context, and how a resource is used.</p>
          <p className="text-cocoa/70 leading-relaxed mb-4">Learn more about <Link prefetch={false} href="/how-we-create-content" className="text-rose hover:underline">how we create our content</Link> or <Link prefetch={false} href="/about" className="text-rose hover:underline">read our full story</Link>.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-cocoa mb-4">Related Pages</h2>
          <ul className="space-y-2 text-cocoa/70">
            <li><Link prefetch={false} href="/about" className="text-rose hover:underline">About Us</Link> — Our story and mission</li>
            <li><Link prefetch={false} href="/how-we-create-content" className="text-rose hover:underline">How We Create Content</Link> — Our quality process</li>
            <li><Link prefetch={false} href="/editorial-policy" className="text-rose hover:underline">Editorial Policy</Link> — Content standards</li>
            <li><Link prefetch={false} href="/privacy-policy" className="text-rose hover:underline">Privacy Policy</Link> — How we protect your data</li>
            <li><Link prefetch={false} href="/contact" className="text-rose hover:underline">Contact</Link> — Get in touch</li>
          </ul>
        </section>

        <LegalNav />
      </div>
    </div>
  </>);
}

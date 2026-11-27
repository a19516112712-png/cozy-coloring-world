import type { Metadata } from "next";
import Link from "next/link";
import LegalNav from "@/components/LegalNav";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Terms of Use | Tiny Animal Worlds",
  description: "Terms of use for Tiny Animal Worlds. All coloring pages, word searches, and printables are free for personal, non-commercial, and educational use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="page-container py-12 sm:py-16 max-w-3xl">
      <nav className="mb-8 text-sm" aria-label="Breadcrumb">
        <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
        <span className="mx-2 text-cocoa/30">/</span>
        <span className="text-cocoa/60">Terms of Use</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-8">Terms of Use</h1>
      <div className="prose prose-cocoa max-w-none space-y-4 text-cocoa/80 leading-relaxed">
        <p><strong>Last updated:</strong> November 27, 2026</p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">1. Acceptance of Terms</h2>
        <p>
          By accessing and using Tiny Animal Worlds (<strong>tinyanimalworlds.com</strong>), you agree
          to be bound by these Terms of Use. If you do not agree with these terms, please discontinue use
          of the website.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">2. Free Personal &amp; Educational Use</h2>
        <p>
          All downloadable coloring pages, word search puzzles, and printable guides on Tiny Animal Worlds
          are free to download and print for personal, family, classroom, library, and homeschool use.
          You may print as many copies as you need for non-commercial creative or educational activities.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">3. Restrictions</h2>
        <p>
          You may not sell, redistribute, sublicense, bundle into paid books or digital packs, or claim
          ownership of any artwork or content from Tiny Animal Worlds without prior written permission.
          When sharing our resources online, please link to the page on{" "}
          <Link prefetch={false} href="/" className="text-rose hover:underline">tinyanimalworlds.com</Link>{" "}
          rather than re-uploading the downloadable files.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">4. Intellectual Property</h2>
        <p>
          All content on Tiny Animal Worlds—including illustrations, word search puzzles, editorial articles,
          graphics, and site code—is the property of Tiny Animal Worlds and protected by applicable copyright
          and trademark laws.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">5. User Conduct</h2>
        <p>
          You agree to use Tiny Animal Worlds only for lawful purposes and not to attempt to disrupt,
          scrape at abusive rates, damage, or impair our servers or interfere with other visitors.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">6. Advertising &amp; Affiliate Disclosure</h2>
        <p>
          Tiny Animal Worlds is supported by display advertising (such as Google AdSense) and affiliate
          partnerships, including the Amazon Services LLC Associates Program. As an Amazon Associate, we
          earn from qualifying purchases at no additional cost to you. See our{" "}
          <Link prefetch={false} href="/affiliate-disclosure" className="text-rose hover:underline">Affiliate Disclosure</Link>{" "}
          and{" "}
          <Link prefetch={false} href="/privacy-policy" className="text-rose hover:underline">Privacy Policy</Link>.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">7. Disclaimer &amp; Limitation of Liability</h2>
        <p>
          All printables and articles on Tiny Animal Worlds are provided &ldquo;as is&rdquo; for creative
          and educational enjoyment. We make no warranties regarding uninterrupted availability or fitness
          for a specific commercial purpose, and shall not be liable for indirect or consequential damages
          arising from use of the site.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">8. Changes &amp; Contact</h2>
        <p>
          We may update these Terms of Use periodically, with the latest revision date displayed above.
          Questions about licensing or terms can be sent through our{" "}
          <Link prefetch={false} href="/contact" className="text-rose hover:underline">Contact page</Link>.
        </p>
      </div>
      <LegalNav current="/terms" />
    </div>
  );
}

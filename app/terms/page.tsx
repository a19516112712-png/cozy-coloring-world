import type { Metadata } from "next";
import Link from "next/link";
import LegalNav from '@/components/LegalNav';
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Terms of Use | Tiny Animal Worlds",
  description: "Terms of use for Tiny Animal Worlds. All coloring pages, word searches, and printables are free for personal, non-commercial, and educational use. Learn about restrictions, intellectual property, and user responsibilities.",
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
        <p><strong>Last updated:</strong> May 30, 2026</p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">1. Free Coloring Pages</h2>
        <p>
          All coloring pages on Tiny Animal Worlds are 100% free to download and print 
          for personal, non-commercial use. You may print as many copies as you like for 
          yourself, your family, or your classroom.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">2. Restrictions</h2>
        <p>
          You may not sell, redistribute, or claim ownership of our coloring pages. 
          You may not use them for commercial purposes without written permission. 
          Please link back to our website if you share our pages online.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">3. Intellectual Property</h2>
        <p>
          All content on Tiny Animal Worlds, including coloring page designs, word search 
          puzzles, blog articles, illustrations, and website code, is the intellectual 
          property of Tiny Animal Worlds and is protected by applicable copyright and 
          trademark laws.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">4. User Conduct</h2>
        <p>
          You agree to use Tiny Animal Worlds only for lawful purposes. You may not 
          use the website in any way that could damage, disable, overburden, or impair 
          our servers or interfere with any other party's use of the website.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">5. Disclaimer of Warranties</h2>
        <p>
          All content on Tiny Animal Worlds is provided &ldquo;as is&rdquo; for 
          entertainment and educational purposes. We make no warranties, expressed or 
          implied, regarding the accuracy, completeness, or suitability of the content 
          for any particular purpose.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">6. Limitation of Liability</h2>
        <p>
          Tiny Animal Worlds and its owners shall not be liable for any direct, indirect, 
          incidental, consequential, or punitive damages arising from your use of, or 
          inability to use, this website or its content.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">7. Third-Party Links &amp; Affiliate Disclosure</h2>
        <p>
          Tiny Animal Worlds may contain links to third-party websites and participates 
          in affiliate advertising programs, including the Amazon Services LLC Associates 
          Program. As an Amazon Associate, we earn from qualifying purchases. We are not 
          responsible for the content or practices of any third-party sites. Read our full{" "}
          <Link prefetch={false} href="/affiliate-disclosure" className="text-rose hover:underline">Affiliate Disclosure</Link>.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">8. Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms of Use at any time. Changes 
          will be effective immediately upon posting to this page. Your continued use 
          of the website after any changes constitutes acceptance of the new terms.
        </p>

        <h2 className="text-xl font-semibold text-cocoa mt-8">9. Contact</h2>
        <p>
          If you have any questions about these Terms of Use, please visit our{" "}
          <Link prefetch={false} href="/contact" className="text-rose hover:underline">Contact page</Link>.
        </p>
      </div>
      <LegalNav current="/terms" />
    </div>
  );
}

import { contentStats } from "@/lib/contentStats";
import type { Metadata } from "next";
import Link from "next/link";
import LegalNav from "@/components/LegalNav";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "About Tiny Animal Worlds | Free Printable Coloring Pages & Puzzles",
  description: "Learn about Tiny Animal Worlds, an independent printable studio sharing free cozy coloring pages, animal word searches, and creative guides for families, teachers, and adults.",
  path: "/about",
});

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tiny Animal Worlds",
  url: "https://tinyanimalworlds.com",
  description: "Independent printable resource library sharing free cozy coloring pages, animal word searches, and creative activity guides for families, teachers, and adults.",
  email: "hello@tinyanimalworlds.com",
  foundingDate: "2025",
  sameAs: [
    "https://www.pinterest.com/fy7766/",
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <div className="page-container py-12 sm:py-16">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-8 text-sm" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="text-rose hover:underline">Home</Link>
            <span className="mx-2 text-cocoa/30">/</span>
            <span className="text-cocoa/60">About</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-6">
            About Tiny Animal Worlds
          </h1>

          <p className="text-lg text-cocoa/80 leading-relaxed mb-10">
            Welcome to <strong>Tiny Animal Worlds</strong> — an independent creative resource library
            dedicated to free printable coloring pages, curated animal word searches, and screen-free
            activity guides for parents, teachers, homeschoolers, and adult coloring enthusiasts.
          </p>

          <section className="mb-10 bg-cream/30 rounded-xl p-6 border border-blush/10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">Our Story &amp; Mission</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              Tiny Animal Worlds started in 2025 from a simple wish: to make charming, print-ready
              activities available to anyone with a home or classroom printer—without paywalls,
              mandatory accounts, or subscriptions.
            </p>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              We focus on warm, cozy aesthetics inspired by miniature woodland villages, storybook
              bakeries, sunlit reading nooks, tea parties, and friendly animals. Alongside our
              illustrations, we publish curated vocabulary word searches and practical guides on
              printing, paper selection, and creative family routines.
            </p>
            <p className="text-cocoa/70 leading-relaxed">
              Today, our curated catalog offers{" "}
              <strong>{contentStats.coloring.indexEligible.toLocaleString("en-US")} free coloring illustrations</strong>,{" "}
              <strong>{contentStats.wordSearch.indexEligible.toLocaleString("en-US")} themed animal word searches</strong>, and{" "}
              <strong>{contentStats.blog.records.toLocaleString("en-US")} activity &amp; coloring articles</strong>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">What We Believe</h2>
            <div className="space-y-4">
              <div className="bg-cream/50 rounded-xl p-5">
                <h3 className="font-semibold text-cocoa mb-1">🎨 Accessible Creativity</h3>
                <p className="text-sm text-cocoa/70">
                  Every coloring page and word search puzzle in our library is free to download and
                  print for personal, family, and classroom use—with no sign-up required.
                </p>
              </div>
              <div className="bg-cream/50 rounded-xl p-5">
                <h3 className="font-semibold text-cocoa mb-1">🖨️ Built for Real Home Printers</h3>
                <p className="text-sm text-cocoa/70">
                  Our illustrations feature clean, bold outlines sized cleanly for standard US Letter
                  and A4 paper so they print crisply on everyday inkjet and laser printers.
                </p>
              </div>
              <div className="bg-cream/50 rounded-xl p-5">
                <h3 className="font-semibold text-cocoa mb-1">🌿 Screen-Free Calm</h3>
                <p className="text-sm text-cocoa/70">
                  Whether it is an adult unwinding after work with colored pencils or a teacher
                  preparing a quiet Friday afternoon activity, paper-and-pencil creativity offers a
                  welcoming break from screens.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">Who Uses Tiny Animal Worlds?</h2>
            <ul className="space-y-2 text-cocoa/70">
              <li className="flex items-start gap-2">
                <span className="text-rose mt-0.5">👨‍👩‍👧‍👦</span>
                <span><strong>Parents &amp; Families</strong> — Rainy-day, travel, and weekend printables ready in seconds.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose mt-0.5">🍎</span>
                <span><strong>Teachers &amp; Educators</strong> — Classroom-friendly coloring sheets and themed animal vocabulary puzzles.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose mt-0.5">🏠</span>
                <span><strong>Homeschoolers</strong> — Easy-to-print nature, seasonal, and animal vocabulary companions.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose mt-0.5">🧘</span>
                <span><strong>Adult Coloring Hobbyists</strong> — Cozy cottagecore and miniature-world scenes designed for mindful relaxation.</span>
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">How We Support the Site</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              Hosting and maintaining our curated library of free high-resolution printable files and
              original coloring technique guides is supported by unobtrusive display advertising
              (Google AdSense) and clearly labeled links to our published coloring books. We never
              sell user data or lock our printables behind paywalls.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">Get in Touch</h2>
            <p className="text-cocoa/70 leading-relaxed mb-4">
              Have a theme suggestion, spotted a broken file, or want to share feedback? Reach out
              directly to our editorial team anytime.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link prefetch={false} href="/contact" className="inline-flex items-center px-6 py-3 bg-rose text-white rounded-full font-semibold hover:bg-rose/90 transition-colors">
                📧 Contact Us
              </Link>
              <a href="https://www.pinterest.com/fy7766/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors">
                📌 Follow on Pinterest
              </a>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-cocoa mb-4">Policies &amp; Transparency</h2>
            <ul className="space-y-2 text-cocoa/70">
              <li><Link prefetch={false} href="/privacy-policy" className="text-rose hover:underline">Privacy Policy</Link> — How we handle privacy and cookies</li>
              <li><Link prefetch={false} href="/cookie-policy" className="text-rose hover:underline">Cookie Policy</Link> — Cookie categories and preferences</li>
              <li><Link prefetch={false} href="/terms" className="text-rose hover:underline">Terms of Use</Link> — Personal and educational usage license</li>
              <li><Link prefetch={false} href="/editorial-policy" className="text-rose hover:underline">Editorial Policy</Link> — Our quality and content standards</li>
              <li><Link prefetch={false} href="/affiliate-disclosure" className="text-rose hover:underline">Affiliate Disclosure</Link> — Amazon Associates transparency</li>
              <li><Link prefetch={false} href="/how-we-create-content" className="text-rose hover:underline">How We Create Content</Link> — Our illustration and puzzle workflow</li>
            </ul>
          </section>

          <LegalNav current="/about" />
        </div>
      </div>
    </>
  );
}

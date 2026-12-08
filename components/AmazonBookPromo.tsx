import {
  getAffiliateLink,
  getAmazonRegionalLinks,
  KDP_BOOKS,
  AMAZON_TAGS,
} from "@/lib/affiliate";
import Image from "next/image";

interface AmazonBookPromoProps {
  className?: string;
  categoryId?: string;
  bookKey?: string;
}

const DEFAULT_FEATURES = [
  "50+ exclusive coloring pages",
  "Single-sided printing",
  "Large 8.5×11 format",
  "Perfect gift idea",
  "Beginner friendly",
];

export default function AmazonBookPromo({
  className = "",
  categoryId,
  bookKey,
}: AmazonBookPromoProps) {
  const book = bookKey ? KDP_BOOKS[bookKey] : undefined;
  const regionalLinks = book ? getAmazonRegionalLinks(book.asin) : null;
  const fallbackLink = getAffiliateLink(categoryId || "");
  const hasActiveTag = Boolean(
    AMAZON_TAGS.us || AMAZON_TAGS.uk || AMAZON_TAGS.ca || AMAZON_TAGS.au
  );

  const badge = book ? `📚 ${book.badge}` : "📚 Premium Coloring Book";
  const heading = book ? book.title : "Love These Coloring Pages?";
  const coverImage = book ? book.coverImage : "/images/kdp-cover.webp";
  const features = book ? book.features : DEFAULT_FEATURES;

  return (
    <aside
      aria-label="Recommended Coloring Book"
      className={`mx-auto max-w-[1100px] ${className}`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-peach/20 via-cream to-lavender/20 border border-pink/20 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          {/* Cover / Preview Visual */}
          <div className="flex-shrink-0 w-[180px] sm:w-[200px]">
            <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-pink/15 bg-white">
              <Image
                src={coverImage}
                alt={`${heading} — Tiny Animal Worlds`}
                width={200}
                height={267}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-block text-xs font-semibold text-rose bg-rose/10 px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              {badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-cocoa mb-2.5">
              {heading}
            </h2>
            <p className="text-cocoa/70 text-sm sm:text-base mb-4 leading-relaxed">
              {book ? (
                book.subtitle
              ) : (
                <>
                  Get the <strong>complete cozy coloring book collection</strong> on Amazon — a
                  beautiful paperback filled with adorable, relaxing designs for families and adults.
                </>
              )}
            </p>

            {/* Feature List */}
            <ul className="space-y-1.5 mb-5 text-left inline-block sm:block">
              {features.map((feat, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-cocoa/70">
                  <svg className="w-4 h-4 text-rose flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feat}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            {regionalLinks ? (
              <div>
                <p className="text-xs font-medium text-cocoa/55 mb-2.5">
                  Available in paperback on Amazon worldwide:
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  {regionalLinks.map((store, idx) => (
                    <a
                      key={store.region}
                      href={store.url}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className={
                        idx === 0
                          ? "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-white text-sm font-semibold transition-all hover:opacity-90 shadow-sm"
                          : "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-cocoa border border-blush/50 text-sm font-semibold hover:border-rose hover:text-rose transition-all"
                      }
                      style={idx === 0 ? { backgroundColor: "#C97B63" } : undefined}
                    >
                      {store.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                href={fallbackLink}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-white text-sm sm:text-base font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "#C97B63" }}
              >
                View Paperback Edition on Amazon
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            )}

            <p className="mt-4 text-xs text-cocoa/45">
              {book && !hasActiveTag
                ? `Direct Amazon paperback link (ASIN: ${book.asin}). Free printable practice pages on this site remain 100% free with no purchase required.`
                : "As an Amazon Associate, we earn from qualifying purchases at no extra cost to you."}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

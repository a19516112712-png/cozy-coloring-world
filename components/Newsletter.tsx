import Link from "next/link";

export default function Newsletter({ className }: { className?: string }) {
  return (
    <section
      className={`${className || ""} relative overflow-hidden bg-gradient-to-r from-lavender/40 via-blush/30 to-mint/30 rounded-cozy mx-4 sm:mx-6 lg:mx-8 my-16 p-10 sm:p-14`}
    >
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <span className="text-3xl mb-4 block">🎨</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-cocoa">
          Looking for a Specific Theme or Printable?
        </h2>
        <p className="mt-3 text-cocoa/70 leading-relaxed">
          Browse our full collection of free cozy coloring pages and curated animal word searches,
          follow our Pinterest boards for new inspiration, or send us a theme request anytime.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            prefetch={false}
            href="/categories"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-rose text-white text-sm font-semibold hover:bg-rose/90 transition-all shadow-cozy"
          >
            Browse All Themes
          </Link>
          <a
            href="https://www.pinterest.com/tinyanimalworlds"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-white text-cocoa text-sm font-semibold border border-blush/50 hover:border-rose hover:text-rose transition-all"
          >
            Follow on Pinterest ↗
          </a>
          <Link
            prefetch={false}
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-white/80 text-cocoa text-sm font-semibold border border-blush/40 hover:border-rose hover:text-rose transition-all"
          >
            Request a Theme
          </Link>
        </div>
      </div>
    </section>
  );
}

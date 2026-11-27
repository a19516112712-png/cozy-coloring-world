import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "How to Try Coloring as an Evening Wind-Down Activity";
const description = "A simple, low-pressure way to include coloring in an evening routine without claiming guaranteed sleep or anxiety benefits.";
const path = "/blog/my-evening-wind-down-routine-with-coloring-pages";

export const metadata: Metadata = {
  ...generatePageMetadata({
  title, description, path,
  imageUrl: "/images/coloring/28_Cute_bunny_cottage_coloring_pa.webp",
  imageWidth: 1200, imageHeight: 1500,
}),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function BlogPost() {
  return (
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/28_Cute_bunny_cottage_coloring_pa.webp" date="2026-06-25" readTime="4 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">Coloring can be a quiet, screen-free option at the end of the day. Some people find repetitive creative tasks pleasant, but this routine is a personal preference rather than a treatment for anxiety or sleep problems.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Make It Easy to Begin</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Choose a page from the <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring library</Link>, keep a small set of pencils nearby, and decide on a comfortable stopping point. There is no need to finish the page in one sitting.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Adjust the Routine</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Try simpler designs when detailed pages feel demanding, and stop if the activity becomes frustrating. Ongoing anxiety or sleep concerns should be discussed with a qualified health professional.</p>
    </ReviewedEditorialArticle>
  );
}

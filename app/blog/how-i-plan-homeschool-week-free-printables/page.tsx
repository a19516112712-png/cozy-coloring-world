import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "How to Plan a Homeschool Week With Free Printables";
const description = "A flexible planning framework for selecting free printables by subject, difficulty, and learning goal without relying on a fictional family story.";
const path = "/blog/how-i-plan-homeschool-week-free-printables";

export const metadata: Metadata = {
  ...generatePageMetadata({
  title, description, path,
  imageUrl: "/images/coloring/48_Cute_frog_mushroom_village_col.webp",
  imageWidth: 1200, imageHeight: 1500,
}),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function BlogPost() {
  return (
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/48_Cute_frog_mushroom_village_col.webp" date="2026-06-26" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">A weekly printable plan works best when each activity has a clear purpose and can be adjusted to the learner. The outline below is a planning option, not a record of one named family&apos;s routine.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Start With Learning Goals</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">List the subjects and skills for the week before choosing pages. Use <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word searches</Link> for vocabulary review and <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring resources</Link> for optional creative or theme-based work.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Choose Less Than You Might Need</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Select a small core set plus a few optional pages. Preview the vocabulary and difficulty, then print only what is likely to be used. A simple folder for current work and another for later activities can reduce wasted paper.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Review at the End of the Week</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Note which resources matched the intended skill, which were too easy or difficult, and what the learner preferred. Use those observations to adjust the next plan rather than treating any template as universal.</p>
    </ReviewedEditorialArticle>
  );
}

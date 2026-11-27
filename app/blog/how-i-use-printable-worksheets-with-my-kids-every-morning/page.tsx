import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "A Flexible Morning Routine With Printable Activities";
const description = "A neutral framework for adding short printable activities to a family morning routine, with options for different ages and schedules.";
const path = "/blog/how-i-use-printable-worksheets-with-my-kids-every-morning";

export const metadata: Metadata = {
  ...generatePageMetadata({
  title, description, path,
  imageUrl: "/images/coloring/5_Cute_bunny_picnic_meadow_color.webp",
  imageWidth: 1200, imageHeight: 1500,
}),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function BlogPost() {
  return (
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/5_Cute_bunny_picnic_meadow_color.webp" date="2026-06-24" readTime="4 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">A short printable activity can give families a predictable screen-free option in the morning. The right length and difficulty depend on the child, available time, and whether the activity is for practice, creativity, or simply a calm start.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Prepare a Small Choice</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Set out one or two pages the night before, such as an easy <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search</Link> or a <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring page</Link>. Keep pencils or crayons nearby and avoid making optional pages another source of morning pressure.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Match the Routine to the Child</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Preview words and visual complexity, allow the activity to remain unfinished, and offer a non-printable alternative. Families can adjust or skip the routine when sleep, travel, school schedules, or support needs make it impractical.</p>
    </ReviewedEditorialArticle>
  );
}

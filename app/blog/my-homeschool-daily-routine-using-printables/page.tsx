import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "Building a Flexible Homeschool Routine With Printables";
const description = "A practical framework for placing printables within a homeschool day while leaving room for discussion, reading, projects, and breaks.";
const path = "/blog/my-homeschool-daily-routine-using-printables";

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
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/48_Cute_frog_mushroom_village_col.webp" date="2026-06-24" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">Printables can support a homeschool routine, but they do not need to fill the day. A useful plan combines focused work with reading, conversation, hands-on projects, movement, and rest.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Use a Few Predictable Anchors</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">A family might use a short page to begin a subject, a <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search</Link> to revisit vocabulary, or a <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring activity</Link> during quiet time. The sequence can change with the learner&apos;s energy and the day&apos;s goals.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Review Fit, Not Completion</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Preview each printable, adapt instructions, and stop when it no longer serves the intended purpose. Local homeschool requirements and individual support needs vary, so families should use appropriate educational guidance for their circumstances.</p>
    </ReviewedEditorialArticle>
  );
}

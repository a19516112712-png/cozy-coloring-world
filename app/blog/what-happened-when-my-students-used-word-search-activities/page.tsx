import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "How to Evaluate Word Search Activities in the Classroom";
const description = "A cautious framework for trying word searches as vocabulary practice and observing whether they fit a particular class, without unsupported experiment data.";
const path = "/blog/what-happened-when-my-students-used-word-search-activities";

export const metadata: Metadata = {
  ...generatePageMetadata({
  title, description, path,
  imageUrl: "/images/coloring/36_Cute_hamster_bookstore_colorin.webp",
  imageWidth: 1200, imageHeight: 1500,
}),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function BlogPost() {
  return (
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/36_Cute_hamster_bookstore_colorin.webp" date="2026-06-24" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">Word searches can provide repeated visual exposure to spelling patterns and topic vocabulary. They should be used as one possible practice format, not as evidence that students have learned definitions, context, pronunciation, or fluent reading.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Match the Puzzle to the Lesson</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Choose a <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search</Link> whose visible word list relates to current learning. Introduce unfamiliar terms first and follow the puzzle with discussion, reading, or writing that uses the words in context.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Observe Without Overclaiming</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Teachers can note completion, errors, questions, and voluntary engagement. Those observations can guide future choices, but they do not establish a controlled learning effect or a precise improvement percentage.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Provide Alternatives</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Some learners may find dense letter grids difficult or inaccessible. Offer another vocabulary activity and adjust grid size, direction, and word count to fit the intended group.</p>
    </ReviewedEditorialArticle>
  );
}

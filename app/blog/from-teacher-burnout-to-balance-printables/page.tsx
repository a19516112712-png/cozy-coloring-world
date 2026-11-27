import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "Balancing Digital and Printable Activities in the Classroom";
const description = "Practical ways to use simple printable activities alongside digital tools while keeping classroom workload and student needs in view.";
const path = "/blog/from-teacher-burnout-to-balance-printables";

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
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/5_Cute_bunny_picnic_meadow_color.webp" date="2026-06-26" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">Printables can be one part of a balanced classroom plan when digital tools add setup, login, or device-management work. They are not a treatment for teacher burnout, and no single activity can address workload, staffing, or mental-health concerns.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Use Paper Where It Simplifies the Lesson</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">A short <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search</Link> can support vocabulary review, while a <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring page</Link> can provide a quiet independent option. Digital tools remain useful for research, multimedia, collaboration, and accessibility features.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Plan for Choice and Accessibility</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Keep instructions short, offer an alternative when a student cannot or does not want to use the printable, and avoid presenting optional puzzles as assessed work. Check contrast, print size, vocabulary, and motor demands for the intended group.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Treat Burnout as a Broader Issue</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Persistent exhaustion or distress deserves support beyond activity planning. School leadership, workload changes, professional support, and qualified health care may be appropriate depending on the situation.</p>
    </ReviewedEditorialArticle>
  );
}

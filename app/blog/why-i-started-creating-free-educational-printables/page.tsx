import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "Why Tiny Animal Worlds Offers Free Educational Printables";
const description = "An editorial overview of the site's purpose, free-access model, resource types, and programmatic publishing workflow.";
const path = "/blog/why-i-started-creating-free-educational-printables";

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
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/28_Cute_bunny_cottage_coloring_pa.webp" date="2026-06-24" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">Tiny Animal Worlds was created to make printable coloring pages and word search puzzles available without an account or subscription. The project focuses on direct access, clear organization, and printable formats.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">What the Site Publishes</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">The library includes themed <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring pages</Link>, deterministic <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word search puzzles</Link>, and editorial guides. Resource data and reusable templates help keep page structure consistent.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">What “Free” Means Here</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Visitors can open and print the resources without creating an account or paying a subscription fee. The site is supported by advertising, as described in its policy pages.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">How Quality Is Described</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">The project uses structured content, programmatic generation for word searches, and technical validation. It does not claim that every resource was personally created or tested by children. Adults should review materials for their own use case.</p>
    </ReviewedEditorialArticle>
  );
}

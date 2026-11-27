import type { Metadata } from "next";
import Link from "next/link";
import ReviewedEditorialArticle from "@/components/ReviewedEditorialArticle";
import { generatePageMetadata } from "@/lib/seo";

const title = "Maintaining a Large Library of Free Educational Printables";
const description = "A transparent overview of the practical work involved in organizing, validating, and correcting a large printable-resource library.";
const path = "/blog/what-i-learned-from-a-year-of-free-educational-content";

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
    <ReviewedEditorialArticle title={title} description={description} path={path} imageUrl="/images/coloring/48_Cute_frog_mushroom_village_col.webp" date="2026-06-25" readTime="5 min read">
      <p className="text-lg text-cocoa/70 leading-relaxed mb-6">A large printable library depends on more than adding files. Titles, descriptions, category mappings, internal links, images, puzzle data, and print layouts all need to remain consistent as the collection changes.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Structured Data and Templates</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Tiny Animal Worlds stores resource information in structured datasets and renders repeated page types through reusable templates. This supports a large library, but it also means a data or mapping error can affect many pages and must be checked carefully.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Validation and Corrections</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">Technical checks can confirm that pages build, links resolve, and word-search answers match their grids. They cannot prove that every resource suits every learner or that all descriptions are perfect. Reports can be sent through the <Link prefetch={false} href="/contact" className="text-rose hover:underline">contact page</Link> for review.</p>
      <h2 className="text-2xl font-bold text-cocoa mt-10 mb-4">Keeping Access Simple</h2>
      <p className="text-cocoa/75 leading-relaxed mb-4">The site is designed so visitors can browse <Link prefetch={false} href="/categories" className="text-rose hover:underline">coloring categories</Link> and <Link prefetch={false} href="/word-search" className="text-rose hover:underline">word searches</Link> without an account or subscription.</p>
    </ReviewedEditorialArticle>
  );
}

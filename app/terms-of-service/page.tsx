import type { Metadata } from "next";
import Link from "next/link";
import LegalNav from "@/components/LegalNav";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...generatePageMetadata({
    title: "Terms of Use | Tiny Animal Worlds",
    description: "Terms of Use for Tiny Animal Worlds.",
    path: "/terms",
  }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function TermsOfServicePage() {
  return (
    <div className="page-container py-12 sm:py-16 max-w-3xl">
      <h1 className="text-3xl sm:text-4xl font-bold text-cocoa mb-6">Terms of Use</h1>
      <p className="text-cocoa/75 leading-relaxed mb-6">
        Our Terms of Service have been consolidated into our{" "}
        <Link prefetch={false} href="/terms" className="text-rose font-semibold hover:underline">
          Terms of Use
        </Link>{" "}
        page.
      </p>
      <LegalNav current="/terms" />
    </div>
  );
}

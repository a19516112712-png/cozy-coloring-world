import { Metadata } from "next";
import { getColoringAsset } from "@/lib/coloringAssets";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const siteUrl = SITE_URL;
const siteName = SITE_NAME;
const siteDescription =
  "Download free cozy printable coloring pages and curated animal word search puzzles for families, teachers, and adult coloring enthusiasts.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tiny Animal Worlds | Free Printable Coloring Pages & Puzzles",
    template: "%s | Tiny Animal Worlds",
  },
  description: siteDescription,
  keywords: [
    "free printable coloring pages",
    "cozy coloring pages",
    "cute animal coloring pages",
    "cottagecore coloring pages",
    "adult coloring pages",
    "printable word search puzzles",
    "kawaii coloring pages",
    "classroom printable activities",
  ],
  authors: [{ name: "Tiny Animal Worlds", url: siteUrl }],
  creator: "Tiny Animal Worlds",
  publisher: "Tiny Animal Worlds",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Tiny Animal Worlds | Free Printable Coloring Pages & Puzzles",
    description: siteDescription,
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Tiny Animal Worlds - Free Printable Cozy Coloring Pages and Puzzles",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiny Animal Worlds | Free Printable Coloring Pages & Puzzles",
    description: "Download free cozy printable coloring pages and animal word search puzzles.",
    images: ["/og-image.webp"],
    site: "@tinyanimalworlds",
    creator: "@tinyanimalworlds",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export function generatePageMetadata({
  title,
  description,
  path,
  imageUrl,
  imageWidth,
  imageHeight,
}: {
  title: string;
  description: string;
  path: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
}): Metadata {
  const fullUrl = `${siteUrl}${path}`;
  const asset = imageUrl ? getColoringAsset(imageUrl) : undefined;
  const imgWidth = imageWidth || asset?.width;
  const imgHeight = imageHeight || asset?.height;

  return {
    title: { absolute: title.includes(siteName) ? title : `${title} | ${siteName}` },
    description,
    keywords: [
      "free printable coloring pages",
      "cozy coloring pages",
      "cute animal coloring pages",
      "cottagecore coloring pages",
      "printable coloring pages",
    ],
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName,
      locale: "en_US",
      type: "article",
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: imgWidth,
              height: imgHeight,
              alt: title,
              type: asset ? `image/${asset.format === "svg" ? "svg+xml" : asset.format}` : undefined,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
      site: "@tinyanimalworlds",
      creator: "@tinyanimalworlds",
    },
  };
}

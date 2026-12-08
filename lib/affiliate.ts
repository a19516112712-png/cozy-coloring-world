export interface AmazonRegionTags {
  us: string;
  uk: string;
  ca: string;
  au: string;
}

// Leave tags empty for clean direct /dp/ASIN links; populate anytime to enable Amazon Associates tracking.
export const AMAZON_TAGS: AmazonRegionTags = {
  us: "",
  uk: "",
  ca: "",
  au: "",
};

export interface KdpBookConfig {
  key: string;
  asin: string;
  secondaryAsin?: string;
  badge: string;
  title: string;
  subtitle: string;
  coverImage: string;
  features: string[];
}

export const KDP_BOOKS: Record<string, KdpBookConfig> = {
  "alcohol-marker-botanicals": {
    key: "alcohol-marker-botanicals",
    asin: "B0HB4XTQW1",
    secondaryAsin: "B0HNGW9LLK",
    badge: "Paperback Coloring Book",
    title: "Alcohol Marker Botanicals Coloring Book",
    subtitle:
      "Enjoyed this free botanical practice sheet? Explore the full paperback edition designed with clean bold outlines and single-sided pages for smooth alcohol marker blending.",
    coverImage: "/images/coloring/11_Tiny_deer_organizing_a_butterf.webp",
    features: [
      "Single-sided pages to help reduce bleed-through",
      "Clean, bold botanical outlines built for alcohol markers",
      "Large 8.5 × 11 inch format for relaxed blending",
      "Ideal companion for garden & botanical coloring fans",
    ],
  },
  "ink-tracing-ocean": {
    key: "ink-tracing-ocean",
    asin: "B0H9DN6XHK",
    badge: "Paperback Coloring Book",
    title: "Ink Tracing Ocean & Water Scenes Coloring Book",
    subtitle:
      "Loved practicing calming fineliner strokes on water and nature motifs? Get the full paperback collection crafted for peaceful evening ink tracing and line-art relaxation.",
    coverImage: "/images/coloring/18_duck_enjoying_rainy_pond_day.webp",
    features: [
      "Calming ocean & water-inspired tracing compositions",
      "Single-sided sheets ready for archival fineliners",
      "Large 8.5 × 11 inch pages for comfortable hand movement",
      "Screen-free mindful relaxation for beginners & experienced artists",
    ],
  },
  "ink-tracing-florals": {
    key: "ink-tracing-florals",
    asin: "B0H6V4ZHVS",
    secondaryAsin: "B0HFFVFGDF",
    badge: "Paperback Coloring Book",
    title: "Mindful Florals & Mandalas Ink Tracing Book",
    subtitle:
      "Bring the calm of botanical petals and balanced floral patterns offline with the full paperback edition—ready for fineliners, gel pens, and colored pencils.",
    coverImage: "/images/coloring/19_Cute_bunny_decorating_a_flower.webp",
    features: [
      "Intricate floral & mandala designs for mindful unwinding",
      "Single-sided printing for clean pen and pencil layering",
      "Generous 8.5 × 11 inch format with crisp line clarity",
      "Thoughtful gift for floral coloring & journaling enthusiasts",
    ],
  },
  "watercolor-ocean": {
    key: "watercolor-ocean",
    asin: "B0H87JXZMD",
    secondaryAsin: "B0H8P2JR45",
    badge: "Paperback Coloring Book",
    title: "Watercolor Ocean & Nature Coloring Book",
    subtitle:
      "Ready to expand beyond a single practice sheet? Browse the full paperback collection featuring open water scenes and gentle nature motifs suited for watercolor pencils and light washes.",
    coverImage: "/images/coloring/12_Cute_otter_assembling_a_rivers.webp",
    features: [
      "Serene ocean, coastal & riverside illustrations",
      "Single-sided pages to protect neighboring artwork",
      "Spacious 8.5 × 11 inch layout for soft sky & water washes",
      "Suitable for watercolor pencils, brush pens & dry media",
    ],
  },
  "woodland-fox": {
    key: "woodland-fox",
    asin: "B0HF5DDTXB",
    badge: "Paperback Coloring Book",
    title: "Woodland Fox Cozy Coloring Book",
    subtitle:
      "If you loved layering warm russet and golden ochre tones on this fox scene, explore the complete paperback edition filled with charming woodland fox adventures.",
    coverImage: "/images/coloring/32_Cute_fox_exploring_an_abandone.webp",
    features: [
      "Charming woodland fox & forest cottage illustrations",
      "Single-sided pages ideal for colored-pencil fur layering",
      "Large 8.5 × 11 inch paperback format",
      "Perfect for cozy autumn coloring sessions & animal lovers",
    ],
  },
};

export interface AmazonStoreLink {
  region: "US" | "UK" | "CA" | "AU";
  label: string;
  url: string;
}

export function getAmazonRegionalLinks(asin: string): AmazonStoreLink[] {
  const buildUrl = (domain: string, tag: string) =>
    tag ? `https://${domain}/dp/${asin}?tag=${encodeURIComponent(tag)}` : `https://${domain}/dp/${asin}`;

  return [
    { region: "US", label: "Amazon US", url: buildUrl("www.amazon.com", AMAZON_TAGS.us) },
    { region: "UK", label: "Amazon UK", url: buildUrl("www.amazon.co.uk", AMAZON_TAGS.uk) },
    { region: "CA", label: "Amazon CA", url: buildUrl("www.amazon.ca", AMAZON_TAGS.ca) },
    { region: "AU", label: "Amazon AU", url: buildUrl("www.amazon.com.au", AMAZON_TAGS.au) },
  ];
}

export const AFFILIATE_LINKS: Record<string, string> = {
  "cute-animals": "https://amzn.to/4al3M0O",
  "cozy-coloring": "https://amzn.to/4vka1dx",
  "fantasy-coloring": "https://amzn.to/4u6nHI8",
  "cottagecore-coloring": "https://amzn.to/4uGMi7p",
  "tiny-animal-worlds": "https://amzn.to/4a1goKo",
};

export function getAffiliateLink(categoryId: string): string {
  return AFFILIATE_LINKS[categoryId] || "https://amzn.to/4vka1dx";
}

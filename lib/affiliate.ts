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
    coverImage: "/images/kdp-samples/b0hb4xtqw1-botanical-bouquet.webp",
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
    coverImage: "/images/kdp-samples/b0h9dn6xhk-sea-turtle-trace.webp",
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
    coverImage: "/images/kdp-samples/b0h6v4zhvs-floral-mandala-trace.webp",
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
    coverImage: "/images/kdp-samples/b0h87jxzmd-sea-turtle-ocean.webp",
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
    coverImage: "/images/kdp-samples/b0hf5ddtxb-fox-floral-portrait.webp",
    features: [
      "Charming woodland fox & forest cottage illustrations",
      "Single-sided pages ideal for colored-pencil fur layering",
      "Large 8.5 × 11 inch paperback format",
      "Perfect for cozy autumn coloring sessions & animal lovers",
    ],
  },
  "tiny-cozy-animal-worlds": {
    key: "tiny-cozy-animal-worlds",
    asin: "B0H3NMM8ND",
    badge: "Paperback Coloring Book",
    title: "Tiny Cozy Animal Worlds Coloring Book",
    subtitle:
      "Enjoyed this free printable page? Explore the full paperback edition filled with adorable animal neighbors, cozy cottages, little cafes, and relaxing miniature village scenes.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Cute & easy miniature animal village scenes for adults and teens",
      "Single-sided pages to help prevent bleed-through",
      "Large 8.5 × 11 inch format for relaxed coloring",
      "Great gift for cottagecore & cozy animal lovers",
    ],
  },
  "tiny-cozy-frog-village": {
    key: "tiny-cozy-frog-village",
    asin: "B0H3P6D7LB",
    badge: "Paperback Coloring Book",
    title: "Tiny Cozy Frog Village Coloring Book",
    subtitle:
      "Love adorable cottagecore frogs? Browse the complete paperback collection featuring tiny frog cafes, bakeries, bookstores, flower shops, and peaceful village corners.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Cute & easy frog village illustrations for stress relief",
      "Single-sided pages ready for markers and colored pencils",
      "Large 8.5 × 11 inch paperback format",
      "Cozy gift for frog fans, teens, and adults",
    ],
  },
  "cozy-baking": {
    key: "cozy-baking",
    asin: "B0H2J76DZY",
    badge: "Paperback Coloring Book",
    title: "Cozy Baking Moments Coloring Book",
    subtitle:
      "Bring warm kitchen charm offline with our full paperback edition featuring sweet cakes, cookies, pastries, and comforting homemade drinks to color and unwind.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Sweet bakery & cozy kitchen scenes with clean outlines",
      "Single-sided pages for markers, pencils, and gel pens",
      "Large 8.5 × 11 inch format for relaxed evening coloring",
      "Ideal gift for baking & cafe lovers",
    ],
  },
  "cozy-rainy-cafe": {
    key: "cozy-rainy-cafe",
    asin: "B0H28M3YP8",
    badge: "Paperback Coloring Book",
    title: "Cozy Rainy Café Coloring Book",
    subtitle:
      "Unwind with rainy windows, warm mugs, and quiet indoor coffee-shop corners in the full paperback edition—crafted for gentle, stress-free coloring.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Simple, calming rainy-day cafe & indoor hygge scenes",
      "Single-sided pages to keep artwork clean",
      "Large 8.5 × 11 inch paperback format",
      "Perfect rainy-afternoon creative escape",
    ],
  },
  "cozy-bookstore": {
    key: "cozy-bookstore",
    asin: "B0H2PP42P7",
    badge: "Paperback Coloring Book",
    title: "Cozy Bookstore Coloring Book",
    subtitle:
      "Love bookish corners and peaceful libraries? Explore the full paperback edition packed with charming reading nooks, book cafes, and warm hygge shelves.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Cozy reading nooks, book cafes & library scenes",
      "Single-sided printing for colored pencils and markers",
      "Large 8.5 × 11 inch paperback format",
      "Thoughtful gift for book lovers & quiet-evening colorists",
    ],
  },
  "afternoon-tea-garden": {
    key: "afternoon-tea-garden",
    asin: "B0HGQ21LQ1",
    badge: "Paperback Coloring Book",
    title: "Afternoon Tea & Garden Party Coloring Book",
    subtitle:
      "Celebrate tiered cake stands, floral teacups, and sunlit garden archways in the full paperback edition—crafted for calm, joyful coloring sessions.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Floral teacups, cake stands & wisteria garden scenes",
      "Single-sided pages for clean blending and shading",
      "Large 8.5 × 11 inch paperback format",
      "Delightful gift for tea party & cottagecore fans",
    ],
  },
  "fantasy-realism": {
    key: "fantasy-realism",
    asin: "B0HPZZ7B65",
    badge: "Paperback Coloring Book",
    title: "Fantasy Realism Coloring Book for Adults",
    subtitle:
      "Step into enchanted castles, mythical creatures, and storybook landscapes with 50 detailed illustrations in the full paperback edition.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "50 intricate enchanted castle & magical landscape scenes",
      "Single-sided pages for detailed pencil & marker work",
      "Large 8.5 × 11 inch paperback format",
      "Rewarding creative escape for fantasy art fans",
    ],
  },
  "christmas-cozy": {
    key: "christmas-cozy",
    asin: "B0G11RHC86",
    badge: "Paperback Coloring Book",
    title: "Christmas Calm & Cozy Adult Coloring Book",
    subtitle:
      "Unwind during the holiday season with festive cozy designs crafted for stress relief, mindfulness, and peaceful winter evenings.",
    coverImage: "/images/kdp-cover.webp",
    features: [
      "Festive holiday & mandala-inspired cozy winter designs",
      "Single-sided pages to protect your finished artwork",
      "Large 8.5 × 11 inch paperback format",
      "Warm seasonal gift for adults and teens",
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

const CATEGORY_TO_BOOK_KEY: Record<string, string> = {
  "garden-coloring": "alcohol-marker-botanicals",
  "food-bakery": "cozy-baking",
  "coffee-shop-scenes": "cozy-rainy-cafe",
  "rainy-day-coloring": "cozy-rainy-cafe",
  "bookstore-coloring": "cozy-bookstore",
  "reading-coloring": "cozy-bookstore",
  "tea-party-scenes": "afternoon-tea-garden",
  "fantasy-coloring": "fantasy-realism",
  "christmas-coloring": "christmas-cozy",
  "cute-animals": "tiny-cozy-animal-worlds",
  "tiny-animal-worlds": "tiny-cozy-animal-worlds",
  "cottagecore-coloring": "tiny-cozy-animal-worlds",
  "village-life": "tiny-cozy-animal-worlds",
  "seasonal-coloring": "tiny-cozy-animal-worlds",
  "halloween-coloring": "tiny-cozy-animal-worlds",
};

export function getKdpBookForContext(options: {
  bookKey?: string;
  categoryId?: string;
  slug?: string;
}): KdpBookConfig {
  if (options.bookKey && KDP_BOOKS[options.bookKey]) {
    return KDP_BOOKS[options.bookKey];
  }
  const s = (options.slug || "").toLowerCase();
  if (s.includes("fox")) return KDP_BOOKS["woodland-fox"];
  if (s.includes("frog")) return KDP_BOOKS["tiny-cozy-frog-village"];
  if (s.includes("otter") || s.includes("duck") || s.includes("pond")) {
    return KDP_BOOKS["watercolor-ocean"];
  }
  const mappedKey = options.categoryId ? CATEGORY_TO_BOOK_KEY[options.categoryId] : undefined;
  return KDP_BOOKS[mappedKey || "tiny-cozy-animal-worlds"];
}

export function getAffiliateLink(categoryId: string): string {
  const book = getKdpBookForContext({ categoryId });
  return getAmazonRegionalLinks(book.asin)[0].url;
}

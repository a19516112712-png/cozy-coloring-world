import { allColoringPages as coloringPages } from "@/lib/coloringCatalog";

export interface TagCategory {
  slug: string;
  title: string;
  description: string;
  tag: string;
  pageCount: number;
}

const tagDefinitions: TagCategory[] = [
  {
    "slug": "tag-printable",
    "title": "Printable Coloring Pages",
    "description": "Browse our collection of printable coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Printable",
    "pageCount": 1118
  },
  {
    "slug": "tag-free",
    "title": "Free Coloring Pages",
    "description": "Browse our collection of free coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Free",
    "pageCount": 1118
  },
  {
    "slug": "tag-coloring-page",
    "title": "Coloring Page Coloring Pages",
    "description": "Browse our collection of coloring page coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Coloring Page",
    "pageCount": 1118
  },
  {
    "slug": "tag-jpg",
    "title": "image Coloring Pages",
    "description": "Browse our collection of jpg coloring pages. Free printable image downloads for kids and adults!",
    "tag": "image",
    "pageCount": 1084
  },
  {
    "slug": "tag-squirrel",
    "title": "Squirrel Coloring Pages",
    "description": "Browse our collection of squirrel coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Squirrel",
    "pageCount": 11
  },
  {
    "slug": "tag-baking",
    "title": "Baking Coloring Pages",
    "description": "Browse our collection of baking coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Baking",
    "pageCount": 7
  },
  {
    "slug": "tag-cozy",
    "title": "Cozy Coloring Pages",
    "description": "Browse our collection of cozy coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cozy",
    "pageCount": 401
  },
  {
    "slug": "tag-fox",
    "title": "Fox Coloring Pages",
    "description": "Browse our collection of fox coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Fox",
    "pageCount": 49
  },
  {
    "slug": "tag-bookstore",
    "title": "Bookstore Coloring Pages",
    "description": "Browse our collection of bookstore coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Bookstore",
    "pageCount": 38
  },
  {
    "slug": "tag-reading",
    "title": "Reading Coloring Pages",
    "description": "Browse our collection of reading coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Reading",
    "pageCount": 50
  },
  {
    "slug": "tag-library",
    "title": "Library Coloring Pages",
    "description": "Browse our collection of library coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Library",
    "pageCount": 37
  },
  {
    "slug": "tag-workshop",
    "title": "Workshop Coloring Pages",
    "description": "Browse our collection of workshop coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Workshop",
    "pageCount": 6
  },
  {
    "slug": "tag-mushroom",
    "title": "Mushroom Coloring Pages",
    "description": "Browse our collection of mushroom coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Mushroom",
    "pageCount": 5
  },
  {
    "slug": "tag-house",
    "title": "House Coloring Pages",
    "description": "Browse our collection of house coloring pages. Free printable image downloads for kids and adults!",
    "tag": "House",
    "pageCount": 7
  },
  {
    "slug": "tag-svg",
    "title": "SVG Preview Entries",
    "description": "These historical entries currently have placeholder previews. Printable illustrations are not available; open an entry for its status and related artwork.",
    "tag": "SVG",
    "pageCount": 29
  },
  {
    "slug": "tag-bunny",
    "title": "Bunny Coloring Pages",
    "description": "Browse our collection of bunny coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Bunny",
    "pageCount": 50
  },
  {
    "slug": "tag-picnic",
    "title": "Picnic Coloring Pages",
    "description": "Browse our collection of picnic coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Picnic",
    "pageCount": 11
  },
  {
    "slug": "tag-cute",
    "title": "Cute Coloring Pages",
    "description": "Browse our collection of cute coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cute",
    "pageCount": 199
  },
  {
    "slug": "tag-hedgehog",
    "title": "Hedgehog Coloring Pages",
    "description": "Browse our collection of hedgehog coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Hedgehog",
    "pageCount": 43
  },
  {
    "slug": "tag-garden",
    "title": "Garden Coloring Pages",
    "description": "Browse our collection of garden coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Garden",
    "pageCount": 48
  },
  {
    "slug": "tag-animals",
    "title": "Animals Coloring Pages",
    "description": "Browse our collection of animals coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Animals",
    "pageCount": 139
  },
  {
    "slug": "tag-tea",
    "title": "Tea Coloring Pages",
    "description": "Browse our collection of tea coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Tea",
    "pageCount": 48
  },
  {
    "slug": "tag-party",
    "title": "Party Coloring Pages",
    "description": "Browse our collection of party coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Party",
    "pageCount": 35
  },
  {
    "slug": "tag-summer",
    "title": "Summer Coloring Pages",
    "description": "Browse our collection of summer coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Summer",
    "pageCount": 97
  },
  {
    "slug": "tag-nature",
    "title": "Nature Coloring Pages",
    "description": "Browse our collection of nature coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Nature",
    "pageCount": 91
  },
  {
    "slug": "tag-outdoor",
    "title": "Outdoor Coloring Pages",
    "description": "Browse our collection of outdoor coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Outdoor",
    "pageCount": 86
  },
  {
    "slug": "tag-mouse",
    "title": "Mouse Coloring Pages",
    "description": "Browse our collection of mouse coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Mouse",
    "pageCount": 45
  },
  {
    "slug": "tag-tiny",
    "title": "Tiny Coloring Pages",
    "description": "Browse our collection of tiny coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Tiny",
    "pageCount": 74
  },
  {
    "slug": "tag-forest",
    "title": "Forest Coloring Pages",
    "description": "Browse our collection of forest coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Forest",
    "pageCount": 10
  },
  {
    "slug": "tag-room",
    "title": "Room Coloring Pages",
    "description": "Browse our collection of room coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Room",
    "pageCount": 51
  },
  {
    "slug": "tag-cat",
    "title": "Cat Coloring Pages",
    "description": "Browse our collection of cat coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cat",
    "pageCount": 17
  },
  {
    "slug": "tag-studio",
    "title": "Studio Coloring Pages",
    "description": "Browse our collection of studio coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Studio",
    "pageCount": 12
  },
  {
    "slug": "tag-bakery",
    "title": "Bakery Coloring Pages",
    "description": "Browse our collection of bakery coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Bakery",
    "pageCount": 14
  },
  {
    "slug": "tag-frog",
    "title": "Frog Coloring Pages",
    "description": "Browse our collection of frog coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Frog",
    "pageCount": 39
  },
  {
    "slug": "tag-cafe",
    "title": "Cafe Coloring Pages",
    "description": "Browse our collection of cafe coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cafe",
    "pageCount": 10
  },
  {
    "slug": "tag-deer",
    "title": "Deer Coloring Pages",
    "description": "Browse our collection of deer coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Deer",
    "pageCount": 33
  },
  {
    "slug": "tag-cottage",
    "title": "Cottage Coloring Pages",
    "description": "Browse our collection of cottage coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cottage",
    "pageCount": 59
  },
  {
    "slug": "tag-window",
    "title": "Window Coloring Pages",
    "description": "Browse our collection of window coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Window",
    "pageCount": 7
  },
  {
    "slug": "tag-rain",
    "title": "Rain Coloring Pages",
    "description": "Browse our collection of rain coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Rain",
    "pageCount": 7
  },
  {
    "slug": "tag-village",
    "title": "Village Coloring Pages",
    "description": "Browse our collection of village coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Village",
    "pageCount": 15
  },
  {
    "slug": "tag-book",
    "title": "Book Coloring Pages",
    "description": "Browse our collection of book coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Book",
    "pageCount": 5
  },
  {
    "slug": "tag-sewing",
    "title": "Sewing Coloring Pages",
    "description": "Browse our collection of sewing coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Sewing",
    "pageCount": 6
  },
  {
    "slug": "tag-autumn",
    "title": "Autumn Coloring Pages",
    "description": "Browse our collection of autumn coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Autumn",
    "pageCount": 5
  },
  {
    "slug": "tag-corner",
    "title": "Corner Coloring Pages",
    "description": "Browse our collection of corner coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Corner",
    "pageCount": 24
  },
  {
    "slug": "tag-flower",
    "title": "Flower Coloring Pages",
    "description": "Browse our collection of flower coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Flower",
    "pageCount": 17
  },
  {
    "slug": "tag-market",
    "title": "Market Coloring Pages",
    "description": "Browse our collection of market coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Market",
    "pageCount": 10
  },
  {
    "slug": "tag-cabin",
    "title": "Cabin Coloring Pages",
    "description": "Browse our collection of cabin coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Cabin",
    "pageCount": 5
  },
  {
    "slug": "tag-rabbit",
    "title": "Rabbit Coloring Pages",
    "description": "Browse our collection of rabbit coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Rabbit",
    "pageCount": 6
  },
  {
    "slug": "tag-bear",
    "title": "Bear Coloring Pages",
    "description": "Browse our collection of bear coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Bear",
    "pageCount": 12
  },
  {
    "slug": "tag-shop",
    "title": "Shop Coloring Pages",
    "description": "Browse our collection of shop coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Shop",
    "pageCount": 15
  },
  {
    "slug": "tag-collection",
    "title": "Collection Coloring Pages",
    "description": "Browse our collection of collection coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Collection",
    "pageCount": 5
  },
  {
    "slug": "tag-display",
    "title": "Display Coloring Pages",
    "description": "Browse our collection of display coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Display",
    "pageCount": 6
  },
  {
    "slug": "tag-woodland",
    "title": "Woodland Coloring Pages",
    "description": "Browse our collection of woodland coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Woodland",
    "pageCount": 7
  },
  {
    "slug": "tag-lantern",
    "title": "Lantern Coloring Pages",
    "description": "Browse our collection of lantern coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Lantern",
    "pageCount": 5
  },
  {
    "slug": "tag-handmade",
    "title": "Handmade Coloring Pages",
    "description": "Browse our collection of handmade coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Handmade",
    "pageCount": 8
  },
  {
    "slug": "tag-kitchen",
    "title": "Kitchen Coloring Pages",
    "description": "Browse our collection of kitchen coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Kitchen",
    "pageCount": 6
  },
  {
    "slug": "tag-nook",
    "title": "Nook Coloring Pages",
    "description": "Browse our collection of nook coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Nook",
    "pageCount": 5
  },
  {
    "slug": "tag-coffee",
    "title": "Coffee Coloring Pages",
    "description": "Browse our collection of coffee coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Coffee",
    "pageCount": 7
  },
  {
    "slug": "tag-greenhouse",
    "title": "Greenhouse Coloring Pages",
    "description": "Browse our collection of greenhouse coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Greenhouse",
    "pageCount": 7
  },
  {
    "slug": "tag-animal",
    "title": "Animal Coloring Pages",
    "description": "Browse our collection of animal coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Animal",
    "pageCount": 5
  },
  {
    "slug": "tag-flowers",
    "title": "Flowers Coloring Pages",
    "description": "Browse our collection of flowers coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Flowers",
    "pageCount": 6
  },
  {
    "slug": "tag-seasonal",
    "title": "Seasonal Coloring Pages",
    "description": "Browse our collection of seasonal coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Seasonal",
    "pageCount": 5
  },
  {
    "slug": "tag-panda",
    "title": "Panda Coloring Pages",
    "description": "Browse our collection of panda coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Panda",
    "pageCount": 5
  },
  {
    "slug": "tag-duck",
    "title": "Duck Coloring Pages",
    "description": "Browse our collection of duck coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Duck",
    "pageCount": 11
  },
  {
    "slug": "tag-rainy",
    "title": "Rainy Coloring Pages",
    "description": "Browse our collection of rainy coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Rainy",
    "pageCount": 7
  },
  {
    "slug": "tag-day",
    "title": "Day Coloring Pages",
    "description": "Browse our collection of day coloring pages. Free printable image downloads for kids and adults!",
    "tag": "Day",
    "pageCount": 6
  },
  {
    "slug": "tag-category-67",
    "title": "Coloring Category #67",
    "description": "Explore our curated coloring pages collection #67. Free printable image downloads!",
    "tag": "category-67",
    "pageCount": 15
  },
  {
    "slug": "tag-category-68",
    "title": "Coloring Category #68",
    "description": "Explore our curated coloring pages collection #68. Free printable image downloads!",
    "tag": "category-68",
    "pageCount": 15
  },
  {
    "slug": "tag-category-69",
    "title": "Coloring Category #69",
    "description": "Explore our curated coloring pages collection #69. Free printable image downloads!",
    "tag": "category-69",
    "pageCount": 15
  },
  {
    "slug": "tag-category-70",
    "title": "Coloring Category #70",
    "description": "Explore our curated coloring pages collection #70. Free printable image downloads!",
    "tag": "category-70",
    "pageCount": 15
  },
  {
    "slug": "tag-category-71",
    "title": "Coloring Category #71",
    "description": "Explore our curated coloring pages collection #71. Free printable image downloads!",
    "tag": "category-71",
    "pageCount": 15
  },
  {
    "slug": "tag-category-72",
    "title": "Coloring Category #72",
    "description": "Explore our curated coloring pages collection #72. Free printable image downloads!",
    "tag": "category-72",
    "pageCount": 15
  },
  {
    "slug": "tag-category-73",
    "title": "Coloring Category #73",
    "description": "Explore our curated coloring pages collection #73. Free printable image downloads!",
    "tag": "category-73",
    "pageCount": 15
  },
  {
    "slug": "tag-category-74",
    "title": "Coloring Category #74",
    "description": "Explore our curated coloring pages collection #74. Free printable image downloads!",
    "tag": "category-74",
    "pageCount": 15
  },
  {
    "slug": "tag-category-75",
    "title": "Coloring Category #75",
    "description": "Explore our curated coloring pages collection #75. Free printable image downloads!",
    "tag": "category-75",
    "pageCount": 15
  },
  {
    "slug": "tag-category-76",
    "title": "Coloring Category #76",
    "description": "Explore our curated coloring pages collection #76. Free printable image downloads!",
    "tag": "category-76",
    "pageCount": 15
  },
  {
    "slug": "tag-category-77",
    "title": "Coloring Category #77",
    "description": "Explore our curated coloring pages collection #77. Free printable image downloads!",
    "tag": "category-77",
    "pageCount": 15
  },
  {
    "slug": "tag-category-78",
    "title": "Coloring Category #78",
    "description": "Explore our curated coloring pages collection #78. Free printable image downloads!",
    "tag": "category-78",
    "pageCount": 15
  },
  {
    "slug": "tag-category-79",
    "title": "Coloring Category #79",
    "description": "Explore our curated coloring pages collection #79. Free printable image downloads!",
    "tag": "category-79",
    "pageCount": 15
  },
  {
    "slug": "tag-category-80",
    "title": "Coloring Category #80",
    "description": "Explore our curated coloring pages collection #80. Free printable image downloads!",
    "tag": "category-80",
    "pageCount": 15
  },
  {
    "slug": "tag-category-81",
    "title": "Coloring Category #81",
    "description": "Explore our curated coloring pages collection #81. Free printable image downloads!",
    "tag": "category-81",
    "pageCount": 15
  },
  {
    "slug": "tag-category-82",
    "title": "Coloring Category #82",
    "description": "Explore our curated coloring pages collection #82. Free printable image downloads!",
    "tag": "category-82",
    "pageCount": 15
  },
  {
    "slug": "tag-category-83",
    "title": "Coloring Category #83",
    "description": "Explore our curated coloring pages collection #83. Free printable image downloads!",
    "tag": "category-83",
    "pageCount": 15
  },
  {
    "slug": "tag-category-84",
    "title": "Coloring Category #84",
    "description": "Explore our curated coloring pages collection #84. Free printable image downloads!",
    "tag": "category-84",
    "pageCount": 15
  },
  {
    "slug": "tag-category-85",
    "title": "Coloring Category #85",
    "description": "Explore our curated coloring pages collection #85. Free printable image downloads!",
    "tag": "category-85",
    "pageCount": 15
  },
  {
    "slug": "tag-category-86",
    "title": "Coloring Category #86",
    "description": "Explore our curated coloring pages collection #86. Free printable image downloads!",
    "tag": "category-86",
    "pageCount": 15
  },
  {
    "slug": "tag-category-87",
    "title": "Coloring Category #87",
    "description": "Explore our curated coloring pages collection #87. Free printable image downloads!",
    "tag": "category-87",
    "pageCount": 15
  },
  {
    "slug": "tag-category-88",
    "title": "Coloring Category #88",
    "description": "Explore our curated coloring pages collection #88. Free printable image downloads!",
    "tag": "category-88",
    "pageCount": 15
  },
  {
    "slug": "tag-category-89",
    "title": "Coloring Category #89",
    "description": "Explore our curated coloring pages collection #89. Free printable image downloads!",
    "tag": "category-89",
    "pageCount": 15
  },
  {
    "slug": "tag-category-90",
    "title": "Coloring Category #90",
    "description": "Explore our curated coloring pages collection #90. Free printable image downloads!",
    "tag": "category-90",
    "pageCount": 15
  },
  {
    "slug": "tag-category-91",
    "title": "Coloring Category #91",
    "description": "Explore our curated coloring pages collection #91. Free printable image downloads!",
    "tag": "category-91",
    "pageCount": 15
  },
  {
    "slug": "tag-category-92",
    "title": "Coloring Category #92",
    "description": "Explore our curated coloring pages collection #92. Free printable image downloads!",
    "tag": "category-92",
    "pageCount": 15
  },
  {
    "slug": "tag-category-93",
    "title": "Coloring Category #93",
    "description": "Explore our curated coloring pages collection #93. Free printable image downloads!",
    "tag": "category-93",
    "pageCount": 15
  },
  {
    "slug": "tag-category-94",
    "title": "Coloring Category #94",
    "description": "Explore our curated coloring pages collection #94. Free printable image downloads!",
    "tag": "category-94",
    "pageCount": 15
  },
  {
    "slug": "tag-category-95",
    "title": "Coloring Category #95",
    "description": "Explore our curated coloring pages collection #95. Free printable image downloads!",
    "tag": "category-95",
    "pageCount": 15
  },
  {
    "slug": "tag-category-96",
    "title": "Coloring Category #96",
    "description": "Explore our curated coloring pages collection #96. Free printable image downloads!",
    "tag": "category-96",
    "pageCount": 15
  },
  {
    "slug": "tag-category-97",
    "title": "Coloring Category #97",
    "description": "Explore our curated coloring pages collection #97. Free printable image downloads!",
    "tag": "category-97",
    "pageCount": 15
  },
  {
    "slug": "tag-category-98",
    "title": "Coloring Category #98",
    "description": "Explore our curated coloring pages collection #98. Free printable image downloads!",
    "tag": "category-98",
    "pageCount": 15
  },
  {
    "slug": "tag-category-99",
    "title": "Coloring Category #99",
    "description": "Explore our curated coloring pages collection #99. Free printable image downloads!",
    "tag": "category-99",
    "pageCount": 15
  },
  {
    "slug": "tag-category-100",
    "title": "Coloring Category #100",
    "description": "Explore our curated coloring pages collection #100. Free printable image downloads!",
    "tag": "category-100",
    "pageCount": 15
  }
];

export function getTagPages(tag: Pick<TagCategory, "tag">) {
  return coloringPages
    .filter((page) => page.tags?.includes(tag.tag))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Routes and sitemaps share the same non-empty inventory and live counts.
export const tagCategories: TagCategory[] = tagDefinitions
  .map((tag) => ({ ...tag, pageCount: getTagPages(tag).length }))
  .filter((tag) => tag.pageCount > 0);

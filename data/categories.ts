import { getCategoryPages } from "@/lib/categoryTaxonomy";
import { indexableWordSearches as wordSearches } from "@/lib/wordSearchCatalog";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  emoji: string;
  imageUrl: string;
  count: number;
}

const categoryDefinitions: Omit<Category, "count">[] = [
  {
    id: "word-search",
    name: "Word Search",
    slug: "word-search",
    description: "Free printable word search puzzles featuring adorable animals — fun educational activities for kids",
    color: "#D4F0E8",
    emoji: "🔍",
    imageUrl: "/images/coloring/10_duck_family_lakeside_cottage.webp",
  },
  {
    id: "cute-animals",
    name: "Cute Animals",
    slug: "cute-animals",
    description: "Adorable animal friends in charming everyday scenes — free to download and print",
    color: "#FADADD",
    emoji: "🐱",
    imageUrl: "/images/coloring/5_Cute_bunny_picnic_meadow_color.webp",
  },
  {
    id: "tiny-animal-worlds",
    name: "Tiny Animal Worlds",
    slug: "tiny-animal-worlds",
    description: "Miniature village scenes with adorable animals in cozy tiny homes",
    color: "#FFF4D2",
    emoji: "🐭",
    imageUrl: "/images/coloring/48_Cute_frog_mushroom_village_col.webp",
  },
  {
    id: "cottagecore-coloring",
    name: "Cottagecore Coloring",
    slug: "cottagecore-coloring",
    description: "Charming cottages, flower gardens, and countryside living scenes",
    color: "#FFF4D2",
    emoji: "🏡",
    imageUrl: "/images/coloring/28_Cute_bunny_cottage_coloring_pa.webp",
  },
  {
    id: "rainy-day-coloring",
    name: "Rainy Day Coloring",
    slug: "rainy-day-coloring",
    description: "Cozy rainy window scenes and indoor comfort coloring pages",
    color: "#C5E0F0",
    emoji: "🌧️",
    imageUrl: "/images/coloring/43_Cute_cat_rain_window_coloring_.webp",
  },
  {
    id: "fantasy-coloring",
    name: "Fantasy Coloring",
    slug: "fantasy-coloring",
    description: "Magical creatures, enchanted forests, and fairy tale worlds to color",
    color: "#E8D5F5",
    emoji: "🦄",
    imageUrl: "/images/coloring/33_Cute_unicorn_fairy_forest_colo.webp",
  },
  {
    id: "seasonal-coloring",
    name: "Seasonal Coloring",
    slug: "seasonal-coloring",
    description: "Winter cabins, autumn scenes, spring gardens, and summer picnics",
    color: "#FFE5D0",
    emoji: "🍂",
    imageUrl: "/images/coloring/35_Cute_bear_winter_cabin_colorin.webp",
  },
  {
    id: "food-bakery",
    name: "Food & Bakery",
    slug: "food-bakery",
    description: "Cozy bakeries, sweet shops, and delicious food-themed coloring pages",
    color: "#FFB5C2",
    emoji: "🥐",
    imageUrl: "/images/coloring/8_Cute_cat_cupcake_bakery_colori.webp",
  },
  {
    id: "coffee-shop-scenes",
    name: "Coffee Shop Scenes",
    slug: "coffee-shop-scenes",
    description: "Warm cafes, tea rooms, and cozy coffee shop coloring pages",
    color: "#D4C5B0",
    emoji: "☕",
    imageUrl: "/images/coloring/30_cat_cafe_with_books_and_flower.webp",
  },
  {
    id: "bookstore-coloring",
    name: "Bookstore Coloring",
    slug: "bookstore-coloring",
    description: "Magical libraries, cozy bookshops, and reading nook scenes",
    color: "#FFF4D2",
    emoji: "📚",
    imageUrl: "/images/coloring/36_Cute_hamster_bookstore_colorin.webp",
  },
  {
    id: "garden-coloring",
    name: "Garden Coloring",
    slug: "garden-coloring",
    description: "Flower gardens, greenhouses, and botanical coloring pages",
    color: "#D4F0E8",
    emoji: "🌷",
    imageUrl: "/images/coloring/35_Cute_cat_greenhouse_coloring_p.webp",
  },
  {
    id: "christmas-coloring",
    name: "Christmas Coloring",
    slug: "christmas-coloring",
    description: "Festive holiday scenes, winter wonderlands, and cozy Christmas pages",
    color: "#FFD4D4",
    emoji: "🎄",
    imageUrl: "/images/coloring/34_Cute_penguin_winter_wonderland.webp",
  },
  {
    id: "halloween-coloring",
    name: "Halloween Coloring",
    slug: "halloween-coloring",
    description: "Spooky cute Halloween scenes with pumpkins, ghosts, and autumn fun",
    color: "#FFE5D0",
    emoji: "🎃",
    imageUrl: "/images/coloring/29_Cute_hedgehog_pumpkin_farm_col.webp",
  },
  {
    id: "village-life",
    name: "Village Life",
    slug: "village-life",
    description: "Cozy village streets, markets, and community gathering scenes",
    color: "#FFF4D2",
    emoji: "🏘️",
    imageUrl: "/images/coloring/27_Cute_squirrel_village_square_c.webp",
  },
  {
    id: "reading-coloring",
    name: "Reading & Relaxing",
    slug: "reading-coloring",
    description: "Quiet reading corners, cozy blankets, and peaceful coloring moments",
    color: "#E8D5F5",
    emoji: "📖",
    imageUrl: "/images/coloring/28_Cute_bear_reading_nook_colorin.webp",
  },
  {
    id: "tea-party-scenes",
    name: "Tea Party Scenes",
    slug: "tea-party-scenes",
    description: "Elegant tea parties with adorable animal hosts and sweet treats",
    color: "#FFB5C2",
    emoji: "🫖",
    imageUrl: "/images/coloring/51_Cute_mouse_tea_garden_coloring.webp",
  },
];

// Shared by navigation, static params and sitemap: publish only real collections.
export const categories: Category[] = categoryDefinitions
  .map(category => ({ ...category, count: category.slug === "word-search"
    ? wordSearches.length : getCategoryPages(category.slug).length }))
  .filter(category => category.count > 0);

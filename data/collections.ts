import { indexableColoringPages as coloringPages } from "@/lib/coloringCatalog";

export interface Collection {
  slug: string;
  title: string;
  description: string;
  theme: string;
  type: string;
  pageCount: number;
}

const collectionDefinitions: Collection[] = [
  {
    "slug": "cute-fox-collection",
    "title": "Cute Fox Coloring Collection",
    "description": "Explore our complete collection of cute fox coloring pages! Free printable image downloads.",
    "theme": "fox",
    "type": "animal",
    "pageCount": 82
  },
  {
    "slug": "cute-bunny-collection",
    "title": "Cute Bunny Coloring Collection",
    "description": "Explore our complete collection of cute bunny coloring pages! Free printable image downloads.",
    "theme": "bunny",
    "type": "animal",
    "pageCount": 85
  },
  {
    "slug": "cute-rabbit-collection",
    "title": "Cute Rabbit Coloring Collection",
    "description": "Explore our complete collection of cute rabbit coloring pages! Free printable image downloads.",
    "theme": "rabbit",
    "type": "animal",
    "pageCount": 13
  },
  {
    "slug": "cute-deer-collection",
    "title": "Cute Deer Coloring Collection",
    "description": "Explore our complete collection of cute deer coloring pages! Free printable image downloads.",
    "theme": "deer",
    "type": "animal",
    "pageCount": 34
  },
  {
    "slug": "cute-hedgehog-collection",
    "title": "Cute Hedgehog Coloring Collection",
    "description": "Explore our complete collection of cute hedgehog coloring pages! Free printable image downloads.",
    "theme": "hedgehog",
    "type": "animal",
    "pageCount": 76
  },
  {
    "slug": "cute-mouse-collection",
    "title": "Cute Mouse Coloring Collection",
    "description": "Explore our complete collection of cute mouse coloring pages! Free printable image downloads.",
    "theme": "mouse",
    "type": "animal",
    "pageCount": 80
  },
  {
    "slug": "cute-cat-collection",
    "title": "Cute Cat Coloring Collection",
    "description": "Explore our complete collection of cute cat coloring pages! Free printable image downloads.",
    "theme": "cat",
    "type": "animal",
    "pageCount": 47
  },
  {
    "slug": "cute-bear-collection",
    "title": "Cute Bear Coloring Collection",
    "description": "Explore our complete collection of cute bear coloring pages! Free printable image downloads.",
    "theme": "bear",
    "type": "animal",
    "pageCount": 75
  },
  {
    "slug": "cute-frog-collection",
    "title": "Cute Frog Coloring Collection",
    "description": "Explore our complete collection of cute frog coloring pages! Free printable image downloads.",
    "theme": "frog",
    "type": "animal",
    "pageCount": 73
  },
  {
    "slug": "cute-hamster-collection",
    "title": "Cute Hamster Coloring Collection",
    "description": "Explore our complete collection of cute hamster coloring pages! Free printable image downloads.",
    "theme": "hamster",
    "type": "animal",
    "pageCount": 25
  },
  {
    "slug": "cute-squirrel-collection",
    "title": "Cute Squirrel Coloring Collection",
    "description": "Explore our complete collection of cute squirrel coloring pages! Free printable image downloads.",
    "theme": "squirrel",
    "type": "animal",
    "pageCount": 44
  },
  {
    "slug": "cute-raccoon-collection",
    "title": "Cute Raccoon Coloring Collection",
    "description": "Explore our complete collection of cute raccoon coloring pages! Free printable image downloads.",
    "theme": "raccoon",
    "type": "animal",
    "pageCount": 10
  },
  {
    "slug": "cute-otter-collection",
    "title": "Cute Otter Coloring Collection",
    "description": "Explore our complete collection of cute otter coloring pages! Free printable image downloads.",
    "theme": "otter",
    "type": "animal",
    "pageCount": 35
  },
  {
    "slug": "cute-ferret-collection",
    "title": "Cute Ferret Coloring Collection",
    "description": "Explore our complete collection of cute ferret coloring pages! Free printable image downloads.",
    "theme": "ferret",
    "type": "animal",
    "pageCount": 4
  },
  {
    "slug": "cute-mole-collection",
    "title": "Cute Mole Coloring Collection",
    "description": "Explore our complete collection of cute mole coloring pages! Free printable image downloads.",
    "theme": "mole",
    "type": "animal",
    "pageCount": 5
  },
  {
    "slug": "cute-chinchilla-collection",
    "title": "Cute Chinchilla Coloring Collection",
    "description": "Explore our complete collection of cute chinchilla coloring pages! Free printable image downloads.",
    "theme": "chinchilla",
    "type": "animal",
    "pageCount": 5
  },
  {
    "slug": "cute-duck-collection",
    "title": "Cute Duck Coloring Collection",
    "description": "Explore our complete collection of cute duck coloring pages! Free printable image downloads.",
    "theme": "duck",
    "type": "animal",
    "pageCount": 14
  },
  {
    "slug": "cute-owl-collection",
    "title": "Cute Owl Coloring Collection",
    "description": "Explore our complete collection of cute owl coloring pages! Free printable image downloads.",
    "theme": "owl",
    "type": "animal",
    "pageCount": 4
  },
  {
    "slug": "cute-panda-collection",
    "title": "Cute Panda Coloring Collection",
    "description": "Explore our complete collection of cute panda coloring pages! Free printable image downloads.",
    "theme": "panda",
    "type": "animal",
    "pageCount": 5
  },
  {
    "slug": "cute-dragon-collection",
    "title": "Cute Dragon Coloring Collection",
    "description": "Explore our complete collection of cute dragon coloring pages! Free printable image downloads.",
    "theme": "dragon",
    "type": "animal",
    "pageCount": 5
  },
  {
    "slug": "cute-unicorn-collection",
    "title": "Cute Unicorn Coloring Collection",
    "description": "Explore our complete collection of cute unicorn coloring pages! Free printable image downloads.",
    "theme": "unicorn",
    "type": "animal",
    "pageCount": 3
  },
  {
    "slug": "tea-party-collection",
    "title": "Tea Party Coloring Collection",
    "description": "Discover our tea party and teatime scenes coloring pages! Free printable image downloads.",
    "theme": "tea",
    "type": "theme",
    "pageCount": 56
  },
  {
    "slug": "garden-coloring-collection",
    "title": "Garden Coloring Collection",
    "description": "Discover our garden and flower scenes coloring pages! Free printable image downloads.",
    "theme": "garden",
    "type": "theme",
    "pageCount": 65
  },
  {
    "slug": "bakery-coloring-collection",
    "title": "Bakery Coloring Collection",
    "description": "Discover our bakery and pastry scenes coloring pages! Free printable image downloads.",
    "theme": "bakery",
    "type": "theme",
    "pageCount": 28
  },
  {
    "slug": "bookstore-coloring-collection",
    "title": "Bookstore Coloring Collection",
    "description": "Discover our bookstore and library scenes coloring pages! Free printable image downloads.",
    "theme": "book",
    "type": "theme",
    "pageCount": 48
  },
  {
    "slug": "cottage-coloring-collection",
    "title": "Cottage Coloring Collection",
    "description": "Discover our cottage and countryside scenes coloring pages! Free printable image downloads.",
    "theme": "cottage",
    "type": "theme",
    "pageCount": 53
  },
  {
    "slug": "reading-coloring-collection",
    "title": "Reading Coloring Collection",
    "description": "Discover our reading and relaxation scenes coloring pages! Free printable image downloads.",
    "theme": "reading",
    "type": "theme",
    "pageCount": 47
  },
  {
    "slug": "rainy-day-collection",
    "title": "Rainy Day Coloring Collection",
    "description": "Discover our rainy day and indoor scenes coloring pages! Free printable image downloads.",
    "theme": "rain",
    "type": "theme",
    "pageCount": 29
  },
  {
    "slug": "winter-coloring-collection",
    "title": "Winter Coloring Collection",
    "description": "Discover our winter and snowy scenes coloring pages! Free printable image downloads.",
    "theme": "winter",
    "type": "theme",
    "pageCount": 9
  },
  {
    "slug": "summer-coloring-collection",
    "title": "Summer Coloring Collection",
    "description": "Discover our summer and outdoor scenes coloring pages! Free printable image downloads.",
    "theme": "summer",
    "type": "theme",
    "pageCount": 52
  },
  {
    "slug": "camping-coloring-collection",
    "title": "Camping Coloring Collection",
    "description": "Discover our camping and adventure scenes coloring pages! Free printable image downloads.",
    "theme": "camp",
    "type": "theme",
    "pageCount": 24
  },
  {
    "slug": "flower-coloring-collection",
    "title": "Flower Coloring Collection",
    "description": "Discover our flower and meadow scenes coloring pages! Free printable image downloads.",
    "theme": "flower",
    "type": "theme",
    "pageCount": 72
  },
  {
    "slug": "greenhouse-coloring-collection",
    "title": "Greenhouse Coloring Collection",
    "description": "Discover our greenhouse and plant scenes coloring pages! Free printable image downloads.",
    "theme": "greenhouse",
    "type": "theme",
    "pageCount": 13
  },
  {
    "slug": "picnic-coloring-collection",
    "title": "Picnic Coloring Collection",
    "description": "Discover our picnic and outdoor dining scenes coloring pages! Free printable image downloads.",
    "theme": "picnic",
    "type": "theme",
    "pageCount": 36
  },
  {
    "slug": "forest-coloring-collection",
    "title": "Forest Coloring Collection",
    "description": "Discover our forest and woodland scenes coloring pages! Free printable image downloads.",
    "theme": "forest",
    "type": "theme",
    "pageCount": 65
  },
  {
    "slug": "village-coloring-collection",
    "title": "Village Coloring Collection",
    "description": "Discover our village and community scenes coloring pages! Free printable image downloads.",
    "theme": "village",
    "type": "theme",
    "pageCount": 30
  },
  {
    "slug": "cozy-home-collection",
    "title": "Cozy Home Coloring Collection",
    "description": "Discover our cozy home interior scenes coloring pages! Free printable image downloads.",
    "theme": "cozy",
    "type": "theme",
    "pageCount": 254
  },
  {
    "slug": "lantern-coloring-collection",
    "title": "Lantern Festival Coloring Collection",
    "description": "Discover our lantern and evening scenes coloring pages! Free printable image downloads.",
    "theme": "lantern",
    "type": "theme",
    "pageCount": 18
  },
  {
    "slug": "stargazing-coloring-collection",
    "title": "Stargazing Coloring Collection",
    "description": "Discover our stargazing and night scenes coloring pages! Free printable image downloads.",
    "theme": "star",
    "type": "theme",
    "pageCount": 8
  },
  {
    "slug": "baking-coloring-collection",
    "title": "Baking Coloring Collection",
    "description": "Discover our baking and kitchen scenes coloring pages! Free printable image downloads.",
    "theme": "baking",
    "type": "theme",
    "pageCount": 26
  },
  {
    "slug": "crafting-coloring-collection",
    "title": "Crafting Coloring Collection",
    "description": "Discover our crafting and hobby scenes coloring pages! Free printable image downloads.",
    "theme": "craft",
    "type": "theme",
    "pageCount": 7
  },
  {
    "slug": "meadow-coloring-collection",
    "title": "Meadow Coloring Collection",
    "description": "Discover our meadow themed coloring pages! Free printable image downloads.",
    "theme": "meadow",
    "type": "theme",
    "pageCount": 14
  },
  {
    "slug": "butterfly-coloring-collection",
    "title": "Butterfly Coloring Collection",
    "description": "Discover our butterfly themed coloring pages! Free printable image downloads.",
    "theme": "butterfly",
    "type": "theme",
    "pageCount": 5
  },
  {
    "slug": "strawberry-coloring-collection",
    "title": "Strawberry Coloring Collection",
    "description": "Discover our strawberry themed coloring pages! Free printable image downloads.",
    "theme": "strawberry",
    "type": "theme",
    "pageCount": 5
  },
  {
    "slug": "mushroom-coloring-collection",
    "title": "Mushroom Coloring Collection",
    "description": "Discover our mushroom themed coloring pages! Free printable image downloads.",
    "theme": "mushroom",
    "type": "theme",
    "pageCount": 14
  },
  {
    "slug": "swing-coloring-collection",
    "title": "Swing Coloring Collection",
    "description": "Discover our swing themed coloring pages! Free printable image downloads.",
    "theme": "swing",
    "type": "theme",
    "pageCount": 5
  },
  {
    "slug": "hammock-coloring-collection",
    "title": "Hammock Coloring Collection",
    "description": "Discover our hammock themed coloring pages! Free printable image downloads.",
    "theme": "hammock",
    "type": "theme",
    "pageCount": 5
  },
  {
    "slug": "porch-coloring-collection",
    "title": "Porch Coloring Collection",
    "description": "Discover our porch themed coloring pages! Free printable image downloads.",
    "theme": "porch",
    "type": "theme",
    "pageCount": 7
  },
  {
    "slug": "candle-coloring-collection",
    "title": "Candle Coloring Collection",
    "description": "Discover our candle themed coloring pages! Free printable image downloads.",
    "theme": "candle",
    "type": "theme",
    "pageCount": 6
  },
  {
    "slug": "blanket-coloring-collection",
    "title": "Blanket Coloring Collection",
    "description": "Discover our blanket themed coloring pages! Free printable image downloads.",
    "theme": "blanket",
    "type": "theme",
    "pageCount": 8
  },
  {
    "slug": "market-coloring-collection",
    "title": "Market Coloring Collection",
    "description": "Discover our market themed coloring pages! Free printable image downloads.",
    "theme": "market",
    "type": "theme",
    "pageCount": 18
  },
  {
    "slug": "shop-coloring-collection",
    "title": "Shop Coloring Collection",
    "description": "Discover our shop themed coloring pages! Free printable image downloads.",
    "theme": "shop",
    "type": "theme",
    "pageCount": 35
  },
  {
    "slug": "festival-coloring-collection",
    "title": "Festival Coloring Collection",
    "description": "Discover our festival themed coloring pages! Free printable image downloads.",
    "theme": "festival",
    "type": "theme",
    "pageCount": 8
  },
  {
    "slug": "kitchen-coloring-collection",
    "title": "Kitchen Coloring Collection",
    "description": "Discover our kitchen themed coloring pages! Free printable image downloads.",
    "theme": "kitchen",
    "type": "theme",
    "pageCount": 9
  },
  {
    "slug": "bedroom-coloring-collection",
    "title": "Bedroom Coloring Collection",
    "description": "Discover our bedroom themed coloring pages! Free printable image downloads.",
    "theme": "bedroom",
    "type": "theme",
    "pageCount": 5
  },
  {
    "slug": "curated-collection-56",
    "title": "Curated Coloring Collection #56",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "hidden-forest-observatory",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-57",
    "title": "Curated Coloring Collection #57",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "little-hamster-operating",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-58",
    "title": "Curated Coloring Collection #58",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-bunny-flying",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-59",
    "title": "Curated Coloring Collection #59",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-otter-steering",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-60",
    "title": "Curated Coloring Collection #60",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "herb-garden-rabbi",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-61",
    "title": "Curated Coloring Collection #61",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-music-listening",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-62",
    "title": "Curated Coloring Collection #62",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "village-festival",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-63",
    "title": "Curated Coloring Collection #63",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "bold-easy-strawberry",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-64",
    "title": "Curated Coloring Collection #64",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-firewood-storage",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-65",
    "title": "Curated Coloring Collection #65",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-otter-sailing",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-66",
    "title": "Curated Coloring Collection #66",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-cat-flying",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-67",
    "title": "Curated Coloring Collection #67",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "harvest-squirrel-farm",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-68",
    "title": "Curated Coloring Collection #68",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "mouse-tea-picnic",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-69",
    "title": "Curated Coloring Collection #69",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cute-animal-fantasy",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-70",
    "title": "Curated Coloring Collection #70",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "mouse-picnic-tea",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-71",
    "title": "Curated Coloring Collection #71",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "mystery-woodland-path",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-72",
    "title": "Curated Coloring Collection #72",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-pressed-flower",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-73",
    "title": "Curated Coloring Collection #73",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-lakeside-story",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-74",
    "title": "Curated Coloring Collection #74",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-frog-living",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-75",
    "title": "Curated Coloring Collection #75",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-frog-delivering",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-76",
    "title": "Curated Coloring Collection #76",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "hedgehog-rainy-garden",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-77",
    "title": "Curated Coloring Collection #77",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "hedgehog-strawberry-farm",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-78",
    "title": "Curated Coloring Collection #78",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-rabbit-operating",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-79",
    "title": "Curated Coloring Collection #79",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-hamster-driving",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-80",
    "title": "Curated Coloring Collection #80",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-mouse-running",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-81",
    "title": "Curated Coloring Collection #81",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-ferret-discovering",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-82",
    "title": "Curated Coloring Collection #82",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-backyard-watermelon",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-83",
    "title": "Curated Coloring Collection #83",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "evening-study-desk",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-84",
    "title": "Curated Coloring Collection #84",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-forest-camp",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-85",
    "title": "Curated Coloring Collection #85",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cute-fox-candle",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-86",
    "title": "Curated Coloring Collection #86",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-mushroom-village",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-87",
    "title": "Curated Coloring Collection #87",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-squirrel-operating",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-88",
    "title": "Curated Coloring Collection #88",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "bunny-painting-flowers",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-89",
    "title": "Curated Coloring Collection #89",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "hidden-woodland-ferry",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-90",
    "title": "Curated Coloring Collection #90",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-summer-outdoor",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-91",
    "title": "Curated Coloring Collection #91",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "bold-easy-giant",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-92",
    "title": "Curated Coloring Collection #92",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "bold-easy-leaf",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-93",
    "title": "Curated Coloring Collection #93",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-forest-cabin",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-94",
    "title": "Curated Coloring Collection #94",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "tiny-frog-selling",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-95",
    "title": "Curated Coloring Collection #95",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "bunny-reading-in",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-96",
    "title": "Curated Coloring Collection #96",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "mystery-woodland-landmark",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-97",
    "title": "Curated Coloring Collection #97",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "valentine-bunny-bakery",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-98",
    "title": "Curated Coloring Collection #98",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "mystery-woodland-passageway",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-99",
    "title": "Curated Coloring Collection #99",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cute-deer-browsing",
    "type": "curated",
    "pageCount": 10
  },
  {
    "slug": "curated-collection-100",
    "title": "Curated Coloring Collection #100",
    "description": "A hand-picked collection of our best free printable coloring pages. Download and print instantly!",
    "theme": "cozy-woodland-hobby",
    "type": "curated",
    "pageCount": 10
  }
];

export function getCollectionPages(collection: Pick<Collection, "theme">) {
  return coloringPages
    .filter((page) => page.slug.includes(collection.theme))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Individually reviewed in AdSense round one: numbered collections with only
// keyword matches and the same generic introduction, not independent curation.
// Keep this explicit: a small, genuinely curated collection is not excluded
// solely because it has fewer than four resources.
const reviewedThinCollectionSlugs = new Set([
  "curated-collection-56",
  "curated-collection-57",
  "curated-collection-58",
  "curated-collection-59",
  "curated-collection-60",
  "curated-collection-61",
  "curated-collection-63",
  "curated-collection-64",
  "curated-collection-65",
  "curated-collection-66",
  "curated-collection-67",
  "curated-collection-68",
  "curated-collection-69",
  "curated-collection-70",
  "curated-collection-71",
  "curated-collection-72",
  "curated-collection-73",
  "curated-collection-76",
  "curated-collection-77",
  "curated-collection-78",
  "curated-collection-81",
  "curated-collection-82",
  "curated-collection-83",
  "curated-collection-84",
  "curated-collection-85",
  "curated-collection-86",
  "curated-collection-87",
  "curated-collection-88",
  "curated-collection-89",
  "curated-collection-91",
  "curated-collection-92",
  "curated-collection-93",
  "curated-collection-94",
  "curated-collection-95",
  "curated-collection-96",
  "curated-collection-97",
  "curated-collection-98",
  "curated-collection-99",
  "curated-collection-100",
]);

// All consumers (routes, directories and sitemap) use the same live inventory.
export const collections: Collection[] = collectionDefinitions
  .map((collection) => ({
    ...collection,
    pageCount: getCollectionPages(collection).length,
  }))
  .filter((collection) =>
    collection.pageCount > 0 &&
    !(collection.pageCount < 4 && reviewedThinCollectionSlugs.has(collection.slug))
  );

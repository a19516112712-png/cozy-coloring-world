export interface ColorSwatch {
  name: string;
  hex: string;
  use: string;
}

export interface ColoringPaletteGuide {
  themeName: string;
  mood: string;
  swatches: ColorSwatch[];
  shadingTip: string;
}

const palettes: Record<string, ColoringPaletteGuide> = {
  bakery: {
    themeName: "Warm Patisserie & Bakery Palette",
    mood: "Golden crusts, pastel frosting, and cozy kitchen warmth",
    swatches: [
      { name: "Golden Crust", hex: "#D99B52", use: "Bread loaves, croissants, pie edges, and wooden counters" },
      { name: "Strawberry Icing", hex: "#F2A7B5", use: "Cupcake frosting, ribbon ties, and pastry boxes" },
      { name: "Vanilla Cream", hex: "#FFF3D6", use: "Aprons, cream fillings, and soft background highlights" },
      { name: "Cinnamon Bark", hex: "#8B5A3C", use: "Warm shadows under shelves, baskets, and animal fur accents" },
    ],
    shadingTip: "Layer light ochre first on baked goods, then add cinnamon brown along the lower curves to create a freshly toasted glow.",
  },
  garden: {
    themeName: "Botanical Greenhouse & Meadow Palette",
    mood: "Sun-dappled leaves, terracotta pots, and soft spring petals",
    swatches: [
      { name: "Sage Leaf", hex: "#88B083", use: "Background foliage, trailing vines, and grassy hills" },
      { name: "Terracotta Clay", hex: "#C96F4B", use: "Flowerpots, brick pathways, and garden roofs" },
      { name: "Buttercup Bloom", hex: "#F7D469", use: "Sunlit flower centers, watering cans, and warm light rays" },
      { name: "Blossom Rose", hex: "#E58B9A", use: "Focal flower petals, butterflies, and decorative ribbons" },
    ],
    shadingTip: "Mix two shades of green—yellow-green on top edges and deeper olive underneath—so layered leaves stand out cleanly.",
  },
  bookstore: {
    themeName: "Cozy Library & Reading Nook Palette",
    mood: "Warm lamplight, mahogany shelves, and jewel-toned book spines",
    swatches: [
      { name: "Walnut Wood", hex: "#7C5238", use: "Bookshelves, floorboards, reading chairs, and picture frames" },
      { name: "Amber Lamp Glow", hex: "#F4C56A", use: "Lampshades, candle flames, and warm halos on nearby pages" },
      { name: "Forest Cloth", hex: "#4D7C6F", use: "Hardcover book spines, cozy rugs, and velvet cushions" },
      { name: "Burgundy Binding", hex: "#9E4758", use: "Accent books, bookmarks, teacups, and knitted throws" },
    ],
    shadingTip: "Leave tiny white slivers along glass panes and lamp rims to make warm indoor light feel genuinely luminous.",
  },
  rainy: {
    themeName: "Rainy Window & Indoor Comfort Palette",
    mood: "Cool misty blues outside paired with toasted indoor warmth",
    swatches: [
      { name: "Raincloud Blue", hex: "#8BAAC4", use: "Window sky, raindrops, umbrellas, and distant silhouettes" },
      { name: "Warm Cocoa", hex: "#8C5D47", use: "Steaming mugs, wooden window sills, and furniture" },
      { name: "Honey Glow", hex: "#F3C978", use: "Indoor lamps, cozy blankets, and soft firelight accents" },
      { name: "Soft Lavender", hex: "#B9A7D6", use: "Pajamas, pillows, curtains, and gentle evening shadows" },
    ],
    shadingTip: "Contrast cool blue-gray tones outside the window with warm honey and cocoa indoors to make the scene feel extra cozy.",
  },
  tea: {
    themeName: "Storybook Tea Party Palette",
    mood: "Porcelain pastels, floral teapots, and garden afternoon charm",
    swatches: [
      { name: "Porcelain Mint", hex: "#A7D7C5", use: "Teapots, saucers, tablecloths, and decorative china" },
      { name: "Peony Pink", hex: "#F09CAE", use: "Teacup roses, macarons, bows, and floral garlands" },
      { name: "Chamomile Gold", hex: "#E8BC5A", use: "Teapot trim, honey jars, scones, and spoon handles" },
      { name: "Soft Slate", hex: "#7F8B99", use: "Subtle shadows under plates and gentle shading on white linen" },
    ],
    shadingTip: "Keep porcelain surfaces light by shading only one side with pale blue-gray or mint, leaving bright white highlights for shine.",
  },
  fantasy: {
    themeName: "Enchanted Woodland & Fantasy Palette",
    mood: "Twilight purples, glowing mushrooms, and starlit whimsy",
    swatches: [
      { name: "Twilight Violet", hex: "#8C72B8", use: "Magical skies, wizard cloaks, and castle towers" },
      { name: "Starlight Gold", hex: "#F6D56E", use: "Lanterns, sparkles, crowns, and glowing windows" },
      { name: "Enchanted Teal", hex: "#5FA8A0", use: "Fairy wings, forest ponds, and mystical potions" },
      { name: "Berry Coral", hex: "#E07282", use: "Toadstool caps, dragon accents, and storybook roofs" },
    ],
    shadingTip: "Blend twilight violet into soft pink or teal around glowing objects, and add tiny white gel-pen dots for magical sparkles.",
  },
  woodland: {
    themeName: "Woodland Village & Cozy Animal Palette",
    mood: "Rustic autumn fur, mossy cottages, and storybook forest warmth",
    swatches: [
      { name: "Russet Fur", hex: "#C87344", use: "Foxes, squirrels, timber roofs, and warm animal coats" },
      { name: "Moss Green", hex: "#6F9B6E", use: "Forest canopies, cottage hills, and mossy stone paths" },
      { name: "Warm Cream", hex: "#F5E6CA", use: "Animal bellies, cottage plaster walls, and fluffy clouds" },
      { name: "Berry Rose", hex: "#D66A78", use: "Scarves, flower boxes, doors, and cheerful clothing accents" },
    ],
    shadingTip: "Use short, light pencil strokes following the direction of animal fur to give woodland characters a soft storybook texture.",
  },
};

export function getColoringPaletteGuide(page: {
  category: string;
  tags: string[];
  title: string;
}): ColoringPaletteGuide {
  const haystack = `${page.category} ${page.title} ${page.tags.join(" ")}`.toLowerCase();
  if (/(bakery|cake|pie|cupcake|cookie|bread|pastry|sweet|jam|donut|cafe|coffee)/.test(haystack)) {
    return palettes.bakery;
  }
  if (/(tea|teapot|teacup|scone)/.test(haystack)) {
    return palettes.tea;
  }
  if (/(rain|rainy|umbrella|storm|window)/.test(haystack)) {
    return palettes.rainy;
  }
  if (/(book|library|read|study|desk|lamp)/.test(haystack)) {
    return palettes.bookstore;
  }
  if (/(garden|flower|greenhouse|plant|botanical|florist|meadow|bloom)/.test(haystack)) {
    return palettes.garden;
  }
  if (/(fantasy|dragon|unicorn|fairy|magic|wizard|castle|mushroom)/.test(haystack)) {
    return palettes.fantasy;
  }
  return palettes.woodland;
}

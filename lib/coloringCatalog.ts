import coloringQualityNoindex from "@/data/coloring-quality-noindex.json";
import {
  coloringPages as sourceColoringPages,
  type ColoringPage,
} from "@/data/coloring-pages";
import { getColoringAsset } from "@/lib/coloringAssets";

export const noindexColoringSlugs = new Set<string>([
  ...coloringQualityNoindex.noindexSlugs,
  "owl-relaxing-in-a-reading-chai-1",
  "owl-cute-owl-reading-a-book-in-a",
]);

const titleOverrides: Record<string, string> = {
  "cat-bedroom-with-blankets-and": "Cat Bedroom with Blankets",
  "cute-owl-reading-a-book-in-a-c": "Cute Owl Reading a Book in a Library",
  "owl-cute-owl-reading-a-book-in-a": "Cute Owl Reading a Book in a Library",
  "owl-relaxing-in-a-reading-chai": "Owl Relaxing in a Reading Chair",
  "owl-relaxing-in-a-reading-chai-1": "Owl Relaxing in a Reading Chair",
  "cute-animal-fantasy-village-wi": "Cute Animal Village Bakery and Shops Coloring Page",
  "tiny-animal-village-cafe-stree": "Tiny Animal Village Cafe Street Coloring Page",
  "chipmunk-building-a-forest-wea": "Chipmunk Building a Forest Weather Station Coloring Page",
  "owl-cataloging-ancient-books-i": "Owl Cataloging Ancient Books in a Library Coloring Page",
  "badger-building-miniature-bird": "Badger Building Miniature Birdhouses Coloring Page",
  "turtle-reading-adventure-maps-": "Turtle Reading Adventure Maps Coloring Page",
  "duck-reading-newspapers-at-a-d": "Duck Reading a Newspaper at a Desk Coloring Page",
  "frog-carpenter-building-a-tree": "Frog Carpenter Building a Bridge Under a Tree Coloring Page",
  "mouse-preparing-afternoon-tea-": "Mouse Preparing Afternoon Tea Coloring Page",
  "mouse-enjoying-tea-and-cake-wi": "Mice Enjoying Tea and Cake Together Coloring Page",
  "owl-enjoying-a-quiet-evening-i": "Owl Enjoying a Quiet Evening in a Library Coloring Page",
  "owl-reading-in-a-peaceful-wood": "Owl Reading in a Peaceful Woodland Coloring Page",
  "owl-arranging-books-for-a-vill": "Owl Arranging Stacks of Books Coloring Page",
  "19-cute-bunny-decorating-a-flower": "Cute Bunny Decorating a Flower Stand Coloring Page",
  "10-tiny-hamster-delivering-candy-": "Tiny Hamster Delivering Candy Coloring Page",
  "11-cute-bunny-sitting-on-a-cabin-": "Cute Bunny Sitting on a Cabin Porch Coloring Page",
  "12-animal-neighbors-visiting-each": "Wildcat Neighbors Along a Village Path Coloring Page",
  "13-tiny-mountain-village-bakery-s": "Tiny Mountain Village Bakery Shop Coloring Page",
};

const descriptionOverrides: Record<string, string> = {
  "cute-owl-reading-a-book-in-a-c": "A cute owl reads a book in front of library shelves on this free printable coloring page.",
  "owl-cute-owl-reading-a-book-in-a": "This alternate page shows the same cute owl reading a book in front of library shelves.",
  "owl-relaxing-in-a-reading-chai": "A relaxed owl reads a book in a cozy armchair on this free printable coloring page.",
  "owl-relaxing-in-a-reading-chai-1": "This alternate page shows the same relaxed owl reading a book in a cozy armchair.",
  "cute-animal-fantasy-village-wi": "Adorable animal shopkeepers welcome visitors to a multi-story bakery and flower-lined village street in this free printable coloring page.",
  "tiny-animal-village-cafe-stree": "Two cozy bears enjoy drinks at outdoor bistro tables in front of a striped-awning village cafe.",
  "chipmunk-building-a-forest-wea": "A curious chipmunk checks gauges on a wooden forest weather station with an anemometer, thermometer, rain funnel, and mini solar panel.",
  "owl-cataloging-ancient-books-i": "A wise owl rests its wing beside a tall stack of classic hardcover books in front of library shelves.",
  "badger-building-miniature-bird": "A woodland badger carefully crafts five wooden miniature birdhouses surrounded by leafy forest stems.",
  "turtle-reading-adventure-maps-": "A friendly turtle studies illustrated adventure maps in this free printable cozy coloring page.",
  "duck-reading-newspapers-at-a-d": "A calm duck reads a morning newspaper beside a warm cup of tea at a wooden desk.",
  "frog-carpenter-building-a-tree": "A frog carpenter in a hard hat and overalls builds an arched wooden bridge over a gentle stream beside a tall leafy tree.",
  "mouse-preparing-afternoon-tea-": "A little mouse prepares a cozy afternoon tea spread on this free printable coloring page.",
  "mouse-enjoying-tea-and-cake-wi": "Six smiling mice gather around a round tablecloth table sharing steaming teacups, a teapot, and slices of berry layer cake.",
  "owl-enjoying-a-quiet-evening-i": "An owl reads an open book with two warm teacups on a desk in front of floor-to-ceiling library shelves.",
  "owl-reading-in-a-peaceful-wood": "An owl perches on a curved tree branch reading an open book surrounded by woodland wildflowers.",
  "owl-arranging-books-for-a-vill": "An owl perches proudly on a stack of books next to a towering pile of classic library volumes.",
  "19-cute-bunny-decorating-a-flower": "A sweet bunny in a dress ties ribbons onto fresh blossoms at a scalloped-umbrella flower stand.",
  "10-tiny-hamster-delivering-candy-": "A cheerful tiny hamster delivers sweet treats on this free printable coloring page.",
  "11-cute-bunny-sitting-on-a-cabin-": "A cute bunny relaxes by a cozy woodland cabin on this free printable coloring page.",
  "12-animal-neighbors-visiting-each": "Three wildcat neighbors meet along a stepping-stone path lined with rustic cottages and garden bushes.",
  "13-tiny-mountain-village-bakery-s": "A charming wooden mountain village bakery with a striped awning, pastry display, smoking chimney, pine trees, and towering alpine peaks.",
};

function normalizeTitle(page: ColoringPage) {
  return (titleOverrides[page.slug] ?? page.title).replace(/\s{2,}/g, " ").trim();
}

export const allColoringPages: ColoringPage[] = sourceColoringPages.map((page) => {
  const title = normalizeTitle(page);
  const description = (descriptionOverrides[page.slug] ?? page.description).replace(/\s+\./g, ".").replace(/\s{2,}/g, " ");

  return {
    ...page,
    title,
    description,
    longDescription: title === page.title
      ? page.longDescription.replace(/\s+\./g, ".").replace(/\s{2,}/g, " ")
      : page.longDescription.replaceAll(page.title, title).replace(/\s+\./g, ".").replace(/\s{2,}/g, " "),
    altText: title === page.title
      ? page.altText.replace(/\s{2,}/g, " ")
      : page.altText.replaceAll(page.title, title).replace(/\s{2,}/g, " "),
  };
});

export const indexableColoringPages = allColoringPages.filter(
  (page) => !noindexColoringSlugs.has(page.slug) && getColoringAsset(page.imageUrl)?.available === true,
);

const indexableColoringSlugSet = new Set(indexableColoringPages.map((page) => page.slug));

export function isIndexableColoringPage(slug: string) {
  return indexableColoringSlugSet.has(slug);
}

export type { ColoringPage } from "@/data/coloring-pages";

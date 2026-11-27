export interface FaqSection {
  heading: string;
  paragraphs: string[];
}

export interface FaqPage {
  slug: string;
  title: string;
  description: string;
  question: string;
  answer: string;
  sections: FaqSection[];
}

export const faqPages: FaqPage[] = [
  {
    slug: "faq-how-do-i-print-coloring-pages-at-home",
    title: "How Do I Print Coloring Pages at Home?",
    description: "Step-by-step guide to downloading, sizing, and printing free coloring pages cleanly on US Letter or A4 paper with any home inkjet or laser printer.",
    question: "How do I print coloring pages at home?",
    answer: "Open any coloring page on Tiny Animal Worlds, click the Download button to save the full-resolution WebP illustration to your device, open the file in your system viewer, and print on US Letter (8.5 × 11 in) or A4 paper using Fit to Page and High Quality settings.",
    sections: [
      {
        heading: "Step 1: Download the Full-Resolution File",
        paragraphs: [
          "Avoid printing directly from a web browser preview page, because browser print dialogs often include headers, navigation bars, or scaled thumbnails. Instead, open the individual coloring page and click the Download button so you save the full 1200 × 1552 pixel illustration.",
          "Once downloaded, open the file in Preview (macOS), Photos (Windows), or Files (iOS/Android). If an older printer utility prefers PNG or PDF, use Print → Save as PDF first, then send the PDF to your printer.",
        ],
      },
      {
        heading: "Step 2: Choose the Right Print Dialog Settings",
        paragraphs: [
          "Set Paper Size to US Letter (8.5 × 11 inches) or A4 (210 × 297 mm) depending on what is loaded in your tray, and choose Portrait orientation. Select 'Fit to Page' or 'Scale to Fit' so the artwork margins stay even and none of the outer outlines are clipped.",
          "Switch Print Quality from Draft to Normal or High Quality, and select Grayscale or Black Ink Only. Printing black outlines with black ink prevents color cartridges from mixing muddy dark grays and keeps lines crisp.",
        ],
      },
      {
        heading: "Step 3: Troubleshooting Common Home Printing Issues",
        paragraphs: [
          "If lines look faint or streaky, run a quick nozzle check from your printer maintenance menu and verify that Draft or Ink Saver mode is turned off. If you are printing on heavier cardstock (80 lb / 120 gsm or above), switch the Media Type setting to 'Cardstock' or 'Heavy Matte' so the printer feeds smoothly and bonds ink cleanly.",
          "For multi-copy classroom or family packs, print one test sheet first to verify margins and contrast before printing the full stack.",
        ],
      },
    ],
  },
  {
    slug: "faq-what-paper-is-best-for-coloring-pages",
    title: "What Paper Is Best for Coloring Pages?",
    description: "Compare standard printer paper, presentation matte paper, and cardstock weights for crayons, colored pencils, alcohol markers, gel pens, and watercolors.",
    question: "What paper is best for coloring pages?",
    answer: "Standard 20 lb (75–80 gsm) copy paper works well for crayons and everyday colored pencils, while 32 lb (120 gsm) bright white presentation paper is ideal for blending colored pencils and gel pens. For markers or light watercolor washes, choose 80 lb to 110 lb cardstock (160–220 gsm) to minimize bleed-through and warping.",
    sections: [
      {
        heading: "Everyday Crayons & Colored Pencils (20 lb – 32 lb)",
        paragraphs: [
          "For quick family sessions or classroom activities with wax crayons, standard 20 lb (75–80 gsm) copy paper is inexpensive and prints effortlessly on every home printer. However, thin copy paper can wrinkle under heavy shading.",
          "If you enjoy layering and blending colored pencils (such as Prismacolor or Faber-Castell), upgrade to 28 lb–32 lb (105–120 gsm) smooth bright white laser or inkjet paper. The extra weight holds multiple pigment layers without tearing and makes pastel and bright colors pop.",
        ],
      },
      {
        heading: "Alcohol Markers & Felt-Tip Pens (65 lb – 110 lb Cardstock)",
        paragraphs: [
          "Water-based markers and alcohol markers saturate thin paper quickly. Printing on 65 lb–110 lb white matte cardstock (175–220 gsm) dramatically reduces feathering and keeps lines sharp. Always slip a spare blotter sheet underneath your page when using alcohol markers to protect your desk.",
          "If you use a laser printer, toner will not smear when colored over with water-based markers or watercolor pencils. For inkjet printers, let the printed sheet dry for 5–10 minutes before coloring with wet media.",
        ],
      },
      {
        heading: "Watercolor Pencils & Light Washes",
        paragraphs: [
          "For watercolor pencils or gentle brush-pen washes, look for hot-press (smooth) mixed-media paper or 90 lb–110 lb cardstock that your printer's manual rear-feed tray can accept. Check your printer's maximum gsm specification before feeding heavy art paper to avoid jams.",
        ],
      },
    ],
  },
  {
    slug: "faq-are-these-coloring-pages-really-free",
    title: "Are These Coloring Pages Really Free?",
    description: "Clear guide to personal, family, classroom, and homeschool usage rights for Tiny Animal Worlds printable coloring pages and word search puzzles.",
    question: "Are these coloring pages really free?",
    answer: "Yes. Every downloadable coloring page and printable word search puzzle on Tiny Animal Worlds is 100% free to download and print for personal, family, classroom, library, and homeschool use—with no account, subscription, or hidden fees.",
    sections: [
      {
        heading: "What Is Allowed Under Our Free Personal & Educational License",
        paragraphs: [
          "Parents, grandparents, and adult coloring hobbyists may download and print unlimited copies for personal enjoyment, family gatherings, travel binders, or quiet relaxation at home.",
          "Teachers, homeschooling parents, librarians, and after-school educators are warmly welcome to print copies for classroom stations, vocabulary lessons, rainy-day recesses, and community youth events.",
        ],
      },
      {
        heading: "What Is Not Permitted (Commercial & Redistribution Rules)",
        paragraphs: [
          "To keep Tiny Animal Worlds free for everyone, you may not resell, repackage, bundle into paid activity books (including print-on-demand platforms), or upload our raw image files to other websites for direct download.",
          "If you write a blog post, newsletter, or teaching guide and want to recommend one of our printables, please share a link directly to the page on tinyanimalworlds.com rather than hosting the image file yourself.",
        ],
      },
      {
        heading: "How We Keep the Library Free",
        paragraphs: [
          "Creating, organizing, and hosting thousands of high-resolution printable illustrations requires ongoing storage and bandwidth. Tiny Animal Worlds stays free without paywalls through unobtrusive display advertising and clearly labeled Amazon Associates links for recommended coloring supplies.",
        ],
      },
    ],
  },
];

export interface FaqPage {
  slug: string;
  title: string;
  description: string;
  question: string;
  answer: string;
}

export const faqPages: FaqPage[] = [
  {
    slug: "faq-how-do-i-print-coloring-pages-at-home",
    title: "How Do I Print Coloring Pages at Home?",
    description: "Learn how to download and print our free image coloring pages on US Letter or A4 paper at home.",
    question: "How do I print coloring pages at home?",
    answer: "Open a coloring page, click Download image, and open the saved image before printing. Use standard 8.5 x 11 inch Letter paper or A4 paper, and select High Quality in your printer settings for crisp outlines.",
  },
  {
    slug: "faq-what-paper-is-best-for-coloring-pages",
    title: "What Paper Is Best for Coloring Pages?",
    description: "Choose suitable printer paper or cardstock for crayons, colored pencils, markers, and watercolor coloring.",
    question: "What paper is best for coloring pages?",
    answer: "Regular printer paper works well with crayons and colored pencils. For markers or watercolors, use cardstock around 80 lb or 120 gsm to reduce bleed-through and give the page more support.",
  },
  {
    slug: "faq-are-these-coloring-pages-really-free",
    title: "Are These Coloring Pages Really Free?",
    description: "Understand how you may use Tiny Animal Worlds coloring pages at home, in classrooms, and for homeschool activities.",
    question: "Are these coloring pages really free?",
    answer: "Yes. Tiny Animal Worlds coloring pages are free to download and print for personal, classroom, and homeschool use. No sign-up or subscription is required.",
  },
];

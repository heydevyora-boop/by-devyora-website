/**
 * The Journal page's magazine-style hero: one large "Featured Story" plus
 * three smaller highlight rows above the product-card grid.
 *
 * These are editorial teasers, not a separate blog/CMS system — each one
 * links straight to a real, always-live product or material page (never a
 * fabricated `/journal/<slug>` article page), so nothing here can 404.
 * Images are reused from existing branded photography already used
 * elsewhere on the product pages themselves.
 */

export type JournalHighlight = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

/** First entry renders as the large featured card; the rest render as the
 * three stacked rows beside it, in order. */
export const JOURNAL_HIGHLIGHTS: JournalHighlight[] = [
  {
    slug: "grc-jali-light-privacy-design",
    category: "Materials",
    date: "04 Dec 2026",
    readTime: "5 min read",
    title: "Jali Screens: Bringing Light, Privacy & Design Together",
    description:
      "Explore how modern GRC jali screens enhance ventilation, create privacy and add a distinctive architectural character to any facade.",
    image: "/images/types/grc-jali.webp",
    imageAlt: "GRC Jali decorative screen — By Devyora",
    href: "/products/grc-jali-sample",
  },
  {
    slug: "grc-brackets-modern-elevations",
    category: "Design Insights",
    date: "04 Dec 2026",
    readTime: "6 min read",
    title: "The Role of Brackets in Modern Elevations",
    description: "How GRC brackets and corbels add structural rhythm and decorative depth to contemporary facades.",
    image: "/images/types/grc-brackets.webp",
    imageAlt: "GRC Brackets architectural detail — By Devyora",
    href: "/products/grc-brackets-sample",
  },
  {
    slug: "marble-inlay-flooring-statement",
    category: "Trends",
    date: "04 Dec 2026",
    readTime: "6 min read",
    title: "Marble Inlay Flooring: A Modern Design Statement",
    description: "Intricate marble inlay work is turning plain floors into the centrepiece of a space — here's how it's done.",
    image: "/images/types/marble-inlay-on-site.webp",
    imageAlt: "Marble inlay flooring work — By Devyora",
    href: "/products/marble-inlay-on-site-sample",
  },
  {
    slug: "grc-vs-frp-choosing-the-right-material",
    category: "Materials",
    date: "04 Dec 2026",
    readTime: "5 min read",
    title: "GRC vs. FRP: Choosing the Right Material",
    description: "Both are lightweight and durable — here's how GRC and FRP compare for your next elevation project.",
    image: "/images/nav-products/GRC.webp",
    imageAlt: "GRC architectural elevation — By Devyora",
    href: "/materials/grc",
  },
];

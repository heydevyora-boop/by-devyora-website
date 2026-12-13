/**
 * Marketing hero copy for the GRC and FRP sub-product landing sections
 * (components/site/product-hero-landing.tsx) — a short, visual headline and
 * a one-line supporting tagline per product type. Deliberately separate
 * from lib/product-type-content.ts (the 180–200 word SEO body/FAQ copy):
 * this is conversion-focused hero text, not long-form SEO content, and the
 * two are never meant to be mixed on the page.
 *
 * Keyed by ProductType.slug, same convention as PRODUCT_TYPE_IMAGES,
 * PRODUCT_TYPE_SEO and PRODUCT_TYPE_CONTENT in lib/product-types.ts /
 * lib/seo-keywords.ts / lib/product-type-content.ts.
 */

export type ProductHeroContent = {
  headline: string;
  tagline: string;
};

export const PRODUCT_HERO_CONTENT: Record<string, ProductHeroContent> = {
  // --- GRC ---
  "grc-pillars": {
    headline: "A Statement in Proportion.",
    tagline: "Architectural pillars that add structure and grace.",
  },
  "grc-capitals": {
    headline: "The Crown of Timeless Columns.",
    tagline: "Capitals that complete every column with classical detail.",
  },
  "grc-brackets": {
    headline: "Strength, Carved With Elegance.",
    tagline: "Decorative brackets that support both structure and style.",
  },
  "grc-jali": {
    headline: "Light, Filtered Through Pattern.",
    tagline: "Jali screens that bring privacy and ventilation together.",
  },
  "grc-cornices": {
    headline: "A Refined Edge, Everywhere It Matters.",
    tagline: "Cornices that define the line where wall meets sky.",
  },
  "grc-window": {
    headline: "Windows With Architectural Character.",
    tagline: "Surrounds that frame every opening with intent.",
  },
  "grc-jharokha": {
    headline: "Tradition, Set in Every Frame.",
    tagline: "Jharokhas that carry heritage into modern facades.",
  },
  "grc-borders": {
    headline: "Defining Spaces With Refined Borders.",
    tagline: "Borders that give every edge a finished, deliberate line.",
  },
  "grc-planters": {
    headline: "Greenery, Given Architectural Form.",
    tagline: "Planters built for gardens, terraces and grand entrances.",
  },

  // --- FRP ---
  "frp-pillars": {
    headline: "Lightness, Without Losing Grandeur.",
    tagline: "Pillars that carry presence at a fraction of the weight.",
  },
  "frp-capitals": {
    headline: "Classic Form, Modern Material.",
    tagline: "Capitals engineered for strength and a lasting finish.",
  },
  "frp-brackets": {
    headline: "Support That Looks as Good as It Works.",
    tagline: "Brackets built for elevation detail and durability.",
  },
  "frp-jali": {
    headline: "Pattern, Perfected in FRP.",
    tagline: "Screens that stay light, strong and beautifully detailed.",
  },
  "frp-decorative-screens": {
    headline: "Screens That Shape the Light.",
    tagline: "Decorative panels for partitions, facades and interiors.",
  },
  "frp-props": {
    headline: "Precision Props for Every Elevation.",
    tagline: "Lightweight elements engineered for decorative structure.",
  },
  "frp-planters": {
    headline: "Planters, Built to Last Outdoors.",
    tagline: "Large-format planters without the weight of concrete.",
  },
  "frp-cornices": {
    headline: "A Crisp Line Along Every Facade.",
    tagline: "Lightweight cornices with a flawless finished edge.",
  },
  "frp-window": {
    headline: "Windows Framed With Confidence.",
    tagline: "Surrounds that bring definition to every opening.",
  },
  "frp-jharokha": {
    headline: "Heritage, Reimagined in FRP.",
    tagline: "Jharokhas that bring ornamental detail without the weight.",
  },
  "frp-borders": {
    headline: "Borders That Complete the Facade.",
    tagline: "Clean, defined edges for every architectural line.",
  },
};

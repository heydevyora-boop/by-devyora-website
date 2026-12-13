/**
 * Static content for the Journal page (`app/(site)/journal/page.tsx`),
 * rebuilt as a category-wise Product Knowledge Hub instead of a database-
 * backed blog listing.
 *
 * One card per material (the "main" overview, e.g. "GRC") plus one card per
 * product type under it (e.g. "GRC Pillars", "GRC Capitals" …), so every
 * product in the catalogue gets its own SEO-optimized journal entry. The
 * category list and order match the filter pills the client asked for.
 *
 * Images are reused from the two existing single sources of truth —
 * `MATERIAL_NAV_IMAGES` (per-material hero photo) and `PRODUCT_TYPE_IMAGES`
 * (per-type photo, where one exists) — so this file never forks image data;
 * a type with no dedicated photo yet falls back to its material's photo.
 *
 * "View Details" always links to a page that is guaranteed to exist whether
 * or not the database has been seeded yet: `/materials/<slug>` for a
 * material's main card, `/products/<type-slug>-sample` for a type's card
 * (see lib/material-pages.ts and lib/product-types.ts for why those never
 * 404).
 */

import { MATERIAL_NAV_IMAGES } from "@/lib/material-nav";
import { PRODUCT_TYPE_IMAGES } from "@/lib/product-types";

export type JournalCategorySlug =
  | "grc"
  | "frp"
  | "uhpc"
  | "wpc"
  | "grg-pop"
  | "terracotta"
  | "marble"
  | "handmade-ceramics"
  | "wall-art"
  | "terrazzo"
  | "designer-tiles"
  | "basins"
  | "planters"
  | "brass";

export type JournalCategory = {
  slug: JournalCategorySlug;
  label: string;
};

/** Filter pills, in the exact order requested: ALL is handled separately by
 * the grid component, these are the 14 category pills after it. */
export const JOURNAL_CATEGORIES: JournalCategory[] = [
  { slug: "grc", label: "GRC" },
  { slug: "frp", label: "FRP" },
  { slug: "uhpc", label: "UHPC" },
  { slug: "wpc", label: "WPC" },
  { slug: "grg-pop", label: "GRG POP" },
  { slug: "terracotta", label: "Terracotta" },
  { slug: "marble", label: "Marble" },
  { slug: "handmade-ceramics", label: "Handmade Ceramics" },
  { slug: "wall-art", label: "Wall Art" },
  { slug: "terrazzo", label: "Terrazzo" },
  { slug: "designer-tiles", label: "Designer Tiles" },
  { slug: "basins", label: "Basins" },
  { slug: "planters", label: "Planters" },
  { slug: "brass", label: "Brass" },
];

export type JournalProduct = {
  /** Globally unique — the material slug for a "main" card, the product
   * type's own slug otherwise (both are already unique site-wide). */
  slug: string;
  category: JournalCategorySlug;
  /** Plain product name, e.g. "GRC Pillars". */
  name: string;
  /** SEO-optimized heading shown on the card, e.g.
   * "GRC Pillars – Lightweight & Decorative Columns". */
  title: string;
  /** 2–3 line SEO-friendly description. */
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

const materialHref = (slug: string) => `/materials/${slug}`;
const productHref = (typeSlug: string) => `/products/${typeSlug}-sample`;

/** Material-level "main" card image — the branded hero photo every
 * material already uses in the Products nav and the /materials grid. */
function materialImage(slug: string, label: string) {
  return { image: MATERIAL_NAV_IMAGES[slug], imageAlt: `${label} architectural collection — By Devyora` };
}

/** Type-level card image — its own dedicated photo if one exists yet,
 * otherwise the parent material's photo (never a broken/missing image). */
function typeImage(materialSlug: string, materialLabel: string, typeSlug: string) {
  const own = PRODUCT_TYPE_IMAGES[typeSlug];
  if (own) return { image: own.url, imageAlt: own.alt };
  return materialImage(materialSlug, materialLabel);
}

export const JOURNAL_PRODUCTS: JournalProduct[] = [
  // ───────────────────────── GRC ─────────────────────────
  {
    slug: "grc",
    category: "grc",
    name: "GRC",
    title: "GRC Products in India – Complete Guide to Glass Reinforced Concrete",
    description:
      "Glass Reinforced Concrete (GRC) is lightweight, strong and perfect for modern architectural elevation. By Devyora manufactures premium GRC pillars, capitals, brackets, jali and custom elements.",
    ...materialImage("grc", "GRC"),
    href: materialHref("grc"),
  },
  {
    slug: "grc-pillars",
    category: "grc",
    name: "GRC Pillars",
    title: "GRC Pillars – Lightweight & Decorative Columns",
    description:
      "Premium GRC Pillars that are much lighter than traditional columns while offering excellent strength and elegant designs. Ideal for elevations, entrances and interiors. Custom-made By Devyora.",
    ...typeImage("grc", "GRC", "grc-pillars"),
    href: productHref("grc-pillars"),
  },
  {
    slug: "grc-capitals",
    category: "grc",
    name: "GRC Capitals",
    title: "GRC Capitals – Elegant Column Tops",
    description:
      "High-quality GRC Capitals available in Corinthian, Ionic, Doric and custom designs. Lightweight, durable and perfect for classical as well as modern architecture.",
    ...typeImage("grc", "GRC", "grc-capitals"),
    href: productHref("grc-capitals"),
  },
  {
    slug: "grc-brackets",
    category: "grc",
    name: "GRC Brackets",
    title: "GRC Brackets – Decorative Support Elements",
    description:
      "Precision-made GRC Brackets and corbels for balconies, projections and elevation detailing. Strong yet lightweight architectural elements By Devyora.",
    ...typeImage("grc", "GRC", "grc-brackets"),
    href: productHref("grc-brackets"),
  },
  {
    slug: "grc-jali",
    category: "grc",
    name: "GRC Jali",
    title: "GRC Jali – Decorative Screens for Elevation",
    description:
      "Designer GRC Jali for elevation, boundary walls and interiors. Provides privacy, ventilation and stunning visual appeal. Fully customizable patterns available.",
    ...typeImage("grc", "GRC", "grc-jali"),
    href: productHref("grc-jali"),
  },
  {
    slug: "grc-cornices",
    category: "grc",
    name: "GRC Cornices",
    title: "GRC Cornices – Decorative Facade Mouldings",
    description:
      "Lightweight GRC Cornices for elevation detailing and facade mouldings. Add classical definition and clean shadow lines to any building front, custom-made By Devyora.",
    ...typeImage("grc", "GRC", "grc-cornices"),
    href: productHref("grc-cornices"),
  },
  {
    slug: "grc-window",
    category: "grc",
    name: "GRC Window",
    title: "GRC Window Surrounds – Decorative Window Frames",
    description:
      "GRC window surrounds and frames add architectural character to elevations. Lightweight, weather-resistant and available in custom profiles from By Devyora.",
    ...typeImage("grc", "GRC", "grc-window"),
    href: productHref("grc-window"),
  },
  {
    slug: "grc-jharokha",
    category: "grc",
    name: "GRC Jharokha",
    title: "GRC Jharokha – Traditional Projected Balconies",
    description:
      "GRC Jharokha brings traditional Indian architectural charm to modern facades. Lightweight, durable and fully customizable, crafted By Devyora.",
    ...typeImage("grc", "GRC", "grc-jharokha"),
    href: productHref("grc-jharokha"),
  },
  {
    slug: "grc-borders",
    category: "grc",
    name: "GRC Borders",
    title: "GRC Borders – Decorative Edge & Trim Elements",
    description:
      "GRC Borders define edges, panels and facade sections with precision detailing. A lightweight, long-lasting finishing element from By Devyora.",
    ...typeImage("grc", "GRC", "grc-borders"),
    href: productHref("grc-borders"),
  },
  {
    slug: "grc-planters",
    category: "grc",
    name: "GRC Planters",
    title: "GRC Planters – Lightweight Architectural Containers",
    description:
      "GRC Planters offer the visual presence of large architectural containers at a lower weight than solid concrete, in custom shapes and finishes By Devyora.",
    ...typeImage("grc", "GRC", "grc-planters"),
    href: productHref("grc-planters"),
  },

  // ───────────────────────── FRP ─────────────────────────
  {
    slug: "frp",
    category: "frp",
    name: "FRP",
    title: "FRP Products in India – Fibre Reinforced Plastic Architectural Elements",
    description:
      "FRP is known for its high strength-to-weight ratio and design flexibility. By Devyora offers premium FRP pillars, capitals, brackets, jali, decorative screens and planters.",
    ...materialImage("frp", "FRP"),
    href: materialHref("frp"),
  },
  {
    slug: "frp-pillars",
    category: "frp",
    name: "FRP Pillars",
    title: "FRP Pillars – Lightweight Decorative Columns",
    description:
      "Extremely lightweight FRP Pillars ideal for both decorative and feature applications. Available in classical and modern designs. Manufactured By Devyora.",
    ...typeImage("frp", "FRP", "frp-pillars"),
    href: productHref("frp-pillars"),
  },
  {
    slug: "frp-capitals",
    category: "frp",
    name: "FRP Capitals",
    title: "FRP Capitals – Durable Column Tops",
    description:
      "Lightweight and strong FRP Capitals for architectural columns. Perfect alternative to traditional materials with excellent finish and longevity.",
    ...typeImage("frp", "FRP", "frp-capitals"),
    href: productHref("frp-capitals"),
  },
  {
    slug: "frp-brackets",
    category: "frp",
    name: "FRP Brackets",
    title: "FRP Brackets – Strong & Lightweight Supports",
    description:
      "FRP Brackets designed for elevation and structural decoration. Corrosion-resistant, easy to install and available in custom designs.",
    ...typeImage("frp", "FRP", "frp-brackets"),
    href: productHref("frp-brackets"),
  },
  {
    slug: "frp-jali",
    category: "frp",
    name: "FRP Jali",
    title: "FRP Jali – Lightweight Decorative Screens",
    description:
      "Modern FRP Jali screens that are ultra-lightweight and perfect for elevations, partitions and decorative applications.",
    ...typeImage("frp", "FRP", "frp-jali"),
    href: productHref("frp-jali"),
  },
  {
    slug: "frp-decorative-screens",
    category: "frp",
    name: "FRP Decorative Screens",
    title: "FRP Decorative Screens",
    description:
      "Custom FRP Decorative Screens for modern architectural projects. Lightweight, durable and design-flexible solutions By Devyora.",
    ...typeImage("frp", "FRP", "frp-decorative-screens"),
    href: productHref("frp-decorative-screens"),
  },
  {
    slug: "frp-props",
    category: "frp",
    name: "FRP Props",
    title: "FRP Props – Lightweight Decorative Architectural Props",
    description:
      "FRP Props are used for decorative structural detailing, display setups and architectural features. Lightweight, durable and easy to install, manufactured By Devyora.",
    ...typeImage("frp", "FRP", "frp-props"),
    href: productHref("frp-props"),
  },
  {
    slug: "frp-planters",
    category: "frp",
    name: "FRP Planters",
    title: "FRP Planters – Lightweight Outdoor & Indoor Planters",
    description:
      "FRP Planters are weatherproof, lightweight and available in large sizes without the weight of concrete. Ideal for facades, gardens and lobbies.",
    ...typeImage("frp", "FRP", "frp-planters"),
    href: productHref("frp-planters"),
  },
  {
    slug: "frp-cornices",
    category: "frp",
    name: "FRP Cornices",
    title: "FRP Cornices – Lightweight Facade Mouldings",
    description:
      "FRP Cornices give elevations a defined, classical profile without added structural load. Weather-resistant and custom-made By Devyora.",
    ...typeImage("frp", "FRP", "frp-cornices"),
    href: productHref("frp-cornices"),
  },
  {
    slug: "frp-window",
    category: "frp",
    name: "FRP Window",
    title: "FRP Window Surrounds – Decorative Window Frames",
    description:
      "Lightweight FRP window surrounds and frames enhance elevation detailing. Durable, low-maintenance and available in custom designs.",
    ...typeImage("frp", "FRP", "frp-window"),
    href: productHref("frp-window"),
  },
  {
    slug: "frp-jharokha",
    category: "frp",
    name: "FRP Jharokha",
    title: "FRP Jharokha – Traditional Projected Balcony Elements",
    description:
      "FRP Jharokha recreates traditional projected balcony designs in a lightweight, weather-resistant material. Fully customizable By Devyora.",
    ...typeImage("frp", "FRP", "frp-jharokha"),
    href: productHref("frp-jharokha"),
  },
  {
    slug: "frp-borders",
    category: "frp",
    name: "FRP Borders",
    title: "FRP Borders – Decorative Edge & Trim Elements",
    description:
      "FRP Borders finish facade panels and sections with crisp, lightweight detailing. Corrosion-resistant and built for long-term outdoor use.",
    ...typeImage("frp", "FRP", "frp-borders"),
    href: productHref("frp-borders"),
  },

  // ───────────────────────── UHPC ─────────────────────────
  {
    slug: "uhpc",
    category: "uhpc",
    name: "UHPC",
    title: "UHPC Products in India – Ultra-High Performance Concrete Elements",
    description:
      "UHPC (Ultra-High Performance Concrete) offers exceptional strength, durability and a refined finish for modern facades. By Devyora manufactures UHPC wall panels, pillars, capitals and brackets built to last.",
    ...materialImage("uhpc", "UHPC"),
    href: materialHref("uhpc"),
  },
  {
    slug: "uhpc-wall-panels",
    category: "uhpc",
    name: "UHPC Wall Panels",
    title: "UHPC Wall Panels – High-Strength Facade Cladding",
    description:
      "UHPC Wall Panels deliver a sleek, modern facade finish with exceptional strength and weather resistance. Ideal for contemporary elevations and cladding projects.",
    ...typeImage("uhpc", "UHPC", "uhpc-wall-panels"),
    href: productHref("uhpc-wall-panels"),
  },
  {
    slug: "uhpc-pillars",
    category: "uhpc",
    name: "UHPC Pillars",
    title: "UHPC Pillars – High-Strength Architectural Columns",
    description:
      "UHPC Pillars combine ultra-high strength with a refined, modern finish. A durable alternative to traditional columns for elevations and interiors.",
    ...typeImage("uhpc", "UHPC", "uhpc-pillars"),
    href: productHref("uhpc-pillars"),
  },
  {
    slug: "uhpc-capitals",
    category: "uhpc",
    name: "UHPC Capitals",
    title: "UHPC Capitals – Durable Column Top Elements",
    description:
      "UHPC Capitals offer a crisp, long-lasting finish for architectural columns. High-density and weather-resistant, manufactured By Devyora.",
    ...typeImage("uhpc", "UHPC", "uhpc-capitals"),
    href: productHref("uhpc-capitals"),
  },
  {
    slug: "uhpc-brackets",
    category: "uhpc",
    name: "UHPC Brackets",
    title: "UHPC Brackets – High-Strength Support Elements",
    description:
      "UHPC Brackets provide strong, precise support detailing for balconies and facade projections. Dense, durable and finished to a high standard.",
    ...typeImage("uhpc", "UHPC", "uhpc-brackets"),
    href: productHref("uhpc-brackets"),
  },

  // ───────────────────────── WPC ─────────────────────────
  {
    slug: "wpc",
    category: "wpc",
    name: "WPC",
    title: "WPC Products in India – Wood Plastic Composite Outdoor Elements",
    description:
      "WPC combines the look of natural wood with the durability of composite material, ideal for outdoor and semi-outdoor spaces. By Devyora crafts WPC pergolas, gazebos and deck flooring that resist weather and wear.",
    ...materialImage("wpc", "WPC"),
    href: materialHref("wpc"),
  },
  {
    slug: "wpc-pergolas",
    category: "wpc",
    name: "WPC Pergolas",
    title: "WPC Pergolas – Weatherproof Outdoor Structures",
    description:
      "WPC Pergolas offer the warm look of wood with the durability of composite material. Resistant to rot, termites and weathering, ideal for outdoor seating areas.",
    ...typeImage("wpc", "WPC", "wpc-pergolas"),
    href: productHref("wpc-pergolas"),
  },
  {
    slug: "wpc-gazebos",
    category: "wpc",
    name: "WPC Gazebos",
    title: "WPC Gazebos – Durable Outdoor Garden Structures",
    description:
      "WPC Gazebos combine a natural wood finish with long-lasting weather resistance. A low-maintenance addition to gardens, resorts and outdoor spaces.",
    ...typeImage("wpc", "WPC", "wpc-gazebos"),
    href: productHref("wpc-gazebos"),
  },
  {
    slug: "wpc-deck-flooring",
    category: "wpc",
    name: "WPC Deck Flooring",
    title: "WPC Deck Flooring – Weatherproof Outdoor Flooring",
    description:
      "WPC Deck Flooring gives outdoor spaces a natural wood look without the upkeep. Slip-resistant, weatherproof and built for poolsides, terraces and gardens.",
    ...typeImage("wpc", "WPC", "wpc-deck-flooring"),
    href: productHref("wpc-deck-flooring"),
  },

  // ───────────────────────── GRG POP ─────────────────────────
  {
    slug: "grg-pop",
    category: "grg-pop",
    name: "GRG POP",
    title: "GRG POP Products in India – Glass Reinforced Gypsum Elements",
    description:
      "GRG POP delivers fine detailing and a smooth finish for ceilings, walls and decorative mouldings. By Devyora manufactures GRG POP capitals, brackets, cornices, wall panels and ceiling elements.",
    ...materialImage("grg-pop", "GRG POP"),
    href: materialHref("grg-pop"),
  },
  {
    slug: "grg-pop-plus",
    category: "grg-pop",
    name: "GRG POP Plus",
    title: "GRG POP Plus – Lightweight Moulded Elements",
    description:
      "GRG POP Plus offers fine detailing and a smooth finish for decorative mouldings. Lightweight and easy to install across ceilings and walls.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-plus"),
    href: productHref("grg-pop-plus"),
  },
  {
    slug: "grg-pop-capitals",
    category: "grg-pop",
    name: "GRG POP Capitals",
    title: "GRG POP Capitals – Decorative Column Tops",
    description:
      "GRG POP Capitals bring classical detailing to columns with a lightweight, smooth finish. Available in custom profiles from By Devyora.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-capitals"),
    href: productHref("grg-pop-capitals"),
  },
  {
    slug: "grg-pop-brackets",
    category: "grg-pop",
    name: "GRG POP Brackets",
    title: "GRG POP Brackets – Decorative Support Elements",
    description:
      "GRG POP Brackets add decorative support detailing to ceilings, walls and projections. Lightweight and finished to a fine standard.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-brackets"),
    href: productHref("grg-pop-brackets"),
  },
  {
    slug: "grg-pop-cornices",
    category: "grg-pop",
    name: "GRG POP Cornices",
    title: "GRG POP Cornices – Decorative Ceiling & Wall Mouldings",
    description:
      "GRG POP Cornices give ceilings and walls a refined, finished edge. Lightweight, smooth-finished and available in custom profiles.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-cornices"),
    href: productHref("grg-pop-cornices"),
  },
  {
    slug: "grg-pop-wall-panels",
    category: "grg-pop",
    name: "GRG POP Wall Panels",
    title: "GRG POP Wall Panels – Decorative Interior Cladding",
    description:
      "GRG POP Wall Panels bring fine detailing and texture to interior walls. Lightweight and easy to install across any interior space.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-wall-panels"),
    href: productHref("grg-pop-wall-panels"),
  },
  {
    slug: "grg-pop-ceiling-elements",
    category: "grg-pop",
    name: "GRG POP Ceiling Elements",
    title: "GRG POP Ceiling Elements – Decorative Ceiling Features",
    description:
      "GRG POP Ceiling Elements add decorative detailing to false ceilings and interiors. Lightweight, smooth-finished and custom-moulded.",
    ...typeImage("grg-pop", "GRG POP", "grg-pop-ceiling-elements"),
    href: productHref("grg-pop-ceiling-elements"),
  },

  // ───────────────────────── Terracotta ─────────────────────────
  {
    slug: "terracotta",
    category: "terracotta",
    name: "Terracotta",
    title: "Terracotta Products in India – Classic Clay Architectural Elements",
    description:
      "Terracotta brings warmth, texture and timeless character to facades and interiors. By Devyora offers terracotta jali, cladding bricks, flooring, planters and handcrafted murals.",
    ...materialImage("terracotta", "Terracotta"),
    href: materialHref("terracotta"),
  },
  {
    slug: "terracotta-planters",
    category: "terracotta",
    name: "Terracotta Planters",
    title: "Terracotta Planters – Classic Clay Garden Planters",
    description:
      "Terracotta Planters bring warmth and natural texture to gardens and interiors. Durable, breathable and available in custom sizes.",
    ...typeImage("terracotta", "Terracotta", "terracotta-planters"),
    href: productHref("terracotta-planters"),
  },
  {
    slug: "handmade-terracotta-murals",
    category: "terracotta",
    name: "Handmade Terracotta Murals",
    title: "Handmade Terracotta Murals – Artisan Clay Wall Art",
    description:
      "Handmade Terracotta Murals bring a crafted, earthy character to feature walls. Each piece is individually shaped and finished by skilled artisans.",
    ...typeImage("terracotta", "Terracotta", "handmade-terracotta-murals"),
    href: productHref("handmade-terracotta-murals"),
  },
  {
    slug: "terracotta-cladding-bricks",
    category: "terracotta",
    name: "Terracotta Cladding Bricks",
    title: "Terracotta Cladding Bricks – Facade Cladding Elements",
    description:
      "Terracotta Cladding Bricks give facades a warm, textured finish with excellent weather resistance. A durable, classic cladding choice.",
    ...typeImage("terracotta", "Terracotta", "terracotta-cladding-bricks"),
    href: productHref("terracotta-cladding-bricks"),
  },
  {
    slug: "terracotta-jali",
    category: "terracotta",
    name: "Terracotta Jali",
    title: "Terracotta Jali – Decorative Clay Screens",
    description:
      "Terracotta Jali adds privacy, ventilation and visual texture to elevations and boundary walls. Available in custom patterns.",
    ...typeImage("terracotta", "Terracotta", "terracotta-jali"),
    href: productHref("terracotta-jali"),
  },
  {
    slug: "terracotta-flooring",
    category: "terracotta",
    name: "Terracotta Flooring",
    title: "Terracotta Flooring – Classic Clay Floor Tiles",
    description:
      "Terracotta Flooring brings a warm, natural finish to interiors and outdoor spaces. Durable, breathable and low-maintenance.",
    ...typeImage("terracotta", "Terracotta", "terracotta-flooring"),
    href: productHref("terracotta-flooring"),
  },
  {
    slug: "terracotta-bricks",
    category: "terracotta",
    name: "Terracotta Bricks",
    title: "Terracotta Bricks – Exposed Clay Construction Bricks",
    description:
      "Terracotta Bricks give facades a classic, exposed-brick character. Durable and weather-resistant, ideal for feature walls and cladding.",
    ...typeImage("terracotta", "Terracotta", "terracotta-bricks"),
    href: productHref("terracotta-bricks"),
  },

  // ───────────────────────── Marble ─────────────────────────
  {
    slug: "marble",
    category: "marble",
    name: "Marble",
    title: "Marble Products in India – Premium Natural Stone Elements",
    description:
      "Marble lends a timeless, luxurious finish to columns, flooring, countertops and decor. By Devyora crafts marble capitals, cornices, statues, basins, planters and custom inlay work.",
    ...materialImage("marble", "Marble"),
    href: materialHref("marble"),
  },
  {
    slug: "marble-capitals",
    category: "marble",
    name: "Marble Capitals",
    title: "Marble Capitals – Premium Column Top Elements",
    description:
      "Marble Capitals add a timeless, luxurious finish to architectural columns. Hand-finished in classical and custom designs By Devyora.",
    ...typeImage("marble", "Marble", "marble-capitals"),
    href: productHref("marble-capitals"),
  },
  {
    slug: "marble-cornices",
    category: "marble",
    name: "Marble Cornices",
    title: "Marble Cornices – Elegant Facade Mouldings",
    description:
      "Marble Cornices bring a refined, classical profile to elevations and interiors. Precision-carved and finished to a premium standard.",
    ...typeImage("marble", "Marble", "marble-cornices"),
    href: productHref("marble-cornices"),
  },
  {
    slug: "marble-mandir-interior-marbles",
    category: "marble",
    name: "Marble Mandir Interior Marbles",
    title: "Marble Mandir Interiors – Temple Marble Work",
    description:
      "Marble Mandir interiors combine intricate carving with premium natural stone. Custom temple marble work crafted by skilled artisans at By Devyora.",
    ...typeImage("marble", "Marble", "marble-mandir-interior-marbles"),
    href: productHref("marble-mandir-interior-marbles"),
  },
  {
    slug: "marble-planters",
    category: "marble",
    name: "Marble Planters",
    title: "Marble Planters – Premium Natural Stone Planters",
    description:
      "Marble Planters bring an elegant, long-lasting finish to gardens and interiors. Custom sizes and finishes available from By Devyora.",
    ...typeImage("marble", "Marble", "marble-planters"),
    href: productHref("marble-planters"),
  },
  {
    slug: "marble-statues",
    category: "marble",
    name: "Marble Statues",
    title: "Marble Statues – Hand-Carved Natural Stone Sculptures",
    description:
      "Marble Statues are hand-carved with fine detailing for interiors, gardens and places of worship. Custom designs crafted by skilled sculptors.",
    ...typeImage("marble", "Marble", "marble-statues"),
    href: productHref("marble-statues"),
  },
  {
    slug: "marble-wall-art",
    category: "marble",
    name: "Marble Wall Art",
    title: "Marble Wall Art – Natural Stone Feature Panels",
    description:
      "Marble Wall Art brings natural veining and texture to feature walls. Custom-carved panels finished to a premium standard.",
    ...typeImage("marble", "Marble", "marble-wall-art"),
    href: productHref("marble-wall-art"),
  },
  {
    slug: "marble-basins",
    category: "marble",
    name: "Marble Basins",
    title: "Marble Basins – Premium Natural Stone Basins",
    description:
      "Marble Basins add a luxurious finish to bathrooms and powder rooms. Carved from premium natural stone in custom shapes and sizes.",
    ...typeImage("marble", "Marble", "marble-basins"),
    href: productHref("marble-basins"),
  },
  {
    slug: "marble-inlay-on-site",
    category: "marble",
    name: "Marble Inlay — On Site",
    title: "Marble Inlay — On-Site Work",
    description:
      "On-site marble inlay work for flooring, walls and decorative panels. Precision pattern-matching and installation by experienced craftsmen.",
    ...typeImage("marble", "Marble", "marble-inlay-on-site"),
    href: productHref("marble-inlay-on-site"),
  },
  {
    slug: "marble-inlay-on-countertop",
    category: "marble",
    name: "Marble Inlay — On Countertop",
    title: "Marble Inlay — On Countertop Work",
    description:
      "Custom marble inlay work on countertops for kitchens and vanities. Intricate patterns finished to a premium, durable standard.",
    ...typeImage("marble", "Marble", "marble-inlay-on-countertop"),
    href: productHref("marble-inlay-on-countertop"),
  },

  // ───────────────────────── Handmade Ceramics ─────────────────────────
  {
    slug: "handmade-ceramics",
    category: "handmade-ceramics",
    name: "Handmade Ceramics",
    title: "Handmade Ceramics in India – Artisan Crafted Tiles & Decor",
    description:
      "Handmade ceramics bring an artisanal, one-of-a-kind character to any space. By Devyora creates handmade ceramic tiles, basins, murals and planters, each piece finished by skilled craftsmen.",
    ...materialImage("handmade-ceramics", "Handmade Ceramics"),
    href: materialHref("handmade-ceramics"),
  },
  {
    slug: "handmade-ceramic-tiles",
    category: "handmade-ceramics",
    name: "Handmade Ceramic Tiles",
    title: "Handmade Ceramic Tiles – Artisan Crafted Tiles",
    description:
      "Handmade Ceramic Tiles bring texture, colour and individuality to walls and floors. Each tile is hand-finished, making every installation unique.",
    ...typeImage("handmade-ceramics", "Handmade Ceramics", "handmade-ceramic-tiles"),
    href: productHref("handmade-ceramic-tiles"),
  },
  {
    slug: "handmade-ceramic-basins",
    category: "handmade-ceramics",
    name: "Handmade Ceramic Basins",
    title: "Handmade Ceramic Basins – Artisan Wash Basins",
    description:
      "Handmade Ceramic Basins add a crafted, artisanal character to bathrooms and powder rooms. Durable glazes and custom finishes available.",
    ...typeImage("handmade-ceramics", "Handmade Ceramics", "handmade-ceramic-basins"),
    href: productHref("handmade-ceramic-basins"),
  },
  {
    slug: "handmade-ceramic-murals",
    category: "handmade-ceramics",
    name: "Handmade Ceramic Murals",
    title: "Handmade Ceramic Murals – Decorative Wall Art",
    description:
      "Handmade Ceramic Murals turn walls into artisan-crafted feature pieces. Custom patterns and glazes created by skilled ceramic artists.",
    ...typeImage("handmade-ceramics", "Handmade Ceramics", "handmade-ceramic-murals"),
    href: productHref("handmade-ceramic-murals"),
  },
  {
    slug: "handmade-ceramic-planters",
    category: "handmade-ceramics",
    name: "Handmade Ceramic Planters",
    title: "Handmade Ceramic Planters – Artisan Garden Planters",
    description:
      "Handmade Ceramic Planters bring a crafted, textured finish to gardens and interiors. Durable, weather-resistant and finished by hand.",
    ...typeImage("handmade-ceramics", "Handmade Ceramics", "handmade-ceramic-planters"),
    href: productHref("handmade-ceramic-planters"),
  },

  // ───────────────────────── Wall Art ─────────────────────────
  {
    slug: "wall-art",
    category: "wall-art",
    name: "Wall Art",
    title: "Wall Art in India – Decorative Architectural Wall Features",
    description:
      "Wall art transforms plain facades and interiors into striking visual statements. By Devyora produces concrete, hand-painted, digitally printed, UV printed, FRP and stone wall art for every setting.",
    ...materialImage("wall-art", "Wall Art"),
    href: materialHref("wall-art"),
  },
  {
    slug: "concrete-wall-art",
    category: "wall-art",
    name: "Concrete Wall Art",
    title: "Concrete Wall Art – Textured Decorative Panels",
    description:
      "Concrete Wall Art offers a bold, textured finish for feature walls and facades. Durable, weather-resistant and custom-designed By Devyora.",
    ...typeImage("wall-art", "Wall Art", "concrete-wall-art"),
    href: productHref("concrete-wall-art"),
  },
  {
    slug: "hand-painted-wall-art",
    category: "wall-art",
    name: "Hand-Painted Wall Art",
    title: "Hand-Painted Wall Art – Custom Artisan Murals",
    description:
      "Hand-Painted Wall Art brings a unique, artisan touch to interiors and exteriors. Custom designs created by skilled in-house artists.",
    ...typeImage("wall-art", "Wall Art", "hand-painted-wall-art"),
    href: productHref("hand-painted-wall-art"),
  },
  {
    slug: "digitally-printed-wall-art",
    category: "wall-art",
    name: "Digitally Printed Wall Art",
    title: "Digitally Printed Wall Art – Large Format Decor",
    description:
      "Digitally Printed Wall Art delivers sharp, large-format imagery for feature walls. Fast turnaround with custom designs and finishes.",
    ...typeImage("wall-art", "Wall Art", "digitally-printed-wall-art"),
    href: productHref("digitally-printed-wall-art"),
  },
  {
    slug: "uv-printed-wall-art",
    category: "wall-art",
    name: "UV Printed Wall Art",
    title: "UV Printed Wall Art – Fade-Resistant Decor Panels",
    description:
      "UV Printed Wall Art offers vivid, long-lasting colour with strong fade resistance. Suitable for both indoor and outdoor installations.",
    ...typeImage("wall-art", "Wall Art", "uv-printed-wall-art"),
    href: productHref("uv-printed-wall-art"),
  },
  {
    slug: "frp-wall-art",
    category: "wall-art",
    name: "FRP Wall Art",
    title: "FRP Wall Art – Lightweight Dimensional Wall Features",
    description:
      "FRP Wall Art adds dimensional, sculptural detailing to walls without added weight. Weather-resistant and custom-made By Devyora.",
    ...typeImage("wall-art", "Wall Art", "frp-wall-art"),
    href: productHref("frp-wall-art"),
  },
  {
    slug: "stone-wall-art",
    category: "wall-art",
    name: "Stone Wall Art",
    title: "Stone Wall Art – Natural Textured Feature Walls",
    description:
      "Stone Wall Art brings natural texture and depth to feature walls and facades. Durable, timeless and crafted in custom patterns.",
    ...typeImage("wall-art", "Wall Art", "stone-wall-art"),
    href: productHref("stone-wall-art"),
  },

  // ───────────────────────── Terrazzo ─────────────────────────
  {
    slug: "terrazzo",
    category: "terrazzo",
    name: "Terrazzo",
    title: "Terrazzo Products in India – Durable Decorative Flooring & Surfaces",
    description:
      "Terrazzo offers a seamless, decorative surface that is both durable and design-flexible. By Devyora manufactures terrazzo tiles, inlay work, on-site terrazzo and fully customizable finishes.",
    ...materialImage("terrazzo", "Terrazzo"),
    href: materialHref("terrazzo"),
  },
  {
    slug: "terrazzo-on-site-work",
    category: "terrazzo",
    name: "Terrazzo — On-Site Work",
    title: "Terrazzo — On-Site Work",
    description:
      "On-site terrazzo flooring work finished to a seamless, decorative surface. Custom aggregate blends and finishes installed by experienced craftsmen.",
    ...typeImage("terrazzo", "Terrazzo", "terrazzo-on-site-work"),
    href: productHref("terrazzo-on-site-work"),
  },
  {
    slug: "terrazzo-casted-tiles",
    category: "terrazzo",
    name: "Terrazzo Casted Tiles",
    title: "Terrazzo Casted Tiles – Durable Decorative Flooring",
    description:
      "Terrazzo Casted Tiles offer a consistent, decorative finish for floors and walls. Durable, low-maintenance and available in custom blends.",
    ...typeImage("terrazzo", "Terrazzo", "terrazzo-casted-tiles"),
    href: productHref("terrazzo-casted-tiles"),
  },
  {
    slug: "terrazzo-inlay-tiles",
    category: "terrazzo",
    name: "Terrazzo Inlay Tiles",
    title: "Terrazzo Inlay Tiles – Pattern Flooring Work",
    description:
      "Terrazzo Inlay Tiles bring intricate pattern work to flooring and feature surfaces. Precision-crafted for a seamless decorative finish.",
    ...typeImage("terrazzo", "Terrazzo", "terrazzo-inlay-tiles"),
    href: productHref("terrazzo-inlay-tiles"),
  },
  {
    slug: "customizable-terrazzo",
    category: "terrazzo",
    name: "Customizable Terrazzo",
    title: "Customizable Terrazzo – Bespoke Surface Finishes",
    description:
      "Customizable Terrazzo lets you choose aggregate, colour and pattern for a truly bespoke surface. Designed and cast to your specification.",
    ...typeImage("terrazzo", "Terrazzo", "customizable-terrazzo"),
    href: productHref("customizable-terrazzo"),
  },

  // ───────────────────────── Designer Tiles ─────────────────────────
  {
    slug: "designer-tiles",
    category: "designer-tiles",
    name: "Designer Tiles",
    title: "Designer Tiles in India – Statement Wall & Floor Tiles",
    description:
      "Designer tiles add texture, pattern and personality to floors and walls. By Devyora offers designer tile highlighters, flooring tiles and wall tiles crafted for distinctive interiors.",
    ...materialImage("designer-tiles", "Designer Tiles"),
    href: materialHref("designer-tiles"),
  },
  {
    slug: "designer-tile-highlighters",
    category: "designer-tiles",
    name: "Designer Tile Highlighters",
    title: "Designer Tile Highlighters – Accent Feature Tiles",
    description:
      "Designer Tile Highlighters add a bold accent to floors and walls. Used to define feature areas with pattern and colour.",
    ...typeImage("designer-tiles", "Designer Tiles", "designer-tile-highlighters"),
    href: productHref("designer-tile-highlighters"),
  },
  {
    slug: "flooring-designer-tiles",
    category: "designer-tiles",
    name: "Flooring Designer Tiles",
    title: "Flooring Designer Tiles – Statement Floor Tiles",
    description:
      "Flooring Designer Tiles bring texture and pattern to interiors and outdoor spaces. Durable, design-flexible and available in custom finishes.",
    ...typeImage("designer-tiles", "Designer Tiles", "flooring-designer-tiles"),
    href: productHref("flooring-designer-tiles"),
  },
  {
    slug: "wall-designer-tiles",
    category: "designer-tiles",
    name: "Wall Designer Tiles",
    title: "Wall Designer Tiles – Statement Wall Tiles",
    description:
      "Wall Designer Tiles add texture and personality to feature walls. Available in a range of patterns, textures and finishes.",
    ...typeImage("designer-tiles", "Designer Tiles", "wall-designer-tiles"),
    href: productHref("wall-designer-tiles"),
  },

  // ───────────────────────── Basins ─────────────────────────
  {
    slug: "basins",
    category: "basins",
    name: "Basins",
    title: "Designer Basins in India – Premium Wash Basin Collections",
    description:
      "A statement basin elevates any bathroom or powder room. By Devyora crafts designer basins in terrazzo, UHPC, marble, ceramic and fully customizable finishes.",
    ...materialImage("basins", "Basins"),
    href: materialHref("basins"),
  },
  {
    slug: "basin-terrazzo",
    category: "basins",
    name: "Terrazzo Basins",
    title: "Terrazzo Basins – Decorative Wash Basins",
    description:
      "Terrazzo Basins bring a decorative, durable finish to bathrooms and powder rooms. Custom colour blends and shapes available.",
    ...typeImage("basins", "Basins", "basin-terrazzo"),
    href: productHref("basin-terrazzo"),
  },
  {
    slug: "basin-uhpc",
    category: "basins",
    name: "UHPC Basins",
    title: "UHPC Basins – High-Strength Wash Basins",
    description:
      "UHPC Basins combine a sleek, modern finish with exceptional strength and durability. A refined choice for contemporary bathrooms.",
    ...typeImage("basins", "Basins", "basin-uhpc"),
    href: productHref("basin-uhpc"),
  },
  {
    slug: "basin-marble",
    category: "basins",
    name: "Marble Basins",
    title: "Marble Basins – Premium Natural Stone Basins",
    description:
      "Marble Basins add a luxurious, natural finish to bathrooms and powder rooms. Carved in custom shapes and sizes.",
    ...typeImage("basins", "Basins", "basin-marble"),
    href: productHref("basin-marble"),
  },
  {
    slug: "basin-ceramic",
    category: "basins",
    name: "Ceramic Basins",
    title: "Ceramic Basins – Classic Wash Basin Collection",
    description:
      "Ceramic Basins offer a clean, classic finish for bathrooms of every style. Durable glazes and a range of shapes available.",
    ...typeImage("basins", "Basins", "basin-ceramic"),
    href: productHref("basin-ceramic"),
  },
  {
    slug: "basin-customizable",
    category: "basins",
    name: "Customizable Basins",
    title: "Customizable Basins – Bespoke Wash Basins",
    description:
      "Customizable Basins are designed to your exact shape, size and finish. A bespoke choice for distinctive bathroom design.",
    ...typeImage("basins", "Basins", "basin-customizable"),
    href: productHref("basin-customizable"),
  },

  // ───────────────────────── Planters ─────────────────────────
  {
    slug: "planters",
    category: "planters",
    name: "Planters",
    title: "Designer Planters in India – Architectural Garden & Interior Planters",
    description:
      "Planters bring greenery and structure to gardens, lobbies and facades. By Devyora manufactures ceramic, concrete, FRP, terracotta and marble planters in custom sizes and finishes.",
    ...materialImage("planters", "Planters"),
    href: materialHref("planters"),
  },
  {
    slug: "planter-ceramic",
    category: "planters",
    name: "Ceramic Planters",
    title: "Ceramic Planters – Glazed Garden & Interior Planters",
    description:
      "Ceramic Planters bring a glazed, decorative finish to gardens and interiors. Durable and available in a range of colours and sizes.",
    ...typeImage("planters", "Planters", "planter-ceramic"),
    href: productHref("planter-ceramic"),
  },
  {
    slug: "planter-concrete",
    category: "planters",
    name: "Concrete Planters",
    title: "Concrete Planters – Durable Architectural Planters",
    description:
      "Concrete Planters offer a solid, architectural presence for gardens, facades and public spaces. Custom sizes and finishes available.",
    ...typeImage("planters", "Planters", "planter-concrete"),
    href: productHref("planter-concrete"),
  },
  {
    slug: "planter-frp",
    category: "planters",
    name: "FRP Planters",
    title: "FRP Planters – Lightweight Large-Format Planters",
    description:
      "FRP Planters deliver the look of concrete or stone at a fraction of the weight. Ideal for large-format and rooftop installations.",
    ...typeImage("planters", "Planters", "planter-frp"),
    href: productHref("planter-frp"),
  },
  {
    slug: "planter-terracotta",
    category: "planters",
    name: "Terracotta Planters",
    title: "Terracotta Planters – Classic Clay Garden Planters",
    description:
      "Terracotta Planters bring warmth and natural texture to gardens and interiors. Durable, breathable and available in custom sizes.",
    ...typeImage("planters", "Planters", "planter-terracotta"),
    href: productHref("planter-terracotta"),
  },
  {
    slug: "planter-marble",
    category: "planters",
    name: "Marble Planters",
    title: "Marble Planters – Premium Natural Stone Planters",
    description:
      "Marble Planters bring an elegant, long-lasting finish to gardens and interiors. Custom sizes and finishes available from By Devyora.",
    ...typeImage("planters", "Planters", "planter-marble"),
    href: productHref("planter-marble"),
  },

  // ───────────────────────── Brass ─────────────────────────
  {
    slug: "brass",
    category: "brass",
    name: "Brass",
    title: "Brass Antiques in India – Handcrafted Decorative Brass Elements",
    description:
      "Brass antiques add a heritage, handcrafted charm to interiors and facades. By Devyora offers finely detailed brass decorative pieces finished by skilled artisans.",
    ...materialImage("brass", "Brass"),
    href: materialHref("brass"),
  },
  {
    slug: "brass-antiques",
    category: "brass",
    name: "Brass Antiques",
    title: "Brass Antiques – Handcrafted Decorative Brass Pieces",
    description:
      "Brass Antiques bring heritage detailing and handcrafted finishing to interiors and facades. Each piece finished by skilled artisans at By Devyora.",
    ...typeImage("brass", "Brass", "brass-antiques"),
    href: productHref("brass-antiques"),
  },
];

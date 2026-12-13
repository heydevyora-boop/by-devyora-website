/**
 * SEO keyword targeting for material and product pages — titles, meta
 * descriptions and body copy, keyed by material slug (MATERIAL_SEO_KEYWORDS)
 * and by product-type slug (PRODUCT_TYPE_SEO, matching ProductType.slug in
 * lib/product-types.ts). Looked up by generateMetadata/page bodies in
 * app/(site)/materials/[slug]/page.tsx and app/(site)/products/[slug]/page.tsx
 * so every material and sub-product targets its own installation/technique
 * keyword phrase rather than one generic sentence repeated everywhere.
 *
 * Editing or adding content/design here only changes text — it doesn't
 * affect routing, data fetching or layout.
 */

export type MaterialSeoEntry = {
  /** Appended to the material name in the page <title>, e.g. "GRC — <titleKeyword>". */
  titleKeyword: string;
  /** Meta description — overrides the database tagline/description for this field only. */
  description: string;
};

export const MATERIAL_SEO_KEYWORDS: Record<string, MaterialSeoEntry> = {
  grc: {
    titleKeyword: "GRC Facade Installation & Panel Fixing",
    description:
      "GRC facade installation techniques, panel fixing methods and mould making process for lightweight, curved architectural cladding — made to drawing by By Devyora.",
  },
  frp: {
    titleKeyword: "FRP Canopy & Cladding Installation",
    description:
      "FRP canopy installation techniques, cladding panel fixing methods and gelcoat finishing process for lightweight architectural elements — made to drawing by By Devyora.",
  },
  terracotta: {
    titleKeyword: "Terracotta Rainscreen & Jali Installation",
    description:
      "Terracotta rainscreen cladding systems, baguette installation methods and jali screen installation for natural clay facades — made to drawing by By Devyora.",
  },
  wpc: {
    titleKeyword: "WPC Decking & Cladding Installation",
    description:
      "WPC decking installation techniques, cladding board fixing methods and pergola construction process for durable, waterproof composite outdoor systems by By Devyora.",
  },
  uhpc: {
    titleKeyword: "UHPC Panel Installation & Fixing",
    description:
      "UHPC wall panel installation techniques, panel fixing and anchoring methods for ultra high performance concrete cladding systems by By Devyora.",
  },
  marble: {
    titleKeyword: "Marble Inlay & Cladding Installation",
    description:
      "Marble inlay installation techniques, capital and cornice fixing methods and wall cladding systems for architectural marble by By Devyora.",
  },
  "grg-pop": {
    titleKeyword: "GRG POP Ceiling & Cornice Installation",
    description:
      "GRG POP ceiling installation techniques, cornice fixing methods and wall panel installation systems for lightweight decorative mouldings by By Devyora.",
  },
  planters: {
    titleKeyword: "Architectural Planter Installation",
    description:
      "Large outdoor planter installation methods with drainage detailing for architectural planters — commercial planter systems for landscape by By Devyora.",
  },
  "wall-art": {
    titleKeyword: "Wall Art Installation & Mounting",
    description:
      "Wall art installation techniques for interiors, concrete and UV printed wall art mounting and fixing systems by By Devyora.",
  },
  brass: {
    titleKeyword: "Brass Antique Installation & Fixing",
    description:
      "Brass antique installation and fixing methods, decorative brass element mounting techniques and surface finishing process by By Devyora.",
  },
  "handmade-ceramics": {
    titleKeyword: "Handmade Ceramic Tile & Basin Installation",
    description:
      "Handmade ceramic tile installation techniques, mural fixing methods and basin installation for artisan ceramic surfaces by By Devyora.",
  },
  terrazzo: {
    titleKeyword: "Terrazzo Flooring & Inlay Installation",
    description:
      "Terrazzo flooring installation techniques, on-site pouring and finishing process and inlay installation methods by By Devyora.",
  },
  "designer-tiles": {
    titleKeyword: "Designer Tile Installation Techniques",
    description:
      "Designer wall tile installation techniques, feature wall tile laying methods and designer floor tile installation by By Devyora.",
  },
  basins: {
    titleKeyword: "Designer Basin Installation & Fixing",
    description:
      "Designer wash basin installation methods, countertop basin fixing techniques and marble, terrazzo, UHPC or ceramic basin installation by By Devyora.",
  },
};

/**
 * One keyword-rich sentence per product type (sub-product), keyed the same
 * way as ProductType.slug in lib/product-types.ts. Used only for type-sample
 * products (see findProductTypeBySlug) — takes priority over their seeded
 * `shortDescription`, which is itself only generic boilerplate ("<Name>,
 * made to drawing."), never hand-authored copy.
 */
export const PRODUCT_TYPE_SEO: Record<string, string> = {
  "grc-pillars": "GRC pillars and columns manufactured in-house by By Devyora. Custom sizes, fluted and plain designs. Supply and installation across India.",
  "grc-capitals": "GRC column capitals manufactured by By Devyora in Corinthian, Ionic, Doric and custom styles. Made to size. Supply across India.",
  "grc-brackets": "Decorative GRC brackets and corbels for balconies, cornices and chajjas. Custom profiles. Manufactured and supplied across India by By Devyora.",
  "grc-jali": "GRC jali screens for facades, boundary walls and balconies. Custom patterns. Manufactured in-house by By Devyora. Supply and installation across India.",
  "grc-cornices": "GRC cornices, mouldings, bands and window surrounds for facades. Custom profiles. Manufactured and supplied across India by By Devyora.",

  "frp-pillars": "FRP pillars and column covers manufactured in-house by By Devyora. Lightweight. Custom styles. Supply across India.",
  "frp-capitals": "FRP capital mounting methods for refined architectural detailing, made to drawing by By Devyora.",
  "frp-brackets": "FRP bracket support systems for structural and decorative applications, made to drawing by By Devyora.",
  "frp-jali": "FRP jali screens manufactured by By Devyora. Ultra-lightweight. Custom patterns. Supply and installation across India.",
  "frp-decorative-screens": "FRP decorative screen installation and FRP jali fixing methods for facades and partitions, made to drawing by By Devyora.",
  "frp-props": "FRP props manufactured by By Devyora for interiors, events and architectural features. Custom designs. Supply across India.",
  "frp-planters": "FRP planters manufactured by By Devyora. Significantly lighter than concrete. Custom sizes. Supply across India.",
  "frp-cornices": "FRP cornices manufactured by By Devyora. Lightweight, crack-resistant. Custom profiles. Supply across India.",

  "wpc-pergolas": "WPC pergolas manufactured by By Devyora. Wood look with composite durability. Outdoor suitable. Supply across India.",
  "wpc-gazebos": "WPC gazebos manufactured by By Devyora. Custom sizes. Low maintenance. Supply across India.",
  "wpc-deck-flooring": "WPC deck flooring manufactured by By Devyora. Moisture resistant. Suitable for decks, balconies and poolside. Supply across India.",

  "uhpc-wall-panels": "UHPC wall panels manufactured by By Devyora. Higher strength, refined finish. Custom sizes. Supply across India.",
  "uhpc-pillars": "UHPC pillar installation techniques for high-strength architectural columns, made to drawing by By Devyora.",
  "uhpc-capitals": "UHPC capital and bracket fixing methods for classical architectural detailing, made to drawing by By Devyora.",
  "uhpc-brackets": "UHPC capital and bracket fixing methods for structural and decorative support, made to drawing by By Devyora.",

  "brass-antiques":
    "Brass antique installation and fixing methods, decorative brass element mounting techniques, brass surface finishing and patina process, brass architectural hardware installation and brass artefact conservation methods, made to drawing by By Devyora.",

  "handmade-ceramic-tiles": "Handmade ceramic tiles by By Devyora. Natural variation. Custom colours. Supply across India.",
  "handmade-ceramic-basins": "Handmade ceramic wash basins by By Devyora. Custom glaze and shape. Supply across India.",
  "handmade-ceramic-murals": "Ceramic mural fixing methods for feature walls and artisan surfaces, made to drawing by By Devyora.",
  "handmade-ceramic-planters": "Handmade glazed ceramic planters by By Devyora. Custom sizes and glazes. Supply across India.",

  "wall-art": "Wall art installation techniques for interiors, made to drawing by By Devyora.",
  "concrete-wall-art": "Concrete wall art and relief panels by By Devyora. Custom designs. Installation guidance. Supply across India.",
  "hand-painted-wall-art": "Hand-painted wall art installation for bespoke, artisan-finished surfaces, made to drawing by By Devyora.",
  "digitally-printed-wall-art": "Digitally and UV printed wall art by By Devyora. Custom sizes and substrates. Supply across India.",
  "uv-printed-wall-art": "UV printed wall art fixing systems for crisp, long-lasting imagery, made to drawing by By Devyora.",
  "frp-wall-art": "FRP wall art and relief panels manufactured by By Devyora. Lightweight for large feature walls. Custom designs. Supply across India.",
  "stone-wall-art": "3D wall art anchoring techniques with outdoor wall art weatherproofing methods, made to drawing by By Devyora.",

  "marble-capitals": "Marble capital fixing for classical architectural detailing, made to drawing by By Devyora.",
  "marble-cornices": "Marble cornice installation for refined architectural transitions, made to drawing by By Devyora.",
  "marble-mandir-interior-marbles": "Marble mandir for home temples and pooja rooms. Made to order by By Devyora. Supply across India.",
  "marble-planters": "Marble planter placement techniques for refined indoor and outdoor spaces, made to drawing by By Devyora.",
  "marble-statues": "Marble statues and murtis made to order by By Devyora. Custom height, stone and base. Supply across India.",
  "marble-wall-art": "Marble and stone wall art panels by By Devyora. Relief and inlay. Custom sizes. Installation guidance provided.",
  "marble-basins": "Marble wash basins made to order by By Devyora. Custom shapes. Supply across India.",
  "marble-inlay-on-site": "Marble inlay flooring done on site by By Devyora's team. Custom patterns. Service across India.",
  "marble-inlay-on-countertop": "Marble inlay tabletops and countertops made by By Devyora. Custom patterns. Supply across India.",

  "grg-pop-plus": "Lightweight GRG moulding process for decorative ceiling and wall elements, made to drawing by By Devyora.",
  "grg-pop-capitals": "GRG capital and bracket mounting methods for decorative interior detailing, made to drawing by By Devyora.",
  "grg-pop-brackets": "GRG capital and bracket mounting methods for structural and decorative support, made to drawing by By Devyora.",
  "grg-pop-cornices": "GRG POP cornices manufactured by By Devyora. Fine detailing, smooth finish, lightweight. Supply across India.",
  "grg-pop-wall-panels": "GRG wall panel fixing methods for decorative interior surfaces, made to drawing by By Devyora.",
  "grg-pop-ceiling-elements": "GRG POP ceiling elements manufactured by By Devyora. Domes, coffers, medallions. Lightweight. Supply across India.",

  "terracotta-planters": "Terracotta planters manufactured by By Devyora. Natural look. Custom sizes. Supply across India.",
  "handmade-terracotta-murals": "Terracotta mural installation techniques for artisan feature walls, made to drawing by By Devyora.",
  "terracotta-cladding-bricks": "Terracotta cladding bricks manufactured by By Devyora. Natural warmth and texture. Custom shades. Supply across India.",
  "terracotta-jali": "Terracotta jali manufactured by By Devyora. Custom patterns. Natural material. Supply across India.",
  "terracotta-flooring": "Terracotta floor tiles manufactured by By Devyora. Natural look. Custom sizes. Supply across India.",
  "terracotta-bricks": "Wire cut and handmade terracotta bricks manufactured by By Devyora. Custom sizes and shades. Supply across India.",

  "terrazzo-on-site-work": "In-situ terrazzo flooring poured and polished on site by By Devyora. Custom chips and colours. Service across India.",
  "terrazzo-casted-tiles": "Terrazzo tiles and slabs manufactured by By Devyora. Custom chips and colours. Supply across India.",
  "terrazzo-inlay-tiles": "Terrazzo tiles and slabs with marble, brass or terracotta inlay. Custom patterns. By Devyora.",
  "customizable-terrazzo": "Custom terrazzo design and casting process with custom terrazzo mix design, made to drawing by By Devyora.",

  "designer-tile-highlighters": "Highlight tile placement techniques for accent walls and feature strips, made to drawing by By Devyora.",
  "flooring-designer-tiles": "Designer floor tile installation using large format designer tile fixing methods, made to drawing by By Devyora.",
  "wall-designer-tiles": "Designer wall tile installation techniques and feature wall tile laying methods, made to drawing by By Devyora.",

  "basin-terrazzo": "Terrazzo wash basins manufactured by By Devyora. Custom chips and colours. Supply across India.",
  "basin-uhpc": "UHPC basin installation methods built for durable, custom basin mounting systems, made to drawing by By Devyora.",
  "basin-marble": "Marble wash basins made to order by By Devyora. Custom shapes. Supply across India.",
  "basin-ceramic": "Ceramic basin installation methods with basin overflow and drainage detailing, made to drawing by By Devyora.",
  "basin-customizable": "Custom basin mounting systems designed to your drawing and specification, made to drawing by By Devyora.",

  "planter-ceramic": "Ceramic planter placement techniques with drainage detailing for architectural planters, made to drawing by By Devyora.",
  "planter-concrete": "Concrete planters manufactured by By Devyora. Custom sizes and finishes. Supply across India.",
  "planter-frp": "FRP planters manufactured by By Devyora. Significantly lighter than concrete. Custom sizes. Supply across India.",
  "planter-terracotta": "Terracotta planters manufactured by By Devyora. Natural look. Custom sizes. Supply across India.",
  "planter-marble": "Marble planter placement techniques for refined indoor and outdoor spaces, made to drawing by By Devyora.",
};

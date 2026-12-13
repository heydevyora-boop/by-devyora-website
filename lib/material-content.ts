/**
 * Hand-authored long-form content per material, sourced from the
 * By_Devyora_MAIN_Products_Only.xlsx workbook (December 2026) and keyed
 * by material slug — same key space as MATERIAL_SEO_KEYWORDS in
 * lib/seo-keywords.ts. Covers all 14 materials shown in the Products nav
 * (lib/material-nav.ts).
 *
 * `title` overrides only the <title> tag (via buildMetadata), never the
 * visible H1 — the page heading stays the plain material name used
 * everywhere else (breadcrumbs, nav, "<Material> in <City>" pages), so it
 * never falls out of sync with those. `body` is the paragraph(s) shown in
 * a dedicated long-form description section; `faqs` render as a dedicated
 * FAQ section with matching FAQPage JSON-LD; `cta` is its closing line.
 */

export type MaterialContent = {
  /** Overrides the <title> tag only (brand suffix added by the site template). */
  title?: string;
  /** Paragraphs of the long-form description section. */
  body: string[];
  faqs: { q: string; a: string }[];
  cta: string;
};

export const MATERIAL_CONTENT: Record<string, MaterialContent> = {
  "basins": {
    title: "Wash Basins – Marble, Terrazzo, Ceramic, UHPC",
    body: [
      "By Devyora manufactures and supplies premium wash basins in multiple materials — marble, terrazzo, handmade ceramic and UHPC — for powder rooms, hotel bathrooms, restaurants and villas. Each material offers a distinct character: natural stone variation in marble, chip texture in terrazzo, artisan glaze in handmade ceramic, and refined high-strength finish in UHPC.",
      "Custom sizes, shapes and (where relevant) glaze or chip colours are available. Tap-hole positions and counter compatibility are coordinated at quotation stage. Plumbing is carried out by your installer. We supply across India for both individual retail orders and hospitality or residential project quantities.",
      "Share preferred material, size, shape, tap-hole requirements and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What basin materials do you offer?", a: "Marble, terrazzo, handmade ceramic and UHPC." },
      { q: "Can shapes and sizes be customised?", a: "Yes, across most materials." },
      { q: "Do you supply basins pan-India?", a: "Yes. Retail and commercial/project quantities." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss basins.",
  },
  "brass": {
    title: "Brass Antiques & Decorative Elements",
    body: [
      "By Devyora offers handcrafted brass antiques and decorative brass elements for interior and architectural accent use. Brass brings warmth, craft character and a sense of permanence to feature areas, furniture accents and selected architectural details.",
      "Custom designs are developed according to the project’s design language. We supply across India for retail feature pieces and selective commercial or hospitality requirements. Share design references, approximate size and quantity for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What brass products do you offer?", a: "Handcrafted decorative brass elements and antique-style pieces." },
      { q: "Can designs be customised?", a: "Yes." },
      { q: "Do you supply across India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss brass elements.",
  },
  "designer-tiles": {
    title: "Designer Tiles – Floor, Wall & Highlighters",
    body: [
      "By Devyora offers designer tiles for flooring, wall cladding and accent highlighting. These are statement tiles used to create feature zones, borders and visual focus within larger tiled or material surfaces.",
      "The range includes flooring designer tiles, wall designer tiles and tile highlighters. Custom designs and formats are developed according to the interior or architectural scheme. We supply both retail quantities for private projects and commercial volumes for hospitality and residential developments across India.",
      "Share application (floor/wall/accent), approximate area, design direction and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What designer tile types do you offer?", a: "Flooring designer tiles, wall designer tiles and accent highlighters." },
      { q: "Can designs be customised?", a: "Yes." },
      { q: "Do you supply across India?", a: "Yes. Retail and commercial quantities." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss designer tiles.",
  },
  "frp": {
    title: "FRP Products in India – Fibre Reinforced Plastic",
    body: [
      "By Devyora manufactures a full range of FRP (Fibre Reinforced Plastic) architectural products in-house and supplies them pan-India. FRP offers a very high strength-to-weight ratio, design flexibility and corrosion resistance, making it ideal where low weight and complex forms are required.",
      "Our FRP range includes pillars, capitals, brackets, jali, decorative screens, props, planters, cornices, window surrounds, borders and wall art. FRP is significantly lighter than GRC or concrete, so it is preferred for upper floors, canopies, interiors, event structures and large facade screens. Finishes can mimic stone, marble or metallic surfaces.",
      "We handle both retail quantities for private projects and bulk commercial orders. Production is fully in-house. UV-stabilised resins and appropriate top coats are used for outdoor durability. Installation support is available through our team for most projects. Share your drawings, reference images and quantities for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What FRP products do you make?", a: "Pillars, capitals, brackets, jali, decorative screens, props, planters, cornices, window elements, borders and wall art." },
      { q: "Why choose FRP over GRC?", a: "FRP is significantly lighter — ideal for upper floors, canopies and weight-sensitive applications." },
      { q: "Do you supply FRP pan-India?", a: "Yes. Manufactured in-house and supplied across India for retail and commercial projects." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP products.",
  },
  "grc": {
    title: "GRC Products in India – Glass Reinforced Concrete",
    body: [
      "By Devyora manufactures a complete range of GRC (Glass Reinforced Concrete) products in-house at our Bhopal facility and supplies them pan-India for residential, commercial, hospitality and institutional projects. GRC is a lightweight yet strong composite of cement, sand, polymers and alkali-resistant glass fibre. It allows intricate architectural forms at a fraction of the weight of traditional concrete or stone.",
      "Our GRC range includes pillars, capitals, brackets, jali screens, cornices, mouldings, window surrounds, borders and planters. Every element is made to the architect’s drawing — size, profile, pattern and finish are fully customisable. We work on both small retail orders for individual villas and large commercial facade packages for hotels, temples and institutions.",
      "Production covers mould making, GRC spray-up or premix casting, controlled curing, hand finishing and dimensional checks at ±2mm tolerance. Our own team handles installation for most projects across India. Whether you need a single set of entrance pillars or a full elevation package, we manufacture and deliver. For a quotation, share drawings or reference images, approximate quantities and project location. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What GRC products do you manufacture?", a: "Pillars, capitals, brackets, jali, cornices, mouldings, window surrounds, borders and planters — all made to drawing." },
      { q: "Do you supply GRC across India?", a: "Yes. We manufacture in Bhopal and supply and install pan-India for both retail and commercial orders." },
      { q: "Is GRC suitable for exterior use?", a: "Yes. GRC is weather-resistant and widely used on external elevations across India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC products.",
  },
  "grg-pop": {
    title: "GRG POP Products – Glass Reinforced Gypsum",
    body: [
      "By Devyora manufactures GRG POP (Glass Reinforced Gypsum) products in-house for interior architectural applications. GRG offers fine detailing, a smooth paintable finish and low weight — ideal for false ceilings, decorative mouldings and interior feature work in homes, hotels, offices and banquet spaces.",
      "Our GRG POP range includes cornices, ceiling elements (domes, coffers, medallions), capitals, brackets, wall panels and related mouldings. Custom profiles and designs are produced to the interior designer’s or architect’s drawing. The low weight makes these elements suitable for standard false-ceiling systems.",
      "We supply both residential retail projects and larger commercial interior packages across India. Share design references, profiles and approximate quantities for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What GRG POP products do you make?", a: "Cornices, ceiling elements (domes, coffers, medallions), capitals, brackets and wall panels." },
      { q: "Is GRG only for interiors?", a: "Yes. Primarily designed for interior ceiling and wall applications." },
      { q: "Do you supply across India?", a: "Yes. Manufactured in-house and supplied pan-India for retail and commercial interiors." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRG POP products.",
  },
  "handmade-ceramics": {
    title: "Handmade Ceramics – Tiles, Basins & Planters",
    body: [
      "By Devyora manufactures handmade ceramics in-house — tiles, basins, planters and murals that carry the slight natural variation of true handcrafted work. Unlike mass-produced sanitaryware or machine tiles, each piece is shaped and glazed by hand.",
      "Our handmade ceramic range includes wall and feature tiles, wash basins, planters and decorative murals. Custom sizes, glaze colours and patterns are available within the range of glazes we work with. These products suit powder rooms, boutique hotels, restaurants, feature walls and selective outdoor use (depending on glaze and climate).",
      "We supply both individual retail orders and small-to-medium commercial quantities across India. Share product type, size, glaze preference and application for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What handmade ceramic products do you make?", a: "Tiles, basins, planters and murals." },
      { q: "Are handmade tiles uniform?", a: "No. Slight variation is normal and part of the handcrafted character." },
      { q: "Do you supply across India?", a: "Yes. Manufactured in-house and supplied pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss handmade ceramics.",
  },
  "marble": {
    title: "Marble Products – Mandir, Statues, Basins, Inlay & More",
    body: [
      "By Devyora manufactures and supplies a range of marble products across India for homes, temples, hotels and premium interiors. Marble offers natural beauty, permanence and a sense of occasion that few materials match.",
      "Our marble range includes home mandirs (pooja units), statues and murtis, wash basins, wall art panels, on-site inlay flooring, inlay tabletops and countertops, capitals, cornices and planters. Most pieces are made to order — sized and finished according to the space and design intent.",
      "On-site inlay work is executed by our own team. Wall art and heavy pieces are supplied with installation guidance. Marble can etch with acids, so sealing and care advice form part of our recommendations. Share your product type, dimensions, design references and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What marble products do you offer?", a: "Mandirs, statues, basins, wall art, on-site inlay flooring, inlay countertops, capitals, cornices and planters." },
      { q: "Is marble inlay done on site?", a: "Floor inlay is executed on site by our team. Countertop inlay is made in the workshop." },
      { q: "Do you supply marble products pan-India?", a: "Yes. Made to order and supplied across India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble products.",
  },
  "planters": {
    title: "Planters – GRC, FRP, Concrete, Ceramic, Terracotta",
    body: [
      "By Devyora manufactures architectural planters in multiple materials — GRC, FRP, concrete, handmade ceramic and terracotta — and supplies them pan-India for lobbies, terraces, gardens, driveways and commercial landscapes. Material choice depends on weight constraints, location (indoor/outdoor/upper floor) and desired finish.",
      "GRC and concrete offer substantial presence; FRP is significantly lighter for terraces and upper floors; ceramic and terracotta bring craft and natural texture. Custom sizes, shapes and finishes are available. Drainage holes can be provided as required. Always check filled weight against structural capacity for elevated locations.",
      "We handle both single retail orders and bulk commercial landscape quantities. Share preferred material, size, quantity, drainage needs and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What planter materials do you offer?", a: "GRC, FRP, concrete, handmade ceramic and terracotta." },
      { q: "Which is lightest for upper floors?", a: "FRP planters are significantly lighter than concrete or GRC." },
      { q: "Do you supply planters pan-India?", a: "Yes. Retail and commercial quantities." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss planters.",
  },
  "terracotta": {
    title: "Terracotta Products – Jali, Cladding, Bricks & More",
    body: [
      "By Devyora manufactures terracotta products in-house and supplies them pan-India for facades, courtyards, gardens and heritage-inspired architecture. Terracotta brings natural warmth, colour variation and texture that ages gracefully in Indian conditions.",
      "Our terracotta range includes jali screens, cladding bricks, flooring tiles, planters, handmade murals and both wire-cut and handmade bricks. Custom patterns, sizes and shades are available. The material performs well outdoors when thickness and fixing are correctly detailed.",
      "We handle both individual retail orders and bulk commercial or institutional quantities. Share your product type, design or pattern preference, approximate quantities and project location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What terracotta products do you make?", a: "Jali, cladding bricks, flooring tiles, planters, murals and wire-cut/handmade bricks." },
      { q: "Is terracotta suitable for exterior use?", a: "Yes. Performs well in most Indian climates when properly detailed." },
      { q: "Do you supply terracotta pan-India?", a: "Yes. Manufactured in-house for retail and commercial projects." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta products.",
  },
  "terrazzo": {
    title: "Terrazzo – On-Site Flooring, Tiles, Inlay & Basins",
    body: [
      "By Devyora offers terrazzo as both an on-site service and a factory-made product range. In-situ terrazzo is poured, cured, ground and polished at your location by our team. Factory-made terrazzo tiles, slabs, inlay tiles and basins are manufactured in-house and supplied pan-India.",
      "Custom chip types, sizes, binder colours and patterns are available. Inlay options include marble, brass and terracotta inserts. Applications cover lobbies, large floor plates, stairs, walls, counters and wash basins. Control joints form part of on-site design discussions; a site visit is usual for poured work.",
      "We serve both residential feature areas and large commercial or institutional floors. Share floor area or product type, colour/chip preference and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What terrazzo options do you offer?", a: "On-site (in-situ) flooring, cast tiles and slabs, inlay tiles, and terrazzo basins." },
      { q: "Is on-site terrazzo seamless?", a: "Control joints are still required and planned in the design." },
      { q: "Do you supply and execute across India?", a: "Yes. Factory products supplied pan-India; on-site work by our team." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terrazzo.",
  },
  "uhpc": {
    title: "UHPC Products – Ultra-High Performance Concrete",
    body: [
      "By Devyora manufactures UHPC (Ultra-High Performance Concrete) products in-house and supplies them pan-India for premium architectural projects. UHPC delivers significantly higher strength, better durability and a finer surface finish than standard GRC or conventional concrete. It is chosen when the project demands superior performance and a refined appearance.",
      "Our UHPC range includes wall panels, pillars, capitals, brackets and basins. Panels can be produced relatively thin while remaining strong, which suits large facade modules and elegant detailing. We work on high-end residential features as well as commercial and institutional facade packages.",
      "Production is controlled in-house from mix design through casting and finishing. Both selective retail feature applications and larger commercial quantities are accepted. Share wall area or element specifications, finish preference and project location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What is the advantage of UHPC over GRC?", a: "Higher strength, better durability and a finer, more refined surface finish." },
      { q: "What UHPC products do you offer?", a: "Wall panels, pillars, capitals, brackets and basins." },
      { q: "Do you supply UHPC across India?", a: "Yes. Manufactured in-house and supplied pan-India for retail and commercial projects." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss UHPC products.",
  },
  "wall-art": {
    title: "Architectural Wall Art – Concrete, FRP, Printed & Stone",
    body: [
      "By Devyora produces architectural wall art in multiple materials for feature walls in hotels, restaurants, offices, residences and public spaces. Options include concrete relief panels, FRP lightweight relief, digitally and UV printed panels, hand-painted work and stone or marble wall art.",
      "Custom designs, sizes and finishes are standard. Concrete and FRP pieces are manufactured in-house; printed work is produced to your high-resolution artwork. For most wall art we provide detailed installation guidance rather than direct installation, especially where panel weight or wall conditions need assessment.",
      "We handle both single feature commissions and commercial quantities. Share wall dimensions, design theme or artwork, preferred material and finish for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What types of wall art do you offer?", a: "Concrete relief, FRP relief, digitally/UV printed, hand-painted and stone/marble wall art." },
      { q: "Do you install wall art?", a: "We provide detailed installation guidance for most types." },
      { q: "Can designs be fully custom?", a: "Yes. Across all material types." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss wall art.",
  },
  "wpc": {
    title: "WPC Products – Wood Plastic Composite",
    body: [
      "By Devyora manufactures WPC (Wood Plastic Composite) products and supplies them pan-India for outdoor and semi-outdoor applications. WPC combines the visual warmth of wood with strong resistance to termites, moisture, fungal attack and weathering — a practical alternative to natural timber in Indian climates.",
      "Our WPC range includes pergolas, gazebos and deck flooring. Custom sizes and configurations are designed for private gardens, hotel landscapes, clubs and commercial outdoor spaces. Maintenance is significantly lower than natural wood.",
      "We accept both individual retail orders and larger commercial project quantities. Share your design intent, key dimensions and site conditions for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What WPC products do you make?", a: "Pergolas, gazebos and deck flooring." },
      { q: "Is WPC suitable for outdoor use?", a: "Yes. Resistant to termites, moisture and weathering." },
      { q: "Do you supply WPC pan-India?", a: "Yes. Retail and commercial quantities both." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss WPC products.",
  },
};

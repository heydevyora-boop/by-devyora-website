/**
 * Hand-authored long-form content per product type, sourced from the
 * By_Devyora_Product_Content_CLEAN.xlsx workbook (December 2026) and keyed
 * by ProductType.slug (lib/product-types.ts) — same key space as
 * PRODUCT_TYPE_SEO in lib/seo-keywords.ts.
 *
 * Only types the workbook actually covers appear here. GRC Jharokha and
 * FRP Jharokha were marked "hold pending business confirmation" in the
 * workbook and are deliberately left out — those two keep their existing
 * generic placeholder copy untouched.
 *
 * `title` overrides only the <title> tag (via buildMetadata), never the
 * visible H1 — the page heading stays the plain product/type name used
 * everywhere else (breadcrumbs, "<Product> in <City>" pages, nav), so it
 * never falls out of sync with those. `body` is the paragraph(s) shown in
 * the long-form description section; `faqs` render as a dedicated FAQ
 * section with matching FAQPage JSON-LD; `cta` is its closing line.
 */

export type ProductTypeContent = {
  /** Overrides the <title> tag only (brand suffix added by the site template). */
  title?: string;
  /** Paragraphs of the long-form description section. */
  body: string[];
  faqs: { q: string; a: string }[];
  cta: string;
};

export const PRODUCT_TYPE_CONTENT: Record<string, ProductTypeContent> = {
  "basin-ceramic": {
    body: [
      "Standard ceramic basin options in the By Devyora range. Related to handmade ceramic basins. Confirm current availability for retail and commercial.",
    ],
    faqs: [
      { q: "Different from handmade?", a: "Refers to standard ceramic options in range." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Custom?", a: "Confirm with representative." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "basin-customizable": {
    body: [
      "Custom basins developed in different materials based on project needs. By Devyora manufactures and supplies across India. Confirm material options with representative.",
    ],
    faqs: [
      { q: "What materials?", a: "Multiple materials based on project needs." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "basin-marble": {
    title: "Marble Wash Basins: Shapes, Care and Fit",
    body: [
      "By Devyora manufactures marble wash basins to order — countertop vessel basins, wall-mounted forms and more elaborately carved shapes — in custom sizes and finishes. Unlike mass-produced sanitaryware, each basin is natural stone with its own character.",
      "Marble can etch when exposed to acids, so sealing and day-to-day care are important. Weight, tap-hole position and counter support must be coordinated with the interior fit-out. Plumbing is handled by your installer. Share overall size, tap-hole requirements, counter type and finish for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Can marble stain or etch?", a: "Yes. Sealing and care help." },
      { q: "Custom shapes and tap holes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble basins.",
  },
  "basin-terrazzo": {
    title: "Terrazzo Basins: Chips, Finish and Care",
    body: [
      "By Devyora manufactures terrazzo basins in-house — cast washbasins that incorporate stone chips in a binder matrix. Round, oval and rectangular forms are produced with custom chip blends and colours for powder rooms, hotel bathrooms and cafes.",
      "Sealing is usually recommended. Size, weight and tap-hole position must be coordinated with the counter design. Share the required dimensions, chip colour preference, counter type and tap-hole details for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Does terrazzo need sealing?", a: "Usually yes; we advise on care." },
      { q: "Custom colours?", a: "Yes." },
      { q: "Heavy?", a: "Can be; plan the counter." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terrazzo basins.",
  },
  "basin-uhpc": {
    body: [
      "UHPC basins offer high strength, refined finish and design flexibility. Manufactured By Devyora in custom shapes for premium bathrooms and hospitality projects. Supplied across India.",
    ],
    faqs: [
      { q: "What is special about UHPC basins?", a: "High strength, refined finish and design flexibility." },
      { q: "Custom shapes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "brass-antiques": {
    body: [
      "Handcrafted decorative brass elements and antique-style pieces By Devyora. Custom designs available. Supplied pan-India.",
    ],
    faqs: [
      { q: "What brass products?", a: "Handcrafted decorative brass elements and antique-style pieces." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "concrete-wall-art": {
    title: "Concrete Wall Art: Relief Panels",
    body: [
      "By Devyora manufactures concrete wall art in-house — cast relief panels in geometric, floral and abstract compositions for feature walls in hotels, restaurants, offices and homes. Custom sizes and surface finishes are available.",
      "We supply the panels and provide installation guidance; we do not normally carry out the installation. Wall strength and panel weight must be checked. Indoor use is standard; outdoor suitability depends on the finish system. Share wall dimensions, design theme, finish preference and any reference for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Do you install?", a: "We provide installation guidance." },
      { q: "Custom designs?", a: "Yes." },
      { q: "Outdoor?", a: "Depends on finish; ask." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss concrete wall art.",
  },
  "customizable-terrazzo": {
    body: [
      "Fully customisable terrazzo — binder, chips, colours and format as required. Covered across on-site and tile terrazzo pages. Manufactured/executed By Devyora pan-India.",
    ],
    faqs: [
      { q: "Full customisation?", a: "Yes. Binder, chips, colours, format." },
      { q: "On-site and tiles both?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "designer-tile-highlighters": {
    body: [
      "Designer tile highlighters — accent tiles to highlight areas on walls or floors. Part of By Devyora designer tile range. Supplied pan-India.",
    ],
    faqs: [
      { q: "What are highlighters?", a: "Accent tiles for highlighting specific areas." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "digitally-printed-wall-art": {
    title: "Digitally and UV Printed Wall Art",
    body: [
      "By Devyora produces digitally and UV-printed wall art to the client's image and required size on rigid or flexible substrates. Applications include offices, hotels, restaurants, retail spaces and residences.",
      "The highest-resolution original file available should be supplied. Substrate type, final size and indoor versus outdoor exposure are confirmed at quotation stage. Installation guidance is provided. Share the image file, desired dimensions, substrate preference and use for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What resolution needed?", a: "Highest available original file." },
      { q: "UV different from digital?", a: "UV cures with light; suits rigid surfaces." },
      { q: "Install?", a: "Guidance provided." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss printed wall art.",
  },
  "flooring-designer-tiles": {
    body: [
      "Designer tiles for flooring applications. Custom designs available. Manufactured/supplied By Devyora pan-India.",
    ],
    faqs: [
      { q: "Custom designs?", a: "Yes." },
      { q: "Use?", a: "Flooring applications." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "frp-borders": {
    body: [
      "FRP borders are horizontal decorative bands for facades and moulding systems. Lightweight alternative to GRC or plaster bands — particularly suitable for high-rise. Manufactured and supplied By Devyora pan-India as part of FRP cornice packages.",
    ],
    faqs: [
      { q: "Suitable for high-rise?", a: "Yes. Low weight makes them ideal." },
      { q: "Pan-India supply?", a: "Yes." },
      { q: "Custom profiles?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "frp-brackets": {
    body: [
      "FRP brackets are lightweight decorative projecting elements manufactured By Devyora for elevations and interior feature work. They offer low weight, corrosion resistance and design flexibility. Supplied pan-India for retail and commercial orders. Detailed content can sit with related FRP structural decoration pages.",
    ],
    faqs: [
      { q: "Are FRP brackets structural?", a: "No. Primarily decorative unless engineered otherwise." },
      { q: "Main advantage?", a: "Low weight, corrosion resistance and design flexibility." },
      { q: "Supply across India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "frp-capitals": {
    body: [
      "FRP capitals are manufactured By Devyora as lightweight decorative tops for columns. They are typically supplied with FRP pillars or ordered separately for existing columns. Content is primarily covered on the FRP Pillars page. Available in classical and modern styles for both retail and commercial projects across India.",
    ],
    faqs: [
      { q: "Are FRP capitals lighter than GRC?", a: "Yes. Much lighter and easier to install." },
      { q: "Outdoor use possible?", a: "Yes, with UV-stabilised resins and proper top coats." },
      { q: "Pan-India supply?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "frp-cornices": {
    title: "FRP Cornices: Lightweight Facade Mouldings",
    body: [
      "By Devyora manufactures FRP cornices in-house and supplies them pan-India. FRP cornices are substantially lighter than GRC or traditional plaster, which makes them safer and faster to install at height and on high-rise facades. They are also more resistant to cracking from minor structural movement.",
      "Classical, contemporary and fully custom profiles are available in running lengths with matching corners and returns. We handle both small residential elevations and large commercial facade packages. Share elevation details, preferred profile and approximate running length for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Advantage of FRP cornices?", a: "Very lightweight, safer at height, resistant to cracking." },
      { q: "Pan-India supply?", a: "Yes. Manufactured in-house for retail and commercial projects." },
      { q: "Classical profiles possible?", a: "Yes. Classical, contemporary and custom profiles available." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP cornices.",
  },
  "frp-decorative-screens": {
    body: [
      "FRP decorative screens are manufactured By Devyora for modern architectural projects. They are lightweight, durable and design-flexible — suitable for full or partial facade treatment. Content is closely related to FRP Jali. Supplied pan-India for retail and commercial projects.",
    ],
    faqs: [
      { q: "Can they be used as full facade cladding?", a: "Yes. Common on modern projects due to low weight and flexibility." },
      { q: "Weather resistant?", a: "Yes, with UV-stabilised resins and proper coating." },
      { q: "Pan-India supply?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "frp-jali": {
    title: "FRP Jali Screens: Lightweight Decorative Screens",
    body: [
      "By Devyora manufactures FRP jali screens in-house and supplies them pan-India for facades, balcony privacy, interior partitions and decorative screens. FRP jali is significantly lighter than GRC equivalent panels, which makes handling and installation easier on higher floors, long spans and lightweight structural systems.",
      "We produce geometric, traditional and contemporary patterns. Panel size, thickness and open area are adjustable to balance privacy, light and airflow. UV-stabilised resins and appropriate top coats are used for exterior durability. Both small residential orders and large commercial facade packages are accepted.",
      "For a quotation, share opening sizes, pattern preference or drawing, total area and site location. Installation support is available. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Advantage of FRP jali over GRC?", a: "Much lighter — easier on higher floors and large spans." },
      { q: "Do you supply pan-India?", a: "Yes. Manufactured in-house and supplied across India for retail and commercial orders." },
      { q: "Custom patterns?", a: "Yes. Fully custom patterns are available." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP jali.",
  },
  "frp-pillars": {
    title: "FRP Pillars, Column Covers and Capitals",
    body: [
      "By Devyora manufactures FRP pillars and column covers in-house and supplies them pan-India. FRP pillars are hollow moulded shells that wrap around a structural column, delivering a classical or decorative appearance at a fraction of the weight of cast concrete or even GRC. This makes them especially suitable for upper floors, canopies, banquet halls, event structures and interior feature columns.",
      "We produce round and square shafts — fluted or plain — with matching capitals and bases in custom heights and diameters. Finish options include stone texture, marble look and metallic effects. Correct resin and top-coat specification depends on whether the application is indoor or fully outdoor and exposed.",
      "We handle both individual retail orders for villas and large commercial quantities. Lightweight performance is the primary reason architects and builders choose FRP for elevated or weight-sensitive locations. Share height, diameter, style reference and quantity for a quotation. Installation support is available through our team. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Why choose FRP over GRC pillars?", a: "FRP is significantly lighter — ideal for upper floors and weight-sensitive applications." },
      { q: "Do you manufacture and supply pan-India?", a: "Yes. Made in-house at Bhopal and supplied across India for retail and commercial orders." },
      { q: "Can FRP pillars look like stone or marble?", a: "Yes. Multiple finish options are available." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP pillars.",
  },
  "frp-planters": {
    title: "FRP Planters: Lightweight Planters for Terraces",
    body: [
      "By Devyora manufactures FRP planters in-house and supplies them pan-India. Because FRP is far lighter than concrete or GRC, these planters are ideal for terraces, upper-floor balconies, podiums and interiors where structural load is a concern.",
      "Custom sizes, shapes and finishes are available. Drainage holes can be added as required by the planting design. We fulfil both individual retail orders and bulk commercial landscape requirements. Share overall size, quantity, drainage preference and the location of use for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Are FRP planters lighter than concrete?", a: "Yes, significantly — suitable for terraces and upper floors." },
      { q: "Do you supply across India?", a: "Yes. Manufactured in-house and supplied pan-India." },
      { q: "Drainage holes available?", a: "Yes, as required." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP planters.",
  },
  "frp-props": {
    title: "FRP Props: Lightweight Decorative Elements",
    body: [
      "By Devyora manufactures FRP props in-house for use across India. These are lightweight decorative or supporting elements used in interiors, exhibitions, events, retail displays and architectural feature work where complex form and low weight are both required. FRP allows complex three-dimensional shapes at very low weight, so props are easy to transport, position and install compared with timber, plaster or concrete alternatives that would require heavier handling and stronger support structures. Fully custom designs are standard. Shape, size, surface finish and colour are made to your concept or drawing so that the prop matches the overall design language of the space or event. We supply single feature pieces for retail or interior projects as well as bulk quantities for events, exhibitions and commercial fit-outs. Temporary and permanent installation specifications can both be accommodated depending on the resin system and finish selected for the application. Share design reference, key dimensions and quantity for a quotation. Call or WhatsApp +91 6356 535 315 to discuss FRP props.",
    ],
    faqs: [
      { q: "What are FRP props used for?", a: "Interiors, events, exhibitions, retail displays and architectural feature work." },
      { q: "Custom designs possible?", a: "Yes. Shape, size and finish are fully customisable." },
      { q: "Retail and commercial both?", a: "Yes. We handle both single pieces and bulk orders." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP props.",
  },
  "frp-wall-art": {
    title: "FRP Wall Art: Lightweight Relief Panels",
    body: [
      "By Devyora manufactures FRP wall art in-house — moulded relief panels and sculptural pieces that are light enough for large feature walls in hotels, restaurants, lobbies, offices and event spaces. FRP delivers complex relief and form at a fraction of the weight of stone or concrete.",
      "Custom sizes, painted finishes and metallic effects are available. We normally provide detailed installation guidance rather than direct installation, especially for large or heavy compositions. Both single feature pieces and commercial quantities are produced. Share wall dimensions, design theme, preferred finish and any reference images for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Is FRP wall art light?", a: "Yes. Significantly lighter than stone or concrete." },
      { q: "Do you install?", a: "We provide detailed installation guidance." },
      { q: "Custom designs?", a: "Yes. Relief panels, murals and sculptural pieces to design." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP wall art.",
  },
  "frp-window": {
    body: [
      "FRP window surrounds and decorative window elements are manufactured By Devyora for exterior and interior use. Lighter than GRC equivalents, they are easier to handle on upper floors and large openings. Supplied pan-India as part of facade packages or standalone.",
    ],
    faqs: [
      { q: "Do you make FRP window surrounds?", a: "Yes. For exterior and interior applications." },
      { q: "Lighter than GRC?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grc-borders": {
    body: [
      "GRC borders (also called bands or string courses) are horizontal decorative lines used on facades between floors, around openings or as part of cornice systems. At By Devyora these are manufactured and supplied as part of the GRC Cornices & Mouldings package so the elevation stays visually consistent. Available for both retail and commercial projects across India.",
    ],
    faqs: [
      { q: "Are borders made with cornices?", a: "Yes. Usually designed together for consistency." },
      { q: "Pan-India supply?", a: "Yes." },
      { q: "Custom profiles?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grc-brackets": {
    title: "GRC Brackets and Corbels: Types and Use",
    body: [
      "By Devyora manufactures GRC brackets, also known as corbels or consoles, in-house and supplies them pan-India for residential and commercial elevations. These projecting decorative blocks sit under balconies, cornices, chajjas, sunshades, pergola beams and window heads, adding depth and classical or contemporary character to the facade. We cast scroll consoles, stepped corbels and plain geometric blocks. Projection, height, profile and spacing are made to your drawing. Brackets can be supplied in a single size or as a graded set for a continuous run. GRC brackets are treated as non-structural decorative elements unless your structural engineer specifically designs them for load. In load-bearing cases, engineered steel fixing is planned separately from the GRC piece itself. We handle both small villa orders and long commercial facade runs. Production includes custom moulds, GRC casting, curing and finishing. For a quotation, share the number of brackets, required projection and height, a reference photo or profile, and the element they will sit under. Installation is available through our team for most projects across India. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Do GRC brackets carry the balcony load?", a: "No. The slab or frame carries the load. Brackets are decorative unless engineered otherwise." },
      { q: "Do you supply across India in retail and bulk?", a: "Yes. We manufacture in-house and supply pan-India for both retail and commercial quantities." },
      { q: "Can you match brackets to my cornice?", a: "Yes. Send the cornice profile or a clear photo." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC brackets.",
  },
  "grc-capitals": {
    title: "GRC Column Capitals: Styles and Sizing",
    body: [
      "By Devyora manufactures GRC capitals in-house and supplies them across India for new columns as well as existing pillars, gate posts and pilasters that need a finished decorative top. A capital is the crowning element of a column — it completes the classical or modern look of entrances, boundary walls, porticos and heritage-style facades.",
      "We produce Corinthian, Ionic, Doric, Tuscan-inspired, lotus, floral and plain modern capitals. Each capital is sized to the finished column diameter and the space available above it. Capitals can be supplied as single pieces or in sections for easier handling and installation on site. We accept both single retail orders and bulk commercial quantities for large projects.",
      "Because mould making, casting and finishing happen under one roof, the neck size and bearing surface are matched accurately to your column. Share the top diameter of the column, preferred style or a reference photo, quantity, and a clear photo of the existing column head. We will confirm the fixing method before casting. Installation support is available through our team. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Can a capital be fitted to an existing column?", a: "Yes. That is a common use. We confirm fixing from your photos and measurements." },
      { q: "Do you manufacture and supply pan-India?", a: "Yes. GRC capitals are made in-house at Bhopal and supplied across India in retail and commercial quantities." },
      { q: "Can I order only capitals without pillars?", a: "Yes. Capitals can be ordered separately." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC capitals.",
  },
  "grc-cornices": {
    title: "GRC Cornices, Mouldings and Window Surrounds",
    body: [
      "By Devyora manufactures GRC cornices, mouldings, facade bands and decorative window surrounds in-house and supplies them pan-India. Cornices are the projecting horizontal mouldings that finish roof edges, parapets and floor-level bands. Together with window surrounds and string courses they give an elevation clear lines and classical or modern detailing.",
      "We produce stepped, dentil, floral and plain modern profiles in running lengths, complete with matching corners, returns and window surrounds. Deeper profiles read better from a distance on taller buildings. Joint locations are planned at the design stage; on site the joints are filled and painted so the finished run appears continuous.",
      "We serve both individual home elevations and large commercial or institutional facades. All profiles are made to the architect's drawing. Window surrounds and related GRC window elements can be included in the same package for design consistency. Share the elevation drawing, approximate running length, preferred profile or photo, and number of external corners. Installation support is available. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Can you match an existing cornice?", a: "Yes. Send a section sample, drawing or clear photos with measurements." },
      { q: "Do you supply GRC cornices across India?", a: "Yes. Manufactured in-house and supplied pan-India for retail and commercial projects." },
      { q: "Do you also make window surrounds?", a: "Yes, and GRC windows with installation. Share the opening sizes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC cornices.",
  },
  "grc-jali": {
    title: "GRC Jali Screens: Patterns, Open Area, Fixing",
    body: [
      "By Devyora manufactures GRC jali screens in-house and supplies them across India for building facades, boundary walls, balcony privacy screens, staircase shafts, AC enclosures and interior partitions. A jali is a perforated architectural screen that filters light, allows controlled airflow and provides privacy while giving the elevation a distinctive patterned character.",
      "We cast geometric, Mughal-inspired, floral and fully contemporary patterns. Panel size, thickness, open area percentage and surface finish are all adjustable. Tighter patterns increase privacy and reduce airflow; more open patterns do the opposite. Large facade installations are typically fixed to a sub-frame designed by your engineer. Smaller panels can be set in grooves, locked between pillars or mounted on a light frame.",
      "We work on individual residential projects as well as large commercial and institutional facade packages. Everything is produced under one roof — mould making, casting, curing and finishing. Our team installs for most projects pan-India. For a quotation, share opening sizes, desired pattern or drawing, privacy-versus-airflow priority, total area and site location. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "How much light and air does a jali let through?", a: "It depends on the open area of the pattern. Tell us your priority and we propose a suitable design." },
      { q: "Do you manufacture and supply GRC jali pan-India?", a: "Yes. Made in-house at Bhopal and supplied with installation support across India for retail and commercial orders." },
      { q: "Can the pattern be fully custom?", a: "Yes. Customisation is our specialty. Send a drawing or reference image." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC jali.",
  },
  "grc-planters": {
    title: "GRC Planters: Sizes and Finishes",
    body: [
      "By Devyora manufactures GRC planters in-house and supplies them pan-India for hotel lobbies, residential terraces, podium gardens, driveways and entrance courts. GRC planters offer the visual presence of large architectural containers at a lower weight than solid concrete, with full freedom of shape and surface finish. We cast round, square, rectangular trough and tapered forms, plain or with relief detail, in custom diameters, heights and finishes. Drainage holes can be provided according to the planting scheme. For tall planters in exposed or windy locations we advise on anchoring. Always verify the filled weight against the structural capacity of the slab or terrace before placement. We fulfil single retail orders for private homes as well as bulk quantities for hotels, townships and commercial landscapes. Production from mould to finished piece is fully in-house. For a quotation, share the required diameter and height, quantity, drainage preference, finish and the location where the planters will stand. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Do GRC planters have drainage holes?", a: "We provide them as needed based on plant and location." },
      { q: "Do you supply across India?", a: "Yes. Manufactured in-house and supplied pan-India for retail and commercial orders." },
      { q: "Can sizes be customised?", a: "Yes. Diameter, height, shape and finish are fully customisable." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC planters.",
  },
  "grc-pillars": {
    title: "GRC Pillars and Columns for Entrances",
    body: [
      "By Devyora manufactures GRC pillars in-house at our integrated Bhopal facility and supplies them pan-India for residential villas, commercial buildings, hotels, temples and institutional projects. A GRC pillar is a decorative casing fitted around a structural RCC or steel column. It gives entrances, porticos, gate pillars and facades a classical, Rajasthani or contemporary appearance without the weight and cost of solid stone or concrete columns.",
      "We work comfortably on both small retail quantities for individual homes and large commercial orders involving dozens or hundreds of pillars. Every piece is made to the architect's drawing. Height, finished diameter, fluted or plain shaft, base profile and capital style are all customisable. Matching capitals and bases are cast in the same production run so proportions stay consistent across the set.",
      "Our process covers drawing review, CNC mould making, GRC spray-up, controlled curing, hand finishing and dimensional QC at ±2mm tolerance. We also handle installation through our own team for most projects across India. For a clear quotation, share column height, finished diameter, style or reference photo, quantity, and whether the location is indoor, outdoor or coastal. Call or WhatsApp +91 6356 535 315 to discuss your GRC pillar requirement.",
    ],
    faqs: [
      { q: "Is a GRC pillar structural?", a: "Usually no. It is a decorative casing around the structural column, unless your engineer specifies otherwise." },
      { q: "Do you supply GRC pillars across India?", a: "Yes. We manufacture in Bhopal and supply and install pan-India for both retail and commercial orders." },
      { q: "Can you match an existing pillar design?", a: "Yes. Send photos with measurements and we prepare a drawing for approval before casting." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRC pillars.",
  },
  "grc-window": {
    body: [
      "GRC window surrounds and decorative window elements are manufactured By Devyora as part of complete facade packages along with cornices and bands. Content for this product lives on the GRC Cornices & Mouldings page. We supply and install GRC window elements for residential and commercial projects across India in both retail and bulk quantities. Share opening sizes and design reference for inclusion in your facade quotation.",
    ],
    faqs: [
      { q: "Do you make complete GRC window surrounds?", a: "Yes. Often supplied with cornices and bands as a package." },
      { q: "Is installation available?", a: "Yes, through our team for most projects." },
      { q: "Retail and commercial both?", a: "Yes. We handle both small and large orders." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grg-pop-brackets": {
    body: [
      "GRG POP brackets for interior decorative work. Lightweight and ideal for ceilings and feature interiors. Manufactured and supplied By Devyora.",
    ],
    faqs: [
      { q: "Suitable for ceilings?", a: "Yes. Lightweight for interior decorative work." },
      { q: "Custom?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grg-pop-capitals": {
    body: [
      "GRG POP capitals for interior columns and decorative interiors. Lightweight and fine-finished. Manufactured By Devyora and supplied pan-India.",
    ],
    faqs: [
      { q: "Indoor use?", a: "Yes. Primarily interiors." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grg-pop-ceiling-elements": {
    title: "GRG POP Ceiling Elements: Domes, Coffers & Features",
    body: [
      "By Devyora manufactures GRG POP ceiling elements in-house — domes, coffers, central medallions, decorative beams and fully custom ceiling features. The low weight of GRG makes these elements suitable for safe installation on standard false-ceiling systems.",
      "Custom designs are developed for residential living rooms, hotel suites, banquet halls and commercial lobbies. Supplied pan-India in both retail and project quantities. Share design reference, ceiling type and key dimensions for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "What ceiling elements do you make?", a: "Domes, coffers, medallions, beams and custom features." },
      { q: "Safe for false ceilings?", a: "Yes. Lightweight design." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRG ceiling elements.",
  },
  "grg-pop-cornices": {
    title: "GRG POP Cornices for Interiors",
    body: [
      "By Devyora manufactures GRG POP cornices in-house for interior ceiling and wall junctions. Glass Reinforced Gypsum offers fine detailing, a smooth paintable finish and low weight — ideal for false ceilings and decorative interior runs in homes, offices, hotels and banquet spaces.",
      "Custom profiles are produced to the interior designer's or architect's drawing. We supply both individual residential projects and larger commercial interior packages across India. Share profile preference and approximate running length for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Advantage of GRG cornices?", a: "Fine detailing, smooth finish and lightweight for interiors." },
      { q: "Custom profiles?", a: "Yes." },
      { q: "Pan-India supply?", a: "Yes. Retail and commercial." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss GRG POP cornices.",
  },
  "grg-pop-plus": {
    body: [
      "GRG POP Plus is an enhanced Glass Reinforced Gypsum formulation manufactured By Devyora for finer detailing and smoother finish on ceilings, walls and mouldings. Primarily for interior use. Supplied pan-India for retail and commercial interior projects.",
    ],
    faqs: [
      { q: "What is GRG POP Plus?", a: "Enhanced GRG for finer detailing and smoother finish." },
      { q: "Indoor only?", a: "Primarily interior applications." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "grg-pop-wall-panels": {
    body: [
      "GRG POP wall panels for interior feature walls and decorative panelling. Manufactured By Devyora. Lightweight with fine finish. Supplied pan-India.",
    ],
    faqs: [
      { q: "Use?", a: "Interior feature walls and decorative panelling." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "hand-painted-wall-art": {
    body: [
      "Hand-painted wall art By Devyora. Fully custom artwork for feature walls. Supplied pan-India.",
    ],
    faqs: [
      { q: "Fully custom?", a: "Yes. Hand-painted to design or reference." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Install?", a: "Guidance provided." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "handmade-ceramic-basins": {
    title: "Handmade Ceramic Basins: Glaze and Shape",
    body: [
      "By Devyora manufactures handmade ceramic basins in-house. Each basin is hand-shaped and glazed, so it carries the slight irregularities that distinguish artisan ceramics from factory sanitaryware. Vessel and countertop forms are produced in custom glazes, sizes and shapes for powder rooms, boutique hotels, restaurants and villas.",
      "Share overall size, preferred glaze colour or reference, counter type and tap-hole requirements for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Different from regular sanitaryware?", a: "Yes. Hand-shaped with natural variation." },
      { q: "Custom glaze?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss handmade ceramic basins.",
  },
  "handmade-ceramic-murals": {
    body: [
      "Handmade ceramic murals crafted By Devyora for feature walls. Fully custom. Supplied pan-India.",
    ],
    faqs: [
      { q: "Fully custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Use?", a: "Feature walls and decorative surfaces." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "handmade-ceramic-planters": {
    title: "Handmade Ceramic Planters: Glazes and Sizes",
    body: [
      "By Devyora manufactures handmade ceramic planters in-house — glazed, kiln-fired containers in custom sizes and glaze colours. Forms include round, bowl and taller profiles suitable for entrances, balconies, restaurants and garden settings.",
      "Drainage holes can be provided. Suitability for permanent outdoor exposure depends on the specific glaze and local climate; we advise case by case. Share size, glaze preference, drainage needs and quantity for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Drainage available?", a: "Yes." },
      { q: "Outdoor use?", a: "Depends on glaze and climate; ask for your location." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss ceramic planters.",
  },
  "handmade-ceramic-tiles": {
    title: "Handmade Ceramic Tiles: Variation and Use",
    body: [
      "By Devyora manufactures handmade ceramic tiles in-house — plain glazed and hand-painted tiles in custom sizes, colours and patterns. Because each tile is shaped and finished by hand, slight variation in size and glaze is normal and is regarded as part of the product's character.",
      "These tiles are used on feature walls, splashbacks, entrances and selected flooring (only when the tile is rated for floor use). Extra quantity should be ordered to allow for variation and cutting waste. Share approximate area, preferred size, glaze or colour direction and whether the application is wall or floor. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Are handmade tiles uniform?", a: "No. Small variation is normal and part of the character." },
      { q: "Custom colours?", a: "Yes, within glaze ranges." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss handmade ceramic tiles.",
  },
  "handmade-terracotta-murals": {
    body: [
      "Handmade terracotta murals crafted By Devyora for feature walls and heritage-inspired interiors/exteriors. Fully custom designs. Supplied pan-India.",
    ],
    faqs: [
      { q: "Fully custom?", a: "Yes. Handcrafted to design or reference." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Outdoor?", a: "Confirm based on detailing and location." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "marble-basins": {
    title: "Marble Wash Basins: Shapes, Care and Fit",
    body: [
      "By Devyora manufactures marble wash basins to order — countertop vessel basins, wall-mounted forms and more elaborately carved shapes — in custom sizes and finishes. Unlike mass-produced sanitaryware, each basin is natural stone with its own character.",
      "Marble can etch when exposed to acids, so sealing and day-to-day care are important. Weight, tap-hole position and counter support must be coordinated with the interior fit-out. Plumbing is handled by your installer. Share overall size, tap-hole requirements, counter type and finish for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Can marble stain or etch?", a: "Yes. Sealing and care help." },
      { q: "Custom shapes and tap holes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble basins.",
  },
  "marble-capitals": {
    body: [
      "Marble capitals manufactured By Devyora for premium columns. Custom sizes to column dimensions. Supplied pan-India for selective retail and commercial projects.",
    ],
    faqs: [
      { q: "Custom sizes?", a: "Yes. Made to column dimensions." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Premium applications?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "marble-cornices": {
    body: [
      "Marble cornices for premium interior and protected exterior applications. Manufactured By Devyora. Custom profiles available.",
    ],
    faqs: [
      { q: "Interior and exterior?", a: "Primarily premium interior and protected exterior." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "marble-inlay-on-countertop": {
    title: "Marble Inlay Tabletops and Countertops",
    body: [
      "By Devyora manufactures marble inlay tabletops and countertops in our workshop. Floral and geometric inlays, decorative borders and fully custom compositions are set into polished stone tops for tables, consoles, vanities and counters.",
      "Pieces are made to order and then fitted onto a supported base at site. Marble remains sensitive to acidic substances, so sealing and appropriate use (especially in kitchens) should be discussed. Share overall size, shape, inlay pattern, intended use and preferred stone colours for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Suitable for kitchens?", a: "Can etch with acids; sealing and care help." },
      { q: "Custom patterns?", a: "Yes." },
      { q: "Made where?", a: "In our workshop, then fitted on site." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble inlay countertops.",
  },
  "marble-inlay-on-site": {
    title: "Marble Inlay Flooring: On-Site Work",
    body: [
      "By Devyora executes marble inlay flooring on site with our own team. We create medallions, borders, geometric patterns and floral compositions using selected marbles and stones, cut and set into the floor of your lobby, living area, temple or entrance.",
      "Because the work is done in place, the final pattern is tailored to the actual space. Substrate condition and levelling are critical; a site visit is normally required before final quotation. Share floor plan, approximate area, pattern reference or concept, stone preferences and site location. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Is this a service?", a: "Yes. Done on site by our team." },
      { q: "Custom patterns?", a: "Yes." },
      { q: "Can it go on existing floor?", a: "Depends on substrate; site visit needed." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble inlay flooring.",
  },
  "marble-mandir-interior-marbles": {
    title: "Marble Mandir for Home: Designs and Options",
    body: [
      "By Devyora manufactures marble mandirs to order and delivers them across India as finished units for home temples and pooja rooms. The product typically includes dome or shikhar elements, arches, pillars, carved panels and deity bases, all sized to the available pooja space.",
      "Clients should measure the pooja room dimensions, the size of the main deity and the clear ceiling height. Carving level, marble selection and any integrated lighting are chosen at the design stage. The unit is delivered ready; the receiving floor must be level and structurally adequate for the weight. Share space dimensions, style preference, marble type and city for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Is it made to order?", a: "Yes. Delivered as a finished unit." },
      { q: "Can design be customised?", a: "Yes." },
      { q: "Installation?", a: "Delivered finished; ask about placement support." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble mandir.",
  },
  "marble-planters": {
    body: [
      "Marble planters for premium indoor and selective outdoor applications. Heavy when filled — plan floor load. Manufactured By Devyora.",
    ],
    faqs: [
      { q: "Heavy when filled?", a: "Yes. Plan floor load capacity." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "marble-statues": {
    title: "Marble Statues and Murtis: What to Choose",
    body: [
      "By Devyora manufactures marble statues and murtis to order — deities, saints, animals and decorative figures — in custom heights and finishes. Pieces are supplied across India for temples, gardens, residences and hospitality projects.",
      "Accurate reference images help us get face, posture and proportions right. Heavy sculptures require a stable plinth and a planned delivery route. Pedestals and bases can be supplied as part of the order. Share subject, desired height, reference images, marble preference and delivery location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Can a statue be made to my reference?", a: "Yes. Send images for face and posture accuracy." },
      { q: "Base available?", a: "Yes." },
      { q: "Timeline?", a: "Varies by size and carving; confirmed with quotation." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble statues.",
  },
  "marble-wall-art": {
    title: "Marble and Stone Wall Art Panels",
    body: [
      "By Devyora manufactures marble and stone wall art panels to order — carved relief panels, floral and geometric compositions, and inlaid designs in custom sizes. These pieces turn plain walls into focal features in lobbies, temples, hotels and private residences.",
      "We provide detailed installation guidance rather than carrying out the installation ourselves. Panel weight must be checked against the wall's load capacity. Share wall dimensions, design theme, desired relief depth and any reference images for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Do you install wall art?", a: "We provide installation guidance." },
      { q: "Custom designs?", a: "Yes." },
      { q: "How heavy?", a: "Depends on size and thickness; we advise before dispatch." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss marble wall art.",
  },
  "planter-ceramic": {
    body: [
      "Ceramic planters in the By Devyora range. Custom sizes available. Supplied pan-India.",
    ],
    faqs: [
      { q: "Custom sizes?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
      { q: "Drainage?", a: "Available as required." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "planter-concrete": {
    title: "Concrete Planters: Weight, Sizes and Finish",
    body: [
      "By Devyora manufactures concrete planters in-house — substantial cast containers for plazas, driveways, commercial landscapes and large gardens. Square, round and trough forms are available with smooth or textured finishes.",
      "These planters are heavy; floor or pavement load capacity and lifting arrangements must be planned. Drainage holes can be provided. Both single orders and bulk commercial quantities are accepted. Share size, quantity, finish and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Are they heavy?", a: "Yes. Plan floor load and lifting." },
      { q: "Drainage?", a: "Available." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss concrete planters.",
  },
  "planter-frp": {
    title: "FRP Planters: Lightweight Planters for Terraces",
    body: [
      "By Devyora manufactures FRP planters in-house and supplies them pan-India. Because FRP is far lighter than concrete or GRC, these planters are ideal for terraces, upper-floor balconies, podiums and interiors where structural load is a concern.",
      "Custom sizes, shapes and finishes are available. Drainage holes can be added as required by the planting design. We fulfil both individual retail orders and bulk commercial landscape requirements. Share overall size, quantity, drainage preference and the location of use for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Are FRP planters lighter than concrete?", a: "Yes, significantly — suitable for terraces and upper floors." },
      { q: "Do you supply across India?", a: "Yes. Manufactured in-house and supplied pan-India." },
      { q: "Drainage holes available?", a: "Yes, as required." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss FRP planters.",
  },
  "planter-marble": {
    body: [
      "Marble planters for premium indoor and selective outdoor applications. Heavy when filled — plan floor load. Manufactured By Devyora.",
    ],
    faqs: [
      { q: "Heavy when filled?", a: "Yes. Plan floor load capacity." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "planter-terracotta": {
    title: "Terracotta Planters: Natural Clay Planters",
    body: [
      "By Devyora manufactures terracotta planters and supplies them pan-India for gardens, entrances, courtyards and outdoor hospitality spaces. Natural terracotta brings warmth, texture and a timeless material character that works in both traditional and contemporary landscapes.",
      "Custom sizes are available. The material performs well outdoors when properly detailed. We handle single retail orders as well as bulk quantities for commercial landscapes. Share required size and quantity for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Outdoor suitable?", a: "Yes. Natural terracotta performs well outdoors with proper detailing." },
      { q: "Custom sizes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes. Retail and commercial." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta planters.",
  },
  "stone-wall-art": {
    body: [
      "Stone wall art covers a broader range of natural stones beyond marble. Content is related to the Marble Wall Art page. Manufactured By Devyora with installation guidance.",
    ],
    faqs: [
      { q: "Different from marble wall art?", a: "Broader range of natural stones." },
      { q: "Install?", a: "Guidance provided." },
      { q: "Custom?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "terracotta-bricks": {
    title: "Wire Cut and Handmade Terracotta Bricks",
    body: [
      "By Devyora manufactures both wire-cut and handmade terracotta bricks in-house and supplies them pan-India. Wire-cut bricks are machine-cut for uniform size and sharp edges; handmade bricks retain natural variation in face and edge, which many architects prefer for character.",
      "Custom sizes and shades are produced for exposed brickwork or plastered applications on facades, boundary walls and interiors. Share quantity, preferred size, shade and whether the bricks will be exposed or covered for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Difference between wire-cut and handmade?", a: "Wire-cut are uniform; handmade have natural variation in edge and texture." },
      { q: "Custom size and shade?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta bricks.",
  },
  "terracotta-cladding-bricks": {
    title: "Terracotta Cladding Bricks for Facades",
    body: [
      "By Devyora manufactures terracotta cladding bricks in-house and supplies them pan-India for exterior facades and feature walls. Terracotta cladding delivers natural colour variation, warmth and a textured surface that ages gracefully in Indian conditions.",
      "Custom shades and sizes can be produced. Suitable for residential, hospitality and institutional facades. Share approximate wall area, preferred shade range and project location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Suitable for facades?", a: "Yes. Natural warmth and texture for exteriors." },
      { q: "Custom shades?", a: "Yes." },
      { q: "Pan-India supply?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta cladding.",
  },
  "terracotta-flooring": {
    title: "Terracotta Flooring Tiles for Courtyards",
    body: [
      "By Devyora manufactures terracotta flooring tiles in-house and supplies them pan-India for courtyards, verandahs, transitional spaces and heritage-inspired interiors. Fired-clay tiles offer a natural, earthy appearance that remains popular across traditional and contemporary Indian architecture.",
      "Square, rectangular and hexagonal formats are available in natural and custom finishes. Sealing is commonly recommended for improved stain resistance and longevity. Share approximate area, preferred tile size, location and finish for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Does terracotta flooring need sealing?", a: "It is commonly sealed for better performance." },
      { q: "Custom sizes?", a: "Yes." },
      { q: "Pan-India supply?", a: "Yes. Retail and commercial." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta flooring.",
  },
  "terracotta-jali": {
    title: "Terracotta Jali Screens",
    body: [
      "By Devyora manufactures terracotta jali screens in-house and supplies them pan-India. Custom patterns, panel sizes and finishes are available for building facades, boundary walls, courtyard screens and selected interior partitions.",
      "Natural terracotta performs reliably in most Indian climates when thickness and fixing are correctly detailed. Both retail and commercial orders are accepted. Share pattern preference, approximate area and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Custom patterns?", a: "Yes. Patterns, sizes and finishes can be customised." },
      { q: "Exterior use?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta jali.",
  },
  "terracotta-planters": {
    title: "Terracotta Planters: Natural Clay Planters",
    body: [
      "By Devyora manufactures terracotta planters and supplies them pan-India for gardens, entrances, courtyards and outdoor hospitality spaces. Natural terracotta brings warmth, texture and a timeless material character that works in both traditional and contemporary landscapes.",
      "Custom sizes are available. The material performs well outdoors when properly detailed. We handle single retail orders as well as bulk quantities for commercial landscapes. Share required size and quantity for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Outdoor suitable?", a: "Yes. Natural terracotta performs well outdoors with proper detailing." },
      { q: "Custom sizes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes. Retail and commercial." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terracotta planters.",
  },
  "terrazzo-casted-tiles": {
    title: "Terrazzo Tiles and Slabs: Chips, Sizes, Use",
    body: [
      "By Devyora manufactures terrazzo tiles and slabs in-house. These factory-made units are laid like conventional tiles and are suitable for floors, wall cladding, stair treads and counters. Chip type, size, binder colour and overall tile dimensions are customisable.",
      "Pre-cast terrazzo is well suited to supply-and-fix packages and projects that need repeatable modules. Share approximate area, preferred size, chip and colour direction, and the intended use for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Difference from on-site terrazzo?", a: "Factory-made tiles vs poured on location." },
      { q: "Custom colours?", a: "Yes." },
      { q: "Slabs available?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terrazzo tiles.",
  },
  "terrazzo-inlay-tiles": {
    title: "Terrazzo with Marble, Brass and Terracotta Inlay",
    body: [
      "By Devyora manufactures terrazzo inlay tiles and slabs in which a second material — marble, brass, terracotta or other agreed inserts — is set into the terrazzo surface in custom patterns. Available in both tile and slab formats for floors, walls, tabletops and counters.",
      "Share the preferred inlay material, pattern concept, size and quantity for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Which inlay materials?", a: "Marble, brass, terracotta and others on request." },
      { q: "Tile or slab?", a: "Both available." },
      { q: "Custom patterns?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss terrazzo inlay.",
  },
  "terrazzo-on-site-work": {
    title: "In-Situ Terrazzo Flooring: On-Site Work",
    body: [
      "By Devyora executes in-situ terrazzo flooring on site with our own team. The floor is poured, cured, ground and polished in place for lobbies, large floor plates, stairs and public spaces. Cementitious or epoxy binders are selected according to performance needs, together with the desired chip mix and colour.",
      "Control joints remain necessary and form part of the design discussion. A site visit is normally required to assess substrate and levels. Share floor area, layout plan, colour and chip preference, and site location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Is on-site terrazzo seamless?", a: "Control joints are still needed." },
      { q: "Custom colours and chips?", a: "Yes." },
      { q: "Also available as tiles?", a: "Yes. See terrazzo tiles." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss in-situ terrazzo.",
  },
  "uhpc-brackets": {
    body: [
      "UHPC brackets for premium elevations where high strength and refined finish are needed. Manufactured and supplied By Devyora.",
    ],
    faqs: [
      { q: "Suitable for premium elevations?", a: "Yes." },
      { q: "Custom?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "uhpc-capitals": {
    body: [
      "UHPC capitals offer finer detailing and superior surface quality compared to standard GRC. Manufactured By Devyora for premium projects. Available pan-India.",
    ],
    faqs: [
      { q: "More refined than GRC?", a: "Yes. Finer detailing and superior surface quality." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "uhpc-pillars": {
    body: [
      "UHPC pillars are manufactured By Devyora for projects requiring higher strength and refined finish. Listed as a category-page product. Available in custom sizes for retail and commercial orders across India.",
    ],
    faqs: [
      { q: "When to choose UHPC pillars?", a: "When higher strength and premium finish are required." },
      { q: "Custom sizes?", a: "Yes." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "uhpc-wall-panels": {
    title: "UHPC Wall Panels for Premium Facades",
    body: [
      "By Devyora manufactures UHPC wall panels in-house and supplies them pan-India for premium facade and feature-wall applications on residential and commercial buildings. UHPC provides higher compressive and flexural strength, improved durability and a finer, more refined surface finish than standard GRC. It is specified when the project demands superior performance together with an elegant appearance that remains stable over decades of exposure to weather and pollution. Panels can be produced relatively thin while remaining strong, which is advantageous for large-format facade modules and precise detailing on commercial and institutional buildings. We work on selective high-end residential features as well as full commercial and institutional facade packages. Production is controlled in-house from mix design through casting, curing and finishing under one roof. Share wall area, desired finish, performance requirements and project location for a quotation. Both retail feature applications and larger commercial quantities are accepted. Call or WhatsApp +91 6356 535 315 to discuss UHPC wall panels for your project in detail.",
    ],
    faqs: [
      { q: "Advantage of UHPC over GRC?", a: "Higher strength, better durability and a finer surface finish." },
      { q: "Pan-India manufacture and supply?", a: "Yes. In-house production, supply across India for retail and commercial." },
      { q: "Large thin panels possible?", a: "Yes. UHPC allows thin yet strong panels." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss UHPC panels.",
  },
  "uv-printed-wall-art": {
    body: [
      "UV printed wall art is covered under Digitally and UV Printed Wall Art. UV curing suits rigid surfaces and certain outdoor-capable applications. Produced By Devyora.",
    ],
    faqs: [
      { q: "Difference from digital print?", a: "UV cures ink with light; good for rigid surfaces." },
      { q: "Outdoor?", a: "Select specifications allow." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "wall-art": {
    body: [
      "By Devyora offers multiple wall art types: concrete, hand-painted, digitally printed, UV printed, FRP and stone. Browse specific product pages for details. Manufactured/produced and supplied across India.",
    ],
    faqs: [
      { q: "What types?", a: "Concrete, hand-painted, digital, UV, FRP and stone wall art." },
      { q: "Custom?", a: "Yes across types." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "wall-designer-tiles": {
    body: [
      "Designer tiles for decorative wall and feature wall applications. Custom designs. Supplied By Devyora pan-India.",
    ],
    faqs: [
      { q: "Suitable for feature walls?", a: "Yes." },
      { q: "Custom?", a: "Yes." },
      { q: "Supply?", a: "Pan-India." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315.",
  },
  "wpc-deck-flooring": {
    title: "WPC Deck Flooring for Outdoor Areas",
    body: [
      "By Devyora manufactures WPC deck flooring and supplies it pan-India for outdoor decks, balconies, terraces and poolside areas. WPC is highly moisture-resistant and maintains better dimensional stability than many natural wood decking options.",
      "A range of surface textures is available, including options suitable for wet areas. Confirm the specific slip-resistance rating required for your application. We supply both retail quantities for homes and bulk volumes for commercial projects. Share approximate area, preferred finish and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Is WPC decking waterproof?", a: "Highly moisture resistant and suitable for outdoor wet areas." },
      { q: "Slip resistance?", a: "Available in textures suitable for wet areas. Confirm specific finish." },
      { q: "Pan-India supply?", a: "Yes. Retail and commercial." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss WPC decking.",
  },
  "wpc-gazebos": {
    title: "WPC Gazebos: Low-Maintenance Outdoor Structures",
    body: [
      "By Devyora manufactures WPC gazebos and supplies them pan-India for gardens, resorts, clubs and commercial outdoor areas. The material offers a wood-like appearance with improved durability and low maintenance compared with natural timber.",
      "Custom sizes are developed according to site constraints and design requirements. Suitable for both private residential projects and larger hospitality or institutional installations. Share design brief, dimensions and location for a quotation. Call or WhatsApp +91 6356 535 315.",
    ],
    faqs: [
      { q: "Custom sizes available?", a: "Yes. Designed as per site and design requirements." },
      { q: "Maintenance?", a: "Low compared to natural wood." },
      { q: "Pan-India?", a: "Yes." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss WPC gazebos.",
  },
  "wpc-pergolas": {
    title: "WPC Pergolas: Durable Outdoor Structures",
    body: [
      "By Devyora manufactures WPC pergolas and supplies them pan-India for residential gardens and commercial outdoor spaces. WPC combines the visual warmth of wood with strong resistance to termites, moisture, fungal attack and weathering, making it well suited to outdoor and semi-outdoor structures in Indian climates where untreated timber deteriorates quickly under sun and rain. Custom sizes and configurations are designed for private gardens, hotel landscapes and commercial outdoor spaces so that the structure fits the site and the design intent of the landscape architect or owner. Maintenance is significantly lower than natural timber, which reduces long-term cost and effort for property owners and facility managers. We accept both individual retail orders and larger commercial project quantities across India. Share your design intent, key dimensions and site conditions for a quotation. Our team can advise on fixings and detailing appropriate to local wind and rain exposure. Call or WhatsApp +91 6356 535 315 to discuss WPC pergolas for your project in detail.",
    ],
    faqs: [
      { q: "Advantage of WPC pergolas?", a: "Wood look with composite durability — resistant to termites, moisture and weathering." },
      { q: "Outdoor suitable?", a: "Yes. Designed for outdoor and semi-outdoor use." },
      { q: "Pan-India supply?", a: "Yes. Retail and commercial both." },
    ],
    cta: "Call or WhatsApp +91 6356 535 315 to discuss WPC pergolas.",
  },
};

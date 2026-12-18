/**
 * The countries, states and cities By Devyora lists on every material and
 * product page ("…, by country" / "…, by state" / "…, by city"). One list,
 * edited here, shown everywhere.
 *
 * A city may sit under more than one state where it serves both, as
 * Chandigarh does for Haryana and Punjab — SERVICE_CITIES below dedupes
 * that down to one entry per city for the flat list CityCoverage renders.
 */
export type ServiceState = { state: string; cities: string[] };

export const SERVICE_STATES: ServiceState[] = [
  { state: "Andhra Pradesh", cities: ["Amaravati", "Visakhapatnam"] },
  { state: "Arunachal Pradesh", cities: ["Itanagar", "Tawang"] },
  { state: "Assam", cities: ["Dispur", "Guwahati"] },
  { state: "Bihar", cities: ["Patna", "Gaya"] },
  { state: "Chhattisgarh", cities: ["Raipur", "Bilaspur"] },
  { state: "Goa", cities: ["Panaji", "Margao"] },
  { state: "Gujarat", cities: ["Gandhinagar", "Ahmedabad"] },
  { state: "Haryana", cities: ["Chandigarh", "Gurugram"] },
  { state: "Himachal Pradesh", cities: ["Shimla", "Dharamshala"] },
  { state: "Jharkhand", cities: ["Ranchi", "Jamshedpur"] },
  { state: "Karnataka", cities: ["Bengaluru", "Mysuru"] },
  { state: "Kerala", cities: ["Thiruvananthapuram", "Kochi"] },
  { state: "Madhya Pradesh", cities: ["Bhopal", "Indore"] },
  { state: "Maharashtra", cities: ["Mumbai", "Pune"] },
  { state: "Manipur", cities: ["Imphal", "Thoubal"] },
  { state: "Meghalaya", cities: ["Shillong", "Tura"] },
  { state: "Mizoram", cities: ["Aizawl", "Lunglei"] },
  { state: "Nagaland", cities: ["Kohima", "Dimapur"] },
  { state: "Odisha", cities: ["Bhubaneswar", "Cuttack"] },
  { state: "Punjab", cities: ["Chandigarh", "Amritsar"] },
  { state: "Rajasthan", cities: ["Jaipur", "Jodhpur"] },
  { state: "Sikkim", cities: ["Gangtok", "Namchi"] },
  { state: "Tamil Nadu", cities: ["Chennai", "Coimbatore"] },
  { state: "Telangana", cities: ["Hyderabad", "Warangal"] },
  { state: "Tripura", cities: ["Agartala", "Udaipur"] },
  { state: "Uttar Pradesh", cities: ["Lucknow", "Kanpur"] },
  { state: "Uttarakhand", cities: ["Dehradun", "Haridwar"] },
  { state: "West Bengal", cities: ["Kolkata", "Siliguri"] },
];

export type ServiceCity = { name: string; slug: string };

function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics, e.g. "Türkiye" → "Turkiye"
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Every city above, flattened and deduplicated (a city like Chandigarh that
 * serves more than one state appears once), in first-seen order, each with
 * a slug for its future landing page. CityCoverage renders this — not
 * SERVICE_STATES directly — as a flat list with no state grouping.
 */
export const SERVICE_CITIES: ServiceCity[] = (() => {
  const seenSlugs = new Set<string>();
  const cities: ServiceCity[] = [];
  for (const { cities: stateCities } of SERVICE_STATES) {
    for (const name of stateCities) {
      const slug = slugifyName(name);
      if (seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);
      cities.push({ name, slug });
    }
  }
  return cities;
})();

/** Every state above, with a slug for its own "<entity>, by state" landing page. */
export const SERVICE_STATE_LIST: ServiceCity[] = SERVICE_STATES.map(({ state }) => ({
  name: state,
  slug: slugifyName(state),
}));

/**
 * Countries By Devyora lists on its "…, by country" sections — sized
 * economies with realistic export/import demand for made-to-drawing
 * architectural products, not an exhaustive list of every UN member state.
 * Deliberately excludes micro-states and small island nations (e.g. Nauru,
 * Palau, Malta, Liechtenstein) where this kind of freight isn't a realistic
 * trade flow — see the SEO guidance against large sets of near-identical,
 * unsubstantiated "service area" pages.
 */
const COUNTRY_NAMES = [
  "Australia", "Austria", "Bangladesh", "Belarus", "Belgium", "Bosnia and Herzegovina", "Bulgaria",
  "Cambodia", "Canada", "China", "Croatia", "Cyprus", "Czech Republic", "Denmark", "Estonia",
  "Finland", "France", "Germany", "Greece", "Hong Kong", "Hungary", "India", "Indonesia", "Ireland",
  "Israel", "Italy", "Japan", "Laos", "Latvia", "Lithuania", "Malaysia", "Mongolia", "Montenegro",
  "Moldova", "Myanmar", "Nepal", "Netherlands", "New Zealand", "North Macedonia", "Norway",
  "Papua New Guinea", "Philippines", "Poland", "Portugal", "Romania", "Russia", "Serbia",
  "Singapore", "Slovakia", "Slovenia", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland",
  "Taiwan", "Thailand", "Türkiye", "Ukraine", "United Kingdom", "United States", "Vietnam", "Albania",
];

export const SERVICE_COUNTRIES: ServiceCity[] = COUNTRY_NAMES.map((name) => ({
  name,
  slug: slugifyName(name),
}));

/**
 * Locations that were published on earlier versions of the site, so Google
 * already has URLs for them (e.g. /materials/grc/facades/dubai), but that are
 * no longer part of the lists shown on the site. They are NOT listed in the
 * coverage grids or the sitemaps — they only exist so those older URLs keep
 * resolving with a normal page instead of a 404.
 */
export const LEGACY_LOCATIONS: ServiceCity[] = [
  { name: "New Delhi", slug: "new-delhi" },
  { name: "Noida", slug: "noida" },
  { name: "Surat", slug: "surat" },
  { name: "Nagpur", slug: "nagpur" },
  { name: "Jabalpur", slug: "jabalpur" },
  { name: "Dubai", slug: "dubai" },
];

/** Resolves a location slug from any level (city, state, country) or a legacy location. */
export function findLocationBySlug(slug: string): ServiceCity | undefined {
  return (
    SERVICE_CITIES.find((c) => c.slug === slug) ??
    SERVICE_STATE_LIST.find((s) => s.slug === slug) ??
    SERVICE_COUNTRIES.find((c) => c.slug === slug) ??
    LEGACY_LOCATIONS.find((l) => l.slug === slug)
  );
}

/**
 * Every location slug this site has a landing page for — cities, states and
 * countries combined (the three lists never share a slug). Used wherever a
 * route needs the full cross-join of "every location" rather than one level
 * specifically, e.g. a `generateStaticParams` that prebuilds every
 * `/products/<slug>/<location>` and `/materials/<slug>/<application>/<location>`
 * page at build time instead of rendering each on first visit.
 */
export const ALL_LOCATION_SLUGS: string[] = [
  ...SERVICE_CITIES.map((c) => c.slug),
  ...SERVICE_STATE_LIST.map((s) => s.slug),
  ...SERVICE_COUNTRIES.map((c) => c.slug),
];

/**
 * A curated subset of SERVICE_CITIES — major metros and state capitals
 * spread across every region of India — used to cap how many
 * `/products/<slug>/<location>` and `/materials/<slug>/<application>/<location>`
 * pages get prebuilt at deploy time.
 *
 * Why not ALL_LOCATION_SLUGS: crossed against every product/material
 * application, the full list (146 locations) produces roughly 21,000 pages.
 * Each one needs its own database lookup during static generation, and on
 * Vercel that first attempt measured well under 300 pages/minute — the
 * build hit Vercel's 45-minute hard limit a little under halfway through
 * and failed outright, deploying nothing. This list keeps the prebuilt
 * total in the low thousands, comfortably inside that budget.
 *
 * Every location NOT in this list still works — `dynamicParams` defaults to
 * true, so a page for any of them still renders (and is then cached for an
 * hour via `revalidate`) the first time someone visits it, exactly as every
 * page in this app worked before static prebuilding existed. Only these
 * cities get the zero-cold-start treatment of being built in advance; pick
 * them for being the ones real search traffic actually looks for.
 */
export const PREBUILD_CITY_SLUGS: string[] = [
  "mumbai", "bengaluru", "hyderabad", "chennai", "kolkata", "pune", "ahmedabad",
  "jaipur", "lucknow", "bhopal", "indore", "chandigarh", "gurugram", "kochi",
  "visakhapatnam", "bhubaneswar", "patna", "raipur", "guwahati", "coimbatore",
  "amritsar", "dehradun", "udaipur", "thiruvananthapuram", "kanpur",
];

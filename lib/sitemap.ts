import { absoluteUrl } from "@/lib/seo";
import { PRODUCT_TYPES } from "@/lib/product-types";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES } from "@/lib/data/service-cities";

/**
 * Sitemap building blocks — pure functions (no database) so they can be
 * tested on their own. The route files in app/sitemap*.xml/ call these.
 *
 * Structure:
 *   /sitemap.xml        index pointing at the three sitemaps below
 *   /sitemap-core.xml   home, materials, categories, products, projects, journal
 *   /sitemap-grc.xml    every GRC type × every location page
 *   /sitemap-frp.xml    every FRP type × every location page
 *
 * Location pages carry no <lastmod>: their content is template-driven and has
 * no real modification date, and an invented one would be worse than none.
 */

export type SitemapEntry = { url: string; lastModified?: Date | null };

/** Country, state and city slugs share one `/<slug>` URL position and never collide. */
export const LOCATION_SLUGS: string[] = [
  ...SERVICE_COUNTRIES.map((c) => c.slug),
  ...SERVICE_STATE_LIST.map((s) => s.slug),
  ...SERVICE_CITIES.map((c) => c.slug),
];

/** `/products/<type>-sample/<location>` for every type of one material. */
export function materialLocationEntries(materialSlug: "grc" | "frp"): SitemapEntry[] {
  const types = PRODUCT_TYPES[materialSlug] ?? [];
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];
  for (const type of types) {
    for (const location of LOCATION_SLUGS) {
      const url = absoluteUrl(`/products/${type.slug}-sample/${location}`);
      if (seen.has(url)) continue;
      seen.add(url);
      entries.push({ url });
    }
  }
  return entries;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderUrlSet(entries: SitemapEntry[]): string {
  const body = entries
    .map((e) => {
      const lastmod = e.lastModified ? `<lastmod>${e.lastModified.toISOString()}</lastmod>` : "";
      return `<url><loc>${escapeXml(e.url)}</loc>${lastmod}</url>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
}

export function renderSitemapIndex(sitemapUrls: string[]): string {
  const body = sitemapUrls.map((u) => `<sitemap><loc>${escapeXml(u)}</loc></sitemap>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

export const SITEMAP_PATHS = ["/sitemap-core.xml", "/sitemap-grc.xml", "/sitemap-frp.xml"] as const;

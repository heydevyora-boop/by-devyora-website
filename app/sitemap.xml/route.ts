import { absoluteUrl } from "@/lib/seo";
import { SITEMAP_PATHS, renderSitemapIndex, xmlResponse } from "@/lib/sitemap";

export const revalidate = 3600;

export function GET() {
  return xmlResponse(renderSitemapIndex(SITEMAP_PATHS.map((p) => absoluteUrl(p))));
}

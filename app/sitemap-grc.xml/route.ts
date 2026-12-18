import { materialLocationEntries, renderUrlSet, xmlResponse } from "@/lib/sitemap";

export const revalidate = 3600;

export function GET() {
  return xmlResponse(renderUrlSet(materialLocationEntries("grc")));
}

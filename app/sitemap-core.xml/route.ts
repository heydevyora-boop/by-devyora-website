import { prisma } from "@/lib/prisma";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { absoluteUrl } from "@/lib/seo";
import { ALL_PRODUCT_TYPE_SLUGS } from "@/lib/product-types";
import { renderUrlSet, xmlResponse, type SitemapEntry } from "@/lib/sitemap";

export const revalidate = 3600;

export async function GET() {
  const [materials, categories, products, projects, posts] = await Promise.all([
    MaterialRepository.findAll({ publishedOnly: true }),
    prisma.category.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    prisma.project.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
  ]);

  const entries: SitemapEntry[] = [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/materials") },
    { url: absoluteUrl("/projects") },
    { url: absoluteUrl("/journal") },
    { url: absoluteUrl("/manufacturing") },
    { url: absoluteUrl("/about") },
    { url: absoluteUrl("/contact") },
    ...materials.map((m) => ({ url: absoluteUrl(`/materials/${m.slug}`), lastModified: m.updatedAt })),
    ...categories.map((c) => ({ url: absoluteUrl(`/categories/${c.slug}`), lastModified: c.updatedAt })),
    ...products.map((p) => ({ url: absoluteUrl(`/products/${p.slug}`), lastModified: p.updatedAt })),
    ...ALL_PRODUCT_TYPE_SLUGS.map((slug) => ({ url: absoluteUrl(`/products/${slug}`) })),
    ...projects.map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: p.updatedAt })),
    ...posts.map((p) => ({ url: absoluteUrl(`/journal/${p.slug}`), lastModified: p.updatedAt })),
  ];

  // A type page that also exists as a database row would otherwise appear twice.
  const byUrl = new Map<string, SitemapEntry>();
  for (const e of entries) if (!byUrl.has(e.url)) byUrl.set(e.url, e);
  return xmlResponse(renderUrlSet([...byUrl.values()]));
}

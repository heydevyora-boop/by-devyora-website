import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { absoluteUrl } from "@/lib/seo";
import { ALL_PRODUCT_TYPE_SLUGS } from "@/lib/product-types";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES } from "@/lib/data/service-cities";

const CITY_CHUNK_SIZE = 2000;

// Country, state and city slugs are all used the same way in these URLs
// (`${basePath}/<slug>`) and never collide with each other, so the sitemap
// just needs the flat list of slugs, not which level each one is.
const LOCATION_SLUGS: string[] = [
  ...SERVICE_COUNTRIES.map((c) => c.slug),
  ...SERVICE_STATE_LIST.map((s) => s.slug),
  ...SERVICE_CITIES.map((c) => c.slug),
];

type LocationPageEntry =
  | { kind: "material"; materialSlug: string; applicationSlug: string; locationSlug: string }
  | { kind: "product"; productSlug: string; locationSlug: string };

export async function generateSitemaps() {
  const [materialApplicationSlugs, publishedProducts] = await Promise.all([
    MaterialRepository.listMaterialApplicationSlugs(),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } }),
  ]);
  const productSlugs = new Set([...publishedProducts.map((product) => product.slug), ...ALL_PRODUCT_TYPE_SLUGS]);
  const totalLocationPages = materialApplicationSlugs.length * LOCATION_SLUGS.length + productSlugs.size * LOCATION_SLUGS.length;
  const locationChunks = Math.max(1, Math.ceil(totalLocationPages / CITY_CHUNK_SIZE));
  return Array.from({ length: 1 + locationChunks }, (_, id) => ({ id }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  // Next.js's generated sitemap route handler re-derives `id` from the URL
  // segment (e.g. "/sitemap/0.xml" → "0") and always passes it as a STRING,
  // even though `generateSitemaps()` above returns numbers and this type
  // says `number` — so a strict `id === 0` check here is always false and
  // silently misroutes chunk 0 into `locationChunkSitemap(-1)`, which (via
  // negative array indices) quietly returns an empty sitemap instead of the
  // real core pages. Coerce before comparing so this works for both a real
  // number (e.g. a direct unit-test call) and the string Next.js sends.
  const numericId = Number(id);
  if (numericId === 0) return coreSitemap();
  return locationChunkSitemap(numericId - 1);
}

async function coreSitemap(): Promise<MetadataRoute.Sitemap> {
  const [materials, categories, products, projects, posts] = await Promise.all([
    MaterialRepository.findAll({ publishedOnly: true }),
    prisma.category.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    prisma.project.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/materials"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/projects"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/journal"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/manufacturing"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.6 },
  ];

  return [
    ...staticPages,
    ...materials.map((material) => ({ url: absoluteUrl(`/materials/${material.slug}`), lastModified: material.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...categories.map((category) => ({ url: absoluteUrl(`/categories/${category.slug}`), lastModified: category.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((product) => ({ url: absoluteUrl(`/products/${product.slug}`), lastModified: product.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...projects.map((project) => ({ url: absoluteUrl(`/projects/${project.slug}`), lastModified: project.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map((post) => ({ url: absoluteUrl(`/journal/${post.slug}`), lastModified: post.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}

async function locationChunkSitemap(chunkIndex: number): Promise<MetadataRoute.Sitemap> {
  const [materialApplicationSlugs, publishedProducts] = await Promise.all([
    MaterialRepository.listMaterialApplicationSlugs(),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } }),
  ]);
  const productSlugs = [...new Set([...publishedProducts.map((product) => product.slug), ...ALL_PRODUCT_TYPE_SLUGS])];

  // Material × application × location URLs, followed by product × location
  // URLs ("location" covers country, state and city — see LOCATION_SLUGS).
  // Chunking keeps each generated sitemap comfortably below Google's URL cap.
  const start = chunkIndex * CITY_CHUNK_SIZE;
  const end = start + CITY_CHUNK_SIZE;
  const entries: LocationPageEntry[] = [];
  const materialCount = materialApplicationSlugs.length * LOCATION_SLUGS.length;

  if (start < materialCount) {
    for (let index = start; index < Math.min(end, materialCount); index += 1) {
      const materialApplication = materialApplicationSlugs[Math.floor(index / LOCATION_SLUGS.length)];
      const locationSlug = LOCATION_SLUGS[index % LOCATION_SLUGS.length];
      if (materialApplication && locationSlug) entries.push({ kind: "material", ...materialApplication, locationSlug });
    }
  }

  const productStart = Math.max(0, start - materialCount);
  const productEnd = Math.max(0, end - materialCount);
  for (let index = productStart; index < Math.min(productEnd, productSlugs.length * LOCATION_SLUGS.length); index += 1) {
    const productSlug = productSlugs[Math.floor(index / LOCATION_SLUGS.length)];
    const locationSlug = LOCATION_SLUGS[index % LOCATION_SLUGS.length];
    if (productSlug && locationSlug) entries.push({ kind: "product", productSlug, locationSlug });
  }

  return entries.map((entry) => ({
    url: absoluteUrl(entry.kind === "material"
      ? `/materials/${entry.materialSlug}/${entry.applicationSlug}/${entry.locationSlug}`
      : `/products/${entry.productSlug}/${entry.locationSlug}`),
    changeFrequency: "monthly" as const,
    priority: entry.kind === "product" ? 0.55 : 0.5,
  }));
}

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductRepository } from "@/lib/repositories/product.repository";
import { theme, pagePadX } from "@/lib/theme";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RequirementForm } from "@/components/site/requirement-form";
import {
  ALL_PRODUCT_TYPE_SLUGS,
  findProductTypeBySlug,
  withoutSampleSuffix,
  PRODUCT_TYPE_IMAGES,
} from "@/lib/product-types";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES, ALL_LOCATION_SLUGS } from "@/lib/data/service-cities";

type PageProps = { params: Promise<{ slug: string; city: string }> };

/**
 * Prebuilds every real `/products/<slug>/<location>` page at deploy time —
 * same reasoning as the materials location route's generateStaticParams:
 * with every product type crossed against every city/state/country, almost
 * every real visit used to be the uncached "first" render. `revalidate`
 * below still refreshes these hourly.
 */
export async function generateStaticParams() {
  const products = await ProductRepository.listPublishedSlugs();
  const slugs = new Set([...products.map((p) => p.slug), ...ALL_PRODUCT_TYPE_SLUGS]);

  return Array.from(slugs).flatMap((slug) => ALL_LOCATION_SLUGS.map((city) => ({ slug, city })));
}

export const revalidate = 3600;

/**
 * Resolves `/products/<slug>/<location>` for either a real, published
 * product or one of the type-fallback pages from products/[slug]/page.tsx
 * (same `findProductTypeBySlug` this file already uses, so a product and
 * its per-location pages stay consistent whether or not it's been seeded
 * yet). `location` is checked against cities first, then states, then
 * countries (the three lists don't share any slug, but city wins on the
 * off chance one's ever added) — this one route segment covers all three
 * levels since Next.js doesn't allow sibling dynamic segments with
 * different names at the same path position. Returns null if the
 * product/type or the location isn't recognised, which the caller turns
 * into a real 404 — everything else renders, deliberately, even with no
 * real content yet (per request: these pages exist today as name + enquiry
 * form, with text and photos added later via the admin panel once that
 * data is ready).
 */
async function resolve(slug: string, locationSlug: string) {
  const location =
    SERVICE_CITIES.find((c) => c.slug === locationSlug) ??
    SERVICE_STATE_LIST.find((s) => s.slug === locationSlug) ??
    SERVICE_COUNTRIES.find((c) => c.slug === locationSlug);
  if (!location) return null;

  const product = await ProductRepository.findBySlug(slug);
  if (product && product.status === "PUBLISHED") {
    // The identical photo the product's own /products/<slug> page shows:
    // its own uploaded image if it has one, else (every type-sample
    // product, seeded with none on purpose) the type's photo, if supplied.
    const typeSlug = findProductTypeBySlug(slug)?.type.slug;
    const primary = product.images.find((i) => i.isPrimary) ?? product.images[0];
    const heroImage = primary
      ? { url: primary.url, alt: primary.alt ?? product.name }
      : (typeSlug && PRODUCT_TYPE_IMAGES[typeSlug]) || null;
    return { entityName: withoutSampleSuffix(product.name), location, heroImage };
  }

  const fallback = findProductTypeBySlug(slug);
  if (!fallback) return null;
  return {
    entityName: fallback.type.name,
    location,
    heroImage: PRODUCT_TYPE_IMAGES[fallback.type.slug] ?? null,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, city: locationSlug } = await params;
  const resolved = await resolve(slug, locationSlug);
  if (!resolved) return {};

  return buildMetadata({
    title: `${resolved.entityName} in ${resolved.location.name}`,
    description: `Premium ${resolved.entityName} in ${resolved.location.name} by By Devyora. Custom-made to your drawings with lasting quality for residential and commercial projects.`,
    path: `/products/${slug}/${locationSlug}`,
    type: "product",
  });
}

export default async function ProductCityPage({ params }: PageProps) {
  const { slug, city: locationSlug } = await params;
  const resolved = await resolve(slug, locationSlug);
  if (!resolved) notFound();

  const { entityName, location, heroImage } = resolved;

  return (
    <main
      style={{
        padding: `clamp(48px, 8vw, 110px) ${pagePadX} clamp(64px, 10vw, 160px)`,
      }}
    >
      <Breadcrumbs
        items={[
          { name: "Products", path: "/materials" },
          { name: entityName, path: `/products/${slug}` },
          { name: location.name, path: `/products/${slug}/${locationSlug}` },
        ]}
      />

      <h1
        style={{
          fontFamily: theme.font.serif,
          fontWeight: 400,
          fontSize: "clamp(36px, 5vw, 64px)",
          lineHeight: 1.02,
          letterSpacing: "-0.015em",
          margin: "0 0 12px",
        }}
      >
        {entityName} in {location.name}
      </h1>
      <p
        style={{
          fontSize: 15,
          color: theme.color.muted,
          maxWidth: "60ch",
          marginBottom: "clamp(32px, 5vw, 56px)",
          lineHeight: 1.55,
        }}
      >
        Looking for premium {entityName} in {location.name}? By Devyora crafts
        custom architectural elements made precisely to your drawings —
        combining refined detailing with durable performance for homes,
        commercial spaces and restoration projects across {location.name}.
      </p>

      {heroImage && (
        <div
          style={{
            width: "100vw",
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
            aspectRatio: "16/9",
            overflow: "hidden",
            position: "relative",
            background: "#F6F4F1",
            marginBottom: "clamp(40px, 6vw, 72px)",
          }}
        >
          <Image
            src={heroImage.url}
            alt={heroImage.alt}
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      )}

      <RequirementForm
        eyebrow={`${entityName} in ${location.name}`}
        description={`Share your drawing, reference image, dimensions or project requirement with By Devyora to discuss ${entityName} in ${location.name}.`}
        idPrefix={`${slug}-${locationSlug}`}
      />
    </main>
  );
}

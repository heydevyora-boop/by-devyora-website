import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductRepository } from "@/lib/repositories/product.repository";
import { theme, pagePadX } from "@/lib/theme";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RequirementForm } from "@/components/site/requirement-form";
import { CityCoverage } from "@/components/site/city-coverage";
import { ProductHeroLanding, TESTIMONIAL_FALLBACK } from "@/components/site/product-hero-landing";
import {
  OptionThreeMobileExtras,
  MobileEnquiryModalProvider,
  MobileEnquiryPencilButton,
} from "@/components/site/option-three-mobile-extras";
import { ReviewRepository } from "@/lib/repositories/review.repository";
import { MATERIAL_NAV_ITEMS } from "@/lib/material-nav";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import {
  ALL_PRODUCT_TYPE_SLUGS,
  findProductTypeBySlug,
  withoutSampleSuffix,
  PRODUCT_TYPE_IMAGES,
} from "@/lib/product-types";
import { findLocationBySlug, PREBUILD_CITY_SLUGS } from "@/lib/data/service-cities";

type PageProps = { params: Promise<{ slug: string; city: string }> };

/**
 * Prebuilds every `/products/<slug>/<location>` page for PREBUILD_CITY_SLUGS
 * (see that constant for why it's a curated subset of every location, not
 * all of them — crossed against every product that's ~2,300 pages here
 * instead of ~13,700). Every other location still works, just via the
 * existing on-demand render + hourly `revalidate` below, same as before any
 * of this route had generateStaticParams at all.
 */
export async function generateStaticParams() {
  const products = await ProductRepository.listPublishedSlugs();
  const slugs = new Set([...products.map((p) => p.slug), ...ALL_PRODUCT_TYPE_SLUGS]);

  return Array.from(slugs).flatMap((slug) => PREBUILD_CITY_SLUGS.map((city) => ({ slug, city })));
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
// Every location variant of the same product slug (up to 146 of them) needs
// the identical database row — generateMetadata and the page component each
// call resolve() too, doubling that again. Caching findBySlug's result per
// slug for the lifetime of the process turns what was ~2 database round
// trips per page into one per distinct product, total, which is most of why
// static generation was slow enough to blow past Vercel's build time limit.
const productBySlugCache = new Map<string, ReturnType<typeof ProductRepository.findBySlug>>();
function findProductBySlugCached(slug: string) {
  let pending = productBySlugCache.get(slug);
  if (!pending) {
    pending = ProductRepository.findBySlug(slug);
    productBySlugCache.set(slug, pending);
  }
  return pending;
}

async function resolve(slug: string, locationSlug: string) {
  const location = findLocationBySlug(locationSlug);
  if (!location) return null;

  const product = await findProductBySlugCached(slug);
  if (product && product.status === "PUBLISHED") {
    // The identical photo the product's own /products/<slug> page shows:
    // its own uploaded image if it has one, else (every type-sample
    // product, seeded with none on purpose) the type's photo, if supplied.
    const typeSlug = findProductTypeBySlug(slug)?.type.slug;
    const primary = product.images.find((i) => i.isPrimary) ?? product.images[0];
    const heroImage = primary
      ? { url: primary.url, alt: primary.alt ?? product.name }
      : (typeSlug && PRODUCT_TYPE_IMAGES[typeSlug]) || null;
    const typeMatch = findProductTypeBySlug(slug);
    return {
      entityName: withoutSampleSuffix(product.name),
      location,
      heroImage,
      materialSlug: product.material.slug,
      materialName: product.material.name,
      typeSlug: typeMatch?.type.slug ?? null,
      typeName: typeMatch?.type.name ?? null,
    };
  }

  const fallback = findProductTypeBySlug(slug);
  if (!fallback) {
    // A material-level placeholder (e.g. /products/wpc-sample/jodhpur) whose
    // database row isn't there: still render it from the nav list so a URL
    // Google already knows is never a 404.
    const materialNav = slug.endsWith("-sample")
      ? MATERIAL_NAV_ITEMS.find((item) => item.slug === slug.slice(0, -"-sample".length))
      : undefined;
    if (!materialNav) return null;
    return {
      entityName: materialNav.name,
      location,
      heroImage: { url: materialNav.image, alt: `${materialNav.name} — By Devyora` },
      materialSlug: materialNav.slug,
      materialName: materialNav.name,
      typeSlug: null,
      typeName: null,
    };
  }
  const fallbackMaterial = await MaterialRepository.findBySlug(fallback.materialSlug);
  return {
    entityName: fallback.type.name,
    location,
    heroImage: PRODUCT_TYPE_IMAGES[fallback.type.slug] ?? null,
    materialSlug: fallback.materialSlug,
    materialName: fallbackMaterial?.name ?? fallback.materialSlug.toUpperCase(),
    typeSlug: fallback.type.slug,
    typeName: fallback.type.name,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, city: locationSlug } = await params;
  const resolved = await resolve(slug, locationSlug);
  if (!resolved) return {};

  return buildMetadata({
    title: `${resolved.entityName} in ${resolved.location.name}`,
    description: `Premium ${resolved.entityName} in ${resolved.location.name} By Devyora. Custom-made to your drawings with lasting quality for residential and commercial projects.`,
    path: `/products/${slug}/${locationSlug}`,
    type: "product",
  });
}

export default async function ProductCityPage({ params }: PageProps) {
  const { slug, city: locationSlug } = await params;
  const resolved = await resolve(slug, locationSlug);
  if (!resolved) notFound();

  const { entityName, location, heroImage, materialSlug, materialName, typeSlug, typeName } = resolved;

  // Same layout as the product's own /products/<slug> page, so a visitor who
  // lands here from Google gets the identical mobile/tablet experience
  // (floating enquiry pencil, 25+ years trust strip, review, CTA).
  const review = await ReviewRepository.findForMaterial(materialSlug);
  const testimonial = review
    ? { quote: review.text, attribution: review.customerName, rating: review.rating }
    : TESTIMONIAL_FALLBACK;
  const useHeroLanding = Boolean(typeSlug && typeName) && (materialSlug === "grc" || materialSlug === "frp");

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

      {useHeroLanding && typeSlug && typeName ? (
        <ProductHeroLanding
          typeSlug={typeSlug}
          typeName={typeName}
          materialSlug={materialSlug}
          materialLabel={materialName}
          idPrefix={`${slug}-${locationSlug}`}
          optionThreeMobile
        />
      ) : (
        <MobileEnquiryModalProvider>
          {heroImage && (
            <div
              className="type-hero-margin-tight"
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
              <div className="hero-option3-mobile-wrap" style={{ position: "absolute", right: 18, bottom: 20, zIndex: 2 }}>
                <MobileEnquiryPencilButton />
              </div>
            </div>
          )}
          <OptionThreeMobileExtras
            idPrefix={`${slug}-${locationSlug}`}
            heroFormSource={`${entityName} in ${location.name} — Quick Enquiry`}
            imagePresent={Boolean(heroImage)}
            testimonial={testimonial}
          />
        </MobileEnquiryModalProvider>
      )}

      <RequirementForm
        eyebrow={`${entityName} in ${location.name}`}
        description={`Share your drawing, reference image, dimensions or project requirement with By Devyora to discuss ${entityName} in ${location.name}.`}
        idPrefix={`${slug}-${locationSlug}`}
      />

      <CityCoverage label={entityName} entityName={entityName} basePath={`/products/${slug}`} />
    </main>
  );
}

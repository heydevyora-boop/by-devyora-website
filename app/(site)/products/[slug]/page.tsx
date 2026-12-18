import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductRepository } from "@/lib/repositories/product.repository";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { theme, pagePadX } from "@/lib/theme";
import { ImagePlaceholder } from "@/components/site/ui";
import { ProductDetailInteractive } from "@/components/site/product-detail-client";
import { buildMetadata, productJsonLd, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ProductLink } from "@/components/site/product-link";
import { RequirementForm } from "@/components/site/requirement-form";
import { ProductHeroLanding } from "@/components/site/product-hero-landing";
import { CityCoverage } from "@/components/site/city-coverage";
import { OptionThreeMobileExtras, MobileEnquiryModalProvider, MobileEnquiryPencilButton } from "@/components/site/option-three-mobile-extras";
import { TESTIMONIAL_FALLBACK } from "@/components/site/product-hero-landing";
import {
  ALL_PRODUCT_TYPE_SLUGS,
  findProductTypeBySlug,
  withoutSampleSuffix,
  PRODUCT_TYPE_IMAGES,
} from "@/lib/product-types";
import { PRODUCT_TYPE_SEO } from "@/lib/seo-keywords";
import { PRODUCT_TYPE_CONTENT } from "@/lib/product-type-content";
import { GlobalSettingsRepository, withLivePhone } from "@/lib/repositories/global-settings.repository";
import { ReviewRepository } from "@/lib/repositories/review.repository";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await ProductRepository.listPublishedSlugs();
  const dbSlugs = new Set(products.map((p) => p.slug));
  // Union with every type's implied slug so each type's page is prerendered
  // even before the database has a matching row — see findProductTypeBySlug.
  const allSlugs = new Set([...dbSlugs, ...ALL_PRODUCT_TYPE_SLUGS]);
  return Array.from(allSlugs).map((slug) => ({ slug }));
}

export const revalidate = 3600;

function titleCaseFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await ProductRepository.findBySlug(slug);
  if (product) {
    // A type-sample product's shortDescription is itself only generic seed
    // boilerplate ("<Name>, made to drawing."), never hand-authored copy —
    // the keyword-targeted sentence below takes priority over it. A real,
    // non-type catalogue product's shortDescription is left untouched.
    const typeSlug = findProductTypeBySlug(product.slug)?.type.slug ?? "";
    const typeSeo = PRODUCT_TYPE_SEO[typeSlug];
    return buildMetadata({
      // Only overrides the <title> tag — the on-page H1 stays product.name so
      // it never drifts from breadcrumbs, nav or "<Name> in <City>" pages.
      title: PRODUCT_TYPE_CONTENT[typeSlug]?.title ?? withoutSampleSuffix(product.name),
      description:
        typeSeo ??
        product.shortDescription ??
        `Premium ${withoutSampleSuffix(product.name)} By Devyora. Custom-made to your drawings with lasting quality for residential and commercial projects across India.`,
      path: `/products/${product.slug}`,
      image: product.images[0]?.url ?? undefined,
      type: "product",
    });
  }

  const fallback = findProductTypeBySlug(slug);
  if (!fallback) return {};
  return buildMetadata({
    title: PRODUCT_TYPE_CONTENT[fallback.type.slug]?.title ?? fallback.type.name,
    description:
      PRODUCT_TYPE_SEO[fallback.type.slug] ??
      `Premium ${fallback.type.name} By Devyora. Custom-made to your drawings with lasting quality for residential and commercial projects across India.`,
    path: `/products/${slug}`,
    type: "product",
  });
}

function formatBytes(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * A type's own photo (PRODUCT_TYPE_IMAGES), shown full-width directly above
 * the shared enquiry form — same placement and treatment as a material
 * page's hero image. Used only by the code-only fallback below (no database
 * row yet), which has no product gallery of its own to show a photo in.
 * Once a real row exists, its gallery shows the type photo directly as the
 * normal top-of-page hero instead (see `galleryImages` further down) —
 * rendering it a second time down here as well would just duplicate it.
 * Renders nothing when a type has no photo yet (most don't).
 */
function TypeHeroImage({
  typeSlug,
  withMobileEnquiry = false,
}: {
  typeSlug: string | undefined;
  withMobileEnquiry?: boolean;
}) {
  const image = typeSlug ? PRODUCT_TYPE_IMAGES[typeSlug] : undefined;
  if (!image) return null;

  return (
    <div
      className={withMobileEnquiry ? "type-hero-margin-tight" : undefined}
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
        src={image.url}
        alt={image.alt}
        fill
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      {withMobileEnquiry && (
        <div className="hero-option3-mobile-wrap" style={{ position: "absolute", right: 18, bottom: 20, zIndex: 2 }}>
          <MobileEnquiryPencilButton />
        </div>
      )}
    </div>
  );
}

/** The long-form description section — one or more paragraphs, hand-authored
 * per type in lib/product-type-content.ts. Same treatment (border-top
 * divider, 68ch measure) a real catalogue product's own `description` field
 * already used, so a type-sample page gets identical styling whichever
 * source supplies the text. */
function TypeBodySection({ paragraphs }: { paragraphs: string[] }) {
  if (paragraphs.length === 0) return null;
  return (
    <section
      style={{
        padding: "clamp(48px, 7vw, 88px) 0 0",
        borderTop: `1px solid ${theme.color.border}`,
        marginTop: "clamp(48px, 7vw, 88px)",
      }}
    >
      {paragraphs.map((paragraph, i) => (
        <p
          key={i}
          style={{
            maxWidth: "68ch",
            fontSize: 15,
            lineHeight: 1.75,
            color: "#4A4844",
            margin: i === paragraphs.length - 1 ? 0 : "0 0 18px",
          }}
        >
          {paragraph}
        </p>
      ))}
    </section>
  );
}

/** FAQ section for a product type, hand-authored in
 * lib/product-type-content.ts — same card/border language as the
 * Specification and Downloads sections above it. Emits matching FAQPage
 * JSON-LD so the questions are eligible for a rich result in search. */
function TypeFaqSection({ faqs, cta }: { faqs: { q: string; a: string }[]; cta: string }) {
  if (faqs.length === 0) return null;
  return (
    <section style={{ padding: "clamp(40px, 6vw, 72px) 0 0" }}>
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <div
        style={{
          fontSize: 10,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: theme.color.accent,
          paddingBottom: 18,
          borderBottom: `1px solid ${theme.color.ink}`,
          marginBottom: 4,
        }}
      >
        Frequently Asked Questions
      </div>
      {faqs.map((faq, i) => (
        <div key={i} style={{ padding: "20px 0", borderBottom: `1px solid ${theme.color.border}` }}>
          <div style={{ fontFamily: theme.font.serif, fontSize: 18, marginBottom: 8 }}>{faq.q}</div>
          <div style={{ fontSize: 14, color: theme.color.muted, lineHeight: 1.6 }}>{faq.a}</div>
        </div>
      ))}
      {cta && <p style={{ margin: "20px 0 0", fontSize: 13, color: theme.color.accent }}>{cta}</p>}
    </section>
  );
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await ProductRepository.findBySlug(slug);
  const settings = await GlobalSettingsRepository.get();

  if (!product || product.status !== "PUBLISHED") {
    // Not in the database yet (production hasn't been reseeded since this
    // type was added) — fall back to a minimal page built from the type
    // list alone, so this is never a dead link. No photo yet, same shared
    // enquiry form as every other product page; once the real row exists
    // (after seeding), that version takes over automatically.
    const fallback = findProductTypeBySlug(slug);
    if (!fallback) notFound();

    const material = await MaterialRepository.findBySlug(fallback.materialSlug);
    const materialName = material?.name ?? titleCaseFromSlug(fallback.materialSlug);
    const fallbackTypeContent = PRODUCT_TYPE_CONTENT[fallback.type.slug];
    const fallbackReview = await ReviewRepository.findForMaterial(fallback.materialSlug);
    const fallbackTestimonial = fallbackReview
      ? { quote: fallbackReview.text, attribution: fallbackReview.customerName, rating: fallbackReview.rating }
      : TESTIMONIAL_FALLBACK;

    return (
      <main
        style={{
          padding: `clamp(48px, 8vw, 110px) ${pagePadX} clamp(64px, 10vw, 160px)`,
        }}
      >
        <Breadcrumbs
          items={[
            { name: "Products", path: "/materials" },
            { name: materialName, path: `/materials/${fallback.materialSlug}` },
            { name: fallback.type.name, path: `/products/${slug}` },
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
          {fallback.type.name}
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
          {PRODUCT_TYPE_SEO[fallback.type.slug] ??
            `Premium ${fallback.type.name} crafted By Devyora — custom architectural elements made precisely to your drawings. Designed for durability, refined detailing and seamless installation across residential, commercial and restoration projects.`}
        </p>

        {fallback.materialSlug === "grc" || fallback.materialSlug === "frp" ? (
          <ProductHeroLanding
            typeSlug={fallback.type.slug}
            typeName={fallback.type.name}
            materialSlug={fallback.materialSlug}
            materialLabel={materialName}
            idPrefix={slug}
            optionThreeMobile
          />
        ) : (
          <MobileEnquiryModalProvider>
            <TypeHeroImage typeSlug={fallback.type.slug} withMobileEnquiry />
            <OptionThreeMobileExtras
              idPrefix={slug}
              heroFormSource={`${fallback.type.name} — Quick Enquiry`}
              imagePresent={Boolean(PRODUCT_TYPE_IMAGES[fallback.type.slug])}
              testimonial={fallbackTestimonial}
            />
          </MobileEnquiryModalProvider>
        )}

        <TypeBodySection paragraphs={fallbackTypeContent?.body ?? []} />
        <TypeFaqSection faqs={fallbackTypeContent?.faqs ?? []} cta={withLivePhone(fallbackTypeContent?.cta ?? "", settings.primaryPhone)} />

        <RequirementForm
          eyebrow={`${fallback.type.name} By Devyora`}
          description={`Share your drawing, reference image, dimensions or project requirement with By Devyora to discuss ${fallback.type.name}.`}
          idPrefix={slug}
        />

        <CityCoverage
          label={fallback.type.name}
          entityName={fallback.type.name}
          basePath={`/products/${slug}`}
        />
      </main>
    );
  }

  const related = await ProductRepository.findRelated(product, 4);
  const productReview = await ReviewRepository.findForMaterial(product.material.slug);
  const productTestimonial = productReview
    ? { quote: productReview.text, attribution: productReview.customerName, rating: productReview.rating }
    : TESTIMONIAL_FALLBACK;

  // Type-sample products are deliberately seeded with no images (see
  // prisma/seed.ts), so product.images is normally empty here. Previously
  // that left the gallery showing a blank placeholder box up top, with the
  // type's real photo (PRODUCT_TYPE_IMAGES) only appearing in a separate
  // strip near the bottom of the page — an inconsistent, oddly-placed
  // result compared to every other product page, where the photo IS the
  // top hero. Feed the type photo into the gallery itself when there's no
  // real upload yet, so it renders in the normal top position instead.
  const displayName = withoutSampleSuffix(product.name);
  const typeMatch = findProductTypeBySlug(product.slug);
  const typeSlug = typeMatch?.type.slug;
  const typeImage = typeSlug ? PRODUCT_TYPE_IMAGES[typeSlug] : undefined;
  // GRC and FRP sub-products get the visual hero + "Start Your Project" form
  // landing section (components/site/product-hero-landing.tsx) in place of
  // the plain gallery below — every other material's product page is
  // untouched and keeps ProductDetailInteractive exactly as before.
  const useHeroLanding =
    typeMatch?.materialSlug === "grc" || typeMatch?.materialSlug === "frp";
  // Same reasoning as generateMetadata above: a type-sample's shortDescription
  // is only generic seed boilerplate, so the keyword-targeted sentence takes
  // priority over it here too, for a real (non-type) product's authored text.
  const typeSeo = typeSlug ? PRODUCT_TYPE_SEO[typeSlug] : undefined;
  // Same priority-over-generic-seed-boilerplate reasoning as typeSeo above,
  // for the long-form description section further down: a type-sample's
  // `description` is itself only generic placeholder text, never
  // hand-authored copy, so the real paragraphs take priority when present.
  const typeContent = typeSlug ? PRODUCT_TYPE_CONTENT[typeSlug] : undefined;
  const bodyParagraphs = typeContent?.body ?? (product.description ? [product.description] : []);
  const galleryImages =
    product.images.length > 0
      ? product.images.map((img) => ({
          id: img.id,
          url: img.url,
          alt: img.alt,
          variantId: img.variantId,
          isPrimary: img.isPrimary,
        }))
      : typeImage
        ? [{ id: "type-photo", url: typeImage.url, alt: typeImage.alt, variantId: null, isPrimary: true }]
        : [];

  return (
    <main
      style={{
        padding: `clamp(48px, 8vw, 110px) ${pagePadX} clamp(64px, 10vw, 160px)`,
      }}
    >
      <JsonLd
        data={productJsonLd({
          name: displayName,
          description: product.description ?? product.shortDescription,
          slug: product.slug,
          image: product.images[0]?.url ?? null,
          sku: product.sku,
          brand: product.material.name,
          variants: product.variants.map((v) => ({
            sku: v.sku,
            price: v.price ? v.price.toString() : null,
            currency: v.currency,
            inStock: v.inStock,
          })),
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Products", path: "/materials" },
          {
            name: product.material.name,
            path: `/materials/${product.material.slug}`,
          },
          ...(product.category
            ? [
                {
                  name: product.category.name,
                  path: `/categories/${product.category.slug}`,
                },
              ]
            : []),
          { name: displayName, path: `/products/${product.slug}` },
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
        {displayName}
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
        {typeSeo ||
          product.shortDescription ||
          `Premium ${displayName} crafted By Devyora — custom architectural elements made precisely to your drawings. Designed for durability, refined detailing and seamless installation across residential, commercial and restoration projects.`}
      </p>

      {useHeroLanding && typeMatch ? (
        <ProductHeroLanding
          typeSlug={typeMatch.type.slug}
          typeName={typeMatch.type.name}
          materialSlug={typeMatch.materialSlug}
          materialLabel={product.material.name}
          idPrefix={product.slug}
          optionThreeMobile
        />
      ) : (
        <MobileEnquiryModalProvider>
          <ProductDetailInteractive
            productName={displayName}
            images={galleryImages}
            variants={product.variants.map((v) => ({
              id: v.id,
              sku: v.sku,
              name: v.name,
              size: v.size,
              finish: v.finish,
              color: v.color,
              price: v.price ? v.price.toString() : null,
              currency: v.currency,
              inStock: v.inStock,
              isDefault: v.isDefault,
            }))}
            withMobileEnquiry
          />
          <OptionThreeMobileExtras
            idPrefix={product.slug}
            heroFormSource={`${displayName} — Quick Enquiry`}
            imagePresent={galleryImages.length > 0}
            testimonial={productTestimonial}
          />
        </MobileEnquiryModalProvider>
      )}

      <TypeBodySection paragraphs={bodyParagraphs} />

      {product.specifications.length > 0 && (
        <section style={{ padding: "clamp(40px, 6vw, 72px) 0 0" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: theme.color.accent,
              paddingBottom: 18,
              borderBottom: `1px solid ${theme.color.ink}`,
              marginBottom: 4,
            }}
          >
            Specification
          </div>
          {product.specifications.map((s) => (
            <div
              key={s.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 24,
                padding: "14px 0",
                borderBottom: `1px solid ${theme.color.border}`,
                fontSize: 14,
              }}
            >
              <span style={{ color: theme.color.muted }}>{s.key}</span>
              <span style={{ textAlign: "right" }}>{s.value}</span>
            </div>
          ))}
        </section>
      )}

      {product.downloads.length > 0 && (
        <section style={{ padding: "clamp(40px, 6vw, 72px) 0 0" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: theme.color.accent,
              paddingBottom: 18,
              borderBottom: `1px solid ${theme.color.ink}`,
              marginBottom: 4,
            }}
          >
            Downloads
          </div>
          {product.downloads.map((d) => (
            <a
              key={d.id}
              href={d.fileUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto auto",
                alignItems: "center",
                gap: 24,
                padding: "16px 0",
                borderBottom: `1px solid ${theme.color.border}`,
                fontSize: 14,
              }}
            >
              <span>{d.name}</span>
              <span style={{ fontSize: 12, color: theme.color.muted }}>
                {formatBytes(d.fileSize)}
              </span>
              <span
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: theme.color.accent,
                }}
              >
                Download ↓
              </span>
            </a>
          ))}
        </section>
      )}

      <TypeFaqSection faqs={typeContent?.faqs ?? []} cta={withLivePhone(typeContent?.cta ?? "", settings.primaryPhone)} />

      <RequirementForm
        eyebrow={`${displayName} By Devyora`}
        description={`Share your drawing, reference image, dimensions or project requirement with By Devyora to discuss ${displayName}.`}
        idPrefix={product.slug}
      />

      <CityCoverage
        label={displayName}
        entityName={displayName}
        basePath={`/products/${product.slug}`}
      />

      {related.length > 0 && (
        <section style={{ padding: "clamp(56px, 9vw, 130px) 0 0" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: theme.color.accent,
              paddingBottom: 20,
              borderBottom: `1px solid ${theme.color.ink}`,
              marginBottom: 28,
            }}
          >
            You might also specify
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
              gap: "clamp(20px, 3vw, 32px)",
            }}
          >
            {related.map((p) => (
              <ProductLink
                key={p.id}
                href={`/products/${p.slug}`}
                title={withoutSampleSuffix(p.name)}
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                <ImagePlaceholder label={withoutSampleSuffix(p.name)} />
                <span style={{ fontFamily: theme.font.serif, fontSize: 20 }}>
                  {withoutSampleSuffix(p.name)}
                </span>
              </ProductLink>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

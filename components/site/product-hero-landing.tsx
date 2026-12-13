import Image from "next/image";
import { ShieldCheck, Building2, MapPinned } from "lucide-react";
import { theme } from "@/lib/theme";
import { PrimaryButton, SecondaryButton } from "@/components/site/ui";
import { PRODUCT_TYPE_IMAGES } from "@/lib/product-types";
import { MATERIAL_NAV_IMAGES } from "@/lib/material-nav";
import { PRODUCT_HERO_CONTENT } from "@/lib/product-hero-content";

/**
 * Visual, conversion-focused hero + enquiry-form landing section used in
 * place of the plain hero image / gallery, for GRC and FRP sub-product
 * pages only (see app/(site)/products/[slug]/page.tsx). Every other
 * material keeps its existing TypeHeroImage / ProductDetailInteractive
 * treatment untouched.
 *
 * IMPORTANT — every PRODUCT_TYPE_IMAGES photo (and the material-level
 * MATERIAL_NAV_IMAGES photo used as its fallback) is itself a finished
 * marketing graphic with its own headline, gold rule and tagline already
 * baked into the pixels, bottom-left. Drawing a second HTML text overlay
 * on top of one of these — as an earlier version of this component did —
 * visibly doubled the text and, worse, a mismatched crop box clipped the
 * baked-in copy at the left edge. So: when a type has its own dedicated
 * photo, this renders ONLY that image (object-fit: contain, never
 * cropped) with no text overlay of any kind — the image already *is* the
 * headline. The hand-written copy in lib/product-hero-content.ts is only
 * ever shown, as plain (non-overlaid) heading text above the image, for a
 * type with no dedicated photo yet (currently just GRC Planters), whose
 * fallback material photo carries generic material-level copy that
 * doesn't fit the specific product.
 *
 * The "Start Your Project" card floats over the image's lower-right —
 * every sampled photo in this set keeps that corner clear (the baked-in
 * text block is always bottom-left), so this is safe across the set.
 *
 * The stats/testimonial strip below deliberately avoids a fabricated
 * named reviewer, photo or star rating (confirmed with the client) — a
 * made-up "4.8/5" would be exactly the kind of manipulated-review content
 * Google's policies target. It uses a generic icon in place of a photo,
 * a role-based non-identifying attribution, and an honest claim ("Pan-
 * India Delivery") instead of an invented satisfaction score, while
 * keeping the reference layout's icon-row rhythm.
 */

const STATS = [
  { icon: ShieldCheck, value: "25+", label: "Years of Expertise" },
  { icon: Building2, value: "500+", label: "Projects Delivered" },
  { icon: MapPinned, value: "Pan-India", label: "Delivery & Installation" },
];

const TESTIMONIAL = {
  quote:
    "By Devyora's craftsmanship and attention to detail brought our design vision to life — exactly to specification, delivered on time.",
  attribution: "Project Architect, Residential Development",
};

export function ProductHeroLanding({
  typeSlug,
  typeName,
  materialSlug,
  materialLabel,
  idPrefix,
}: {
  typeSlug: string;
  typeName: string;
  materialSlug: string;
  materialLabel: string;
  idPrefix: string;
}) {
  const ownImage = PRODUCT_TYPE_IMAGES[typeSlug];
  const materialUrl = MATERIAL_NAV_IMAGES[materialSlug];
  const image =
    ownImage ??
    (materialUrl
      ? { url: materialUrl, alt: `${materialLabel} architectural collection — By Devyora` }
      : undefined);
  const hasOwnHeadline = Boolean(ownImage);
  const copy = PRODUCT_HERO_CONTENT[typeSlug];
  const formId = `${idPrefix}-start-project`;

  const fieldLabelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: 6,
    fontSize: 9,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: theme.color.accent,
  };

  const fieldInputStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    border: `1px solid ${theme.color.border}`,
    outline: "none",
    background: theme.color.bg,
    color: theme.color.ink,
    fontFamily: "inherit",
    fontSize: 14,
    padding: "11px 13px",
  };

  return (
    <section style={{ marginBottom: "clamp(40px, 6vw, 72px)" }}>
      {!hasOwnHeadline && copy && (
        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: theme.color.accent,
              marginBottom: 14,
            }}
          >
            {materialLabel} — {typeName.replace(`${materialLabel} `, "")}
          </div>
          <h2
            style={{
              fontFamily: theme.font.serif,
              fontWeight: 400,
              fontSize: "clamp(28px, 4vw, 46px)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              margin: "0 0 12px",
              color: theme.color.ink,
            }}
          >
            {copy.headline}
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.5,
              color: theme.color.muted,
              maxWidth: "42ch",
              margin: 0,
            }}
          >
            {copy.tagline}
          </p>
        </div>
      )}

      {/* HERO IMAGE, with CTAs attached directly below it and the
          "Start Your Project" card floating over its lower-right. */}
      <div style={{ position: "relative" }}>
        {image && (
          <div
            style={{
              position: "relative",
              aspectRatio: "16/9",
              overflow: "hidden",
              background: theme.color.mutedBg,
            }}
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            background: theme.color.bg,
            padding: "20px 0 0",
          }}
        >
          <PrimaryButton href={`#${formId}`}>Enquire Now →</PrimaryButton>
          <SecondaryButton href="/projects">Explore Projects →</SecondaryButton>
        </div>

        {/* "Start Your Project" form card. Dedicated type photos keep their
            baked-in text bottom-left, so the card can safely float over
            the lower-right on desktop/tablet (dropping to a plain
            full-width block on phones — see .hero-form-card-float in
            app/globals.css). The material-level fallback photo (no
            dedicated type photo yet) instead centres its own baked-in
            text, so floating a card over it would clip that text — it
            gets a plain, non-overlapping block below the image instead. */}
        <div
          id={formId}
          className={hasOwnHeadline ? "hero-form-card-float" : undefined}
          style={{
            position: hasOwnHeadline ? "absolute" : "static",
            top: hasOwnHeadline ? "38%" : undefined,
            right: hasOwnHeadline ? "clamp(16px, 4vw, 48px)" : undefined,
            width: hasOwnHeadline ? "min(380px, 38%)" : "min(420px, 100%)",
            marginTop: hasOwnHeadline ? undefined : 24,
            background: theme.color.bg,
            border: `1px solid ${theme.color.border}`,
            boxShadow: "0 24px 60px rgba(18,17,16,0.14)",
            padding: "clamp(22px, 3vw, 32px)",
            scrollMarginTop: 100,
          }}
        >
          <h3
            style={{
              fontFamily: theme.font.serif,
              fontWeight: 400,
              fontSize: 24,
              margin: "0 0 6px",
            }}
          >
            Start Your Project
          </h3>
          <p style={{ fontSize: 12.5, color: theme.color.muted, margin: "0 0 18px" }}>
            Get in touch with our team.
          </p>

          <form
            action="/contact"
            method="GET"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div>
              <label htmlFor={`${idPrefix}-hero-name`} style={fieldLabelStyle}>
                Your Name
              </label>
              <input
                id={`${idPrefix}-hero-name`}
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
                style={fieldInputStyle}
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-hero-email`} style={fieldLabelStyle}>
                Your Email
              </label>
              <input
                id={`${idPrefix}-hero-email`}
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                style={fieldInputStyle}
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-hero-requirements`} style={fieldLabelStyle}>
                Your Project Details
              </label>
              <textarea
                id={`${idPrefix}-hero-requirements`}
                name="requirements"
                placeholder="Tell us about your project, dimensions, quantity or requirements..."
                required
                rows={3}
                style={{ ...fieldInputStyle, resize: "vertical", lineHeight: 1.5 }}
              />
            </div>

            <button
              type="submit"
              style={{
                border: "none",
                background: theme.color.ink,
                color: theme.color.onDark,
                padding: "14px 20px",
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "inherit",
                marginTop: 2,
              }}
            >
              Get a Quote →
            </button>
          </form>
        </div>
      </div>

      {/* STATS + TESTIMONIAL STRIP */}
      <div
        className="grid-stack-tablet"
        style={{
          display: "grid",
          gridTemplateColumns: "auto auto auto 1fr",
          gap: "clamp(24px, 4vw, 48px)",
          alignItems: "center",
          marginTop: "clamp(28px, 4vw, 44px)",
          padding: "clamp(24px, 3.5vw, 36px) clamp(20px, 5vw, 72px)",
          background: theme.color.mutedBg,
          borderTop: `1px solid ${theme.color.border}`,
          borderBottom: `1px solid ${theme.color.border}`,
        }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} style={{ whiteSpace: "nowrap" }}>
            <stat.icon size={22} strokeWidth={1.5} color={theme.color.accent} style={{ marginBottom: 10 }} />
            <div
              style={{
                fontFamily: theme.font.serif,
                fontSize: "clamp(24px, 3vw, 32px)",
                lineHeight: 1,
                color: theme.color.ink,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: theme.color.muted,
                marginTop: 4,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}

        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
            borderLeft: `1px solid ${theme.color.border}`,
            paddingLeft: "clamp(20px, 3vw, 36px)",
          }}
        >
          <div
            aria-hidden
            style={{
              flexShrink: 0,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: theme.color.ink,
              color: theme.color.onDark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: theme.font.serif,
              fontSize: 17,
            }}
          >
            “
          </div>
          <div>
            <p
              style={{
                fontFamily: theme.font.serif,
                fontSize: 16,
                fontStyle: "italic",
                lineHeight: 1.45,
                color: theme.color.ink,
                margin: "0 0 8px",
                maxWidth: "52ch",
              }}
            >
              “{TESTIMONIAL.quote}”
            </p>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: theme.color.accent,
              }}
            >
              — {TESTIMONIAL.attribution}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

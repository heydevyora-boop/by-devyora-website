import Image from "next/image";
import { ShieldCheck, Building2, MapPinned, Star, User } from "lucide-react";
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
 * photo, this renders ONLY that image with no text overlay of any kind —
 * the image already *is* the headline. The hand-written copy in
 * lib/product-hero-content.ts is only ever shown, as plain (non-overlaid)
 * heading text above the image, for a type with no dedicated photo yet
 * (currently just GRC Planters), whose fallback material photo carries
 * generic material-level copy that doesn't fit the specific product.
 *
 * The hero photo is full-bleed (edge-to-edge, same 100vw/negative-margin
 * technique TypeHeroImage uses elsewhere) with its aspect-ratio box
 * matched to each image's own native ratio — 4/3 for the two Jharokha
 * photos, 16/9 for every other one — so object-fit: cover fills the box
 * exactly with no letterboxing and (per measured pixel dimensions) crops
 * at most ~1%, nowhere near the baked-in text's margin from the frame.
 *
 * The "Start Your Project" card floats over the image's lower-right —
 * every sampled photo in this set keeps that corner clear (the baked-in
 * text block is always bottom-left) — anchored by a fixed `bottom`
 * offset off the image's own bottom edge (not a % of some taller combined
 * wrapper), so the overhang is identical at every viewport width instead
 * of landing flush against the image on some screens and not others.
 *
 * The stats/testimonial strip below uses a neutral placeholder avatar
 * icon (not a real photo) and a role-based, non-identifying attribution —
 * there's no real photo or name to show yet. Swap PLACEHOLDER_AVATAR for
 * a real <Image> once the client supplies an actual customer photo (and,
 * optionally, a real name/role to replace TESTIMONIAL.attribution).
 */

const JHAROKHA_ASPECT_RATIO_SLUGS = new Set(["grc-jharokha", "frp-jharokha"]);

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
  const imageAspectRatio = JHAROKHA_ASPECT_RATIO_SLUGS.has(typeSlug) ? "4/3" : "16/9";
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

  const cardChromeStyle: React.CSSProperties = {
    background: theme.color.bg,
    border: `1px solid ${theme.color.border}`,
    boxShadow: "0 24px 60px rgba(18,17,16,0.14)",
    padding: "clamp(22px, 3vw, 32px)",
    scrollMarginTop: 100,
  };

  const formCardInner = (
    <>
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
    </>
  );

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

      {/* HERO IMAGE — full-bleed edge-to-edge, nothing left showing on
          either side. The floating "Start Your Project" card (when the
          photo has its own baked-in headline, so the corner is safe) lives
          inside this same full-width box, anchored to a fixed offset off
          ITS bottom edge — see the file-level comment for why. */}
      {image && (
        <div
          style={{
            position: "relative",
            width: "100vw",
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
          }}
        >
          <div
            style={{
              position: "relative",
              aspectRatio: imageAspectRatio,
              overflow: "hidden",
              background: theme.color.mutedBg,
            }}
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          {hasOwnHeadline && (
            <div
              id={formId}
              className="hero-form-card-float"
              style={{
                position: "absolute",
                bottom: "-32px",
                right: "clamp(16px, 4vw, 48px)",
                width: "min(380px, 42vw)",
                ...cardChromeStyle,
              }}
            >
              {formCardInner}
            </div>
          )}
        </div>
      )}

      {/* The material-level fallback photo (no dedicated type photo yet)
          centres its own baked-in text, so the card can't float over it —
          it gets a plain, non-overlapping block in normal page flow
          instead, back inside the regular content column. */}
      {!hasOwnHeadline && image && (
        <div
          id={formId}
          style={{
            position: "static",
            width: "min(420px, 100%)",
            marginTop: 24,
            ...cardChromeStyle,
          }}
        >
          {formCardInner}
        </div>
      )}

      {/* CTA row — pushed down far enough to clear the floating card's
          fixed 32px overhang past the image, plus a clean visual gap, so
          the card never touches/crowds these buttons. */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 14,
          background: theme.color.bg,
          padding: hasOwnHeadline ? "64px 0 0" : "20px 0 0",
        }}
      >
        <PrimaryButton href={`#${formId}`}>Enquire Now →</PrimaryButton>
        <SecondaryButton href="/projects">Explore Projects →</SecondaryButton>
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
          {/* Placeholder avatar — swap for a real customer photo once
              supplied (see file-level comment above). */}
          <div
            aria-hidden
            style={{
              flexShrink: 0,
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: theme.color.mutedBg,
              border: `1px solid ${theme.color.border}`,
              color: theme.color.muted,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <User size={20} strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ display: "flex", gap: 2, marginBottom: 7 }} aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill={theme.color.accent} color={theme.color.accent} />
              ))}
            </div>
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

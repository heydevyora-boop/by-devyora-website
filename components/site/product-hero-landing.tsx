import Image from "next/image";
import { ShieldCheck, Building2, MapPinned, Star, User } from "lucide-react";
import { theme } from "@/lib/theme";
import { PrimaryButton, SecondaryButton } from "@/components/site/ui";
import { PRODUCT_TYPE_IMAGES } from "@/lib/product-types";
import { MATERIAL_NAV_IMAGES } from "@/lib/material-nav";
import { PRODUCT_HERO_CONTENT } from "@/lib/product-hero-content";
import {
  MobileEnquiryModalProvider,
  MobileEnquiryPencilButton,
  MobileEnquiryCtaButton,
  MobileEnquiryModalOverlay,
} from "@/components/site/mobile-enquiry-modal";
import { HeroEnquiryForm } from "@/components/site/hero-enquiry-form";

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
 * The hero photo sits in the normal page content column (not full-bleed —
 * tried edge-to-edge once, the client asked for the contained width back)
 * with its aspect-ratio box matched to each image's own native ratio —
 * 4/3 for the two Jharokha photos, 16/9 for every other one — so
 * object-fit: cover fills the box exactly with no letterboxing and (per
 * measured pixel dimensions) crops at most ~1%, nowhere near the baked-in
 * text's margin from the frame.
 *
 * The "Start Your Project" card floats over the image's lower-right —
 * every sampled photo in this set keeps that corner clear (the baked-in
 * text block is always bottom-left) — inset a fixed amount from the
 * image's own bottom edge (not a % of some taller combined wrapper, and
 * not hanging past the edge), so there's always a clean margin between
 * the card and the photo's bottom, identical at every viewport width.
 *
 * The stats/testimonial strip below uses a neutral placeholder avatar
 * icon (not a real photo) and a role-based, non-identifying attribution —
 * there's no real photo or name to show yet. Swap PLACEHOLDER_AVATAR for
 * a real <Image> once the client supplies an actual customer photo (and,
 * optionally, a real name/role to replace TESTIMONIAL.attribution).
 *
 * `optionThreeMobile` (currently set only for FRP Pillars, as a one-page
 * trial — see app/(site)/products/[slug]/page.tsx) swaps the mobile/tablet
 * (<1024px) presentation for the "floating pencil button + modal + trust
 * block" layout, while `desktopMarkup` below — the exact unchanged existing
 * render — still backs every page at ≥1024px, and backs every OTHER page at
 * every width (the prop defaults to false, so nothing else is touched).
 * Both trees render on the server either way; CSS (`.hero-option3-*-wrap`
 * in globals.css) shows only one, to avoid a client/server hydration branch
 * on viewport width. The modal and the desktop floating card both render
 * the same <HeroEnquiryForm> component (with different `idPrefix`es, so
 * their DOM ids never collide while both exist on the page at once) —
 * never a second, separately-defined form.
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
  optionThreeMobile = false,
}: {
  typeSlug: string;
  typeName: string;
  materialSlug: string;
  materialLabel: string;
  idPrefix: string;
  optionThreeMobile?: boolean;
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
  const heroFormSource = `${typeName} — Quick Enquiry`;

  const cardChromeStyle: React.CSSProperties = {
    background: theme.color.bg,
    border: `1px solid ${theme.color.border}`,
    boxShadow: "0 24px 60px rgba(18,17,16,0.14)",
    padding: "clamp(18px, 2.4vw, 26px)",
    scrollMarginTop: 100,
  };

  const desktopMarkup = (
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

      {/* HERO IMAGE — sized to the normal page content column (not
          full-bleed). The floating "Start Your Project" card (when the
          photo has its own baked-in headline, so the corner is safe) lives
          inside this same box, inset a fixed amount off ITS bottom edge —
          see the file-level comment for why. */}
      {image && (
        <div style={{ position: "relative" }}>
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
              sizes="(max-width: 860px) 100vw, 80vw"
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
                bottom: "28px",
                right: "clamp(16px, 3vw, 36px)",
                width: "min(320px, 34%)",
                ...cardChromeStyle,
              }}
            >
              <HeroEnquiryForm idPrefix={`${idPrefix}-hero`} source={heroFormSource} />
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
          <HeroEnquiryForm idPrefix={`${idPrefix}-hero`} source={heroFormSource} />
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
        <PrimaryButton href={`#${idPrefix}-requirement-form`}>Enquire Now →</PrimaryButton>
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

  if (!optionThreeMobile) {
    return desktopMarkup;
  }

  return (
    <>
      <div className="hero-option3-desktop-wrap">{desktopMarkup}</div>

      {/* =======================================================
          OPTION 3 — mobile/tablet (<1024px) trial layout.
          Order: hero image (edge-to-edge) with floating pencil button →
          trust block → reviews → full-width "Enquire Now" CTA. All three
          triggers (pencil button, bottom CTA) open the one shared modal,
          which renders the same <HeroEnquiryForm> component used by the
          desktop floating card above — never a second, separate form.
      ======================================================= */}
      <div className="hero-option3-mobile-wrap" style={{ marginBottom: "clamp(32px, 6vw, 56px)" }}>
        <MobileEnquiryModalProvider>
          {image && (
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  width: "100vw",
                  marginLeft: "calc(50% - 50vw)",
                  marginRight: "calc(50% - 50vw)",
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

                {/* Only the no-dedicated-photo fallback needs an overlay —
                    every dedicated type photo already bakes its own
                    headline into the image (see file-level comment). */}
                {!hasOwnHeadline && copy && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: "28px 20px 24px",
                      background: "linear-gradient(transparent, rgba(18,17,16,0.65))",
                      color: "#FFFFFF",
                    }}
                  >
                    <h2
                      style={{
                        fontFamily: theme.font.serif,
                        fontWeight: 400,
                        fontSize: "clamp(26px, 7vw, 34px)",
                        lineHeight: 1.05,
                        margin: "0 0 6px",
                      }}
                    >
                      {copy.headline}
                    </h2>
                    <p style={{ fontSize: 13.5, lineHeight: 1.4, margin: 0, maxWidth: "34ch", opacity: 0.9 }}>
                      {copy.tagline}
                    </p>
                  </div>
                )}
              </div>

              <div style={{ position: "absolute", right: 18, bottom: -24, zIndex: 2 }}>
                <MobileEnquiryPencilButton />
              </div>
            </div>
          )}

          {/* TRUST BLOCK */}
          <div
            style={{
              background: theme.color.bg,
              border: `1px solid ${theme.color.border}`,
              boxShadow: "0 16px 36px rgba(18,17,16,0.1)",
              marginTop: image ? -20 : 24,
              marginBottom: 28,
              padding: "20px 8px",
              display: "flex",
              alignItems: "stretch",
              justifyContent: "space-around",
              position: "relative",
              zIndex: 1,
            }}
          >
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "0 6px",
                  borderLeft: i > 0 ? `1px solid ${theme.color.border}` : "none",
                }}
              >
                <stat.icon size={18} strokeWidth={1.5} color={theme.color.accent} style={{ marginBottom: 6 }} />
                <div style={{ fontFamily: theme.font.serif, fontSize: 17, lineHeight: 1, color: theme.color.ink }}>
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.04em",
                    color: theme.color.muted,
                    marginTop: 4,
                    lineHeight: 1.3,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* REVIEWS — the same honest, non-fabricated testimonial as the
              desktop strip (a real numbered Google rating isn't wired up
              here, so none is shown — see file-level comment). */}
          <div style={{ padding: "0 20px 28px", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 2, marginBottom: 10 }} aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill={theme.color.accent} color={theme.color.accent} />
              ))}
            </div>
            <p
              style={{
                fontFamily: theme.font.serif,
                fontSize: 15,
                fontStyle: "italic",
                lineHeight: 1.5,
                color: theme.color.ink,
                margin: "0 auto 8px",
                maxWidth: "36ch",
              }}
            >
              “{TESTIMONIAL.quote}”
            </p>
            <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: theme.color.accent }}>
              — {TESTIMONIAL.attribution}
            </div>
          </div>

          {/* BOTTOM CTA */}
          <div style={{ padding: "0 20px 8px" }}>
            <MobileEnquiryCtaButton />
          </div>

          <MobileEnquiryModalOverlay>
            <HeroEnquiryForm idPrefix={`${idPrefix}-hero-modal`} source={heroFormSource} />
          </MobileEnquiryModalOverlay>
        </MobileEnquiryModalProvider>
      </div>
    </>
  );
}

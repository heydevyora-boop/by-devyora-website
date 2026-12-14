"use client";

import { ShieldCheck, Building2, MapPinned, Star, User } from "lucide-react";
import { theme } from "@/lib/theme";
import { MobileEnquiryCtaButton, MobileEnquiryModalOverlay } from "@/components/site/mobile-enquiry-modal";
import { HeroEnquiryForm } from "@/components/site/hero-enquiry-form";

/**
 * The trust-metrics / review / bottom-CTA block of the "Option 3" mobile
 * layout (<1024px), factored out of product-hero-landing.tsx so every
 * product page — not just GRC/FRP, which render it inline inside
 * ProductHeroLanding — can attach the exact same strip under its own
 * existing hero image/gallery, with zero duplicated styling. Must be
 * rendered inside a <MobileEnquiryModalProvider> whose tree also contains
 * a <MobileEnquiryPencilButton/> placed over that page's own hero image —
 * see product-detail-client.tsx and app/(site)/products/[slug]/page.tsx's
 * TypeHeroImage for where that button is attached for non-GRC/FRP pages.
 *
 * The testimonial shown here comes from Reviews Management (/admin/reviews)
 * when an admin has assigned a published review to this page's material;
 * otherwise `testimonial` is the caller's own honest fallback copy. There is
 * no real Google rating/review integration — the star count reflects
 * `testimonial.rating`, never a fabricated or Google-branded score.
 */

const STATS = [
  { icon: ShieldCheck, value: "25+", label: "Years of Expertise" },
  { icon: Building2, value: "500+", label: "Projects Delivered" },
  { icon: MapPinned, value: "Pan-India", label: "Delivery & Installation" },
];

export function OptionThreeMobileExtras({
  idPrefix,
  heroFormSource,
  imagePresent = true,
  testimonial,
}: {
  idPrefix: string;
  heroFormSource: string;
  imagePresent?: boolean;
  testimonial: { quote: string; attribution: string; rating: number };
}) {
  return (
    <div className="hero-option3-mobile-wrap">
      {/* TRUST BLOCK */}
      <div
        style={{
          background: theme.color.bg,
          border: `1px solid ${theme.color.border}`,
          boxShadow: "0 16px 36px rgba(18,17,16,0.1)",
          marginTop: imagePresent ? 8 : 24,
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

      {/* REVIEWS */}
      <div style={{ padding: "0 20px 28px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 2, marginBottom: 10 }} aria-hidden>
          {Array.from({ length: testimonial.rating }).map((_, i) => (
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
          “{testimonial.quote}”
        </p>
        <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: theme.color.accent }}>
          — {testimonial.attribution}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div style={{ padding: "0 20px 8px" }}>
        <MobileEnquiryCtaButton />
      </div>

      <MobileEnquiryModalOverlay>
        <HeroEnquiryForm idPrefix={`${idPrefix}-hero-modal`} source={heroFormSource} />
      </MobileEnquiryModalOverlay>
    </div>
  );
}

/** The floating pencil button, pinned to a hero image's lower-right corner,
 * mobile/tablet only (<1024px) — reused by TypeHeroImage and
 * ProductDetailInteractive so neither duplicates this positioning. Must sit
 * inside a `position: relative` ancestor and the same
 * <MobileEnquiryModalProvider> as <OptionThreeMobileExtras>. */
export { MobileEnquiryPencilButton, MobileEnquiryModalProvider } from "@/components/site/mobile-enquiry-modal";

"use client";

import { useActionState } from "react";
import { theme } from "@/lib/theme";
import { submitHeroQuickEnquiry } from "@/app/actions/requirement.actions";

/**
 * The compact "Start Your Project" card used by the GRC/FRP hero landing
 * (components/site/product-hero-landing.tsx) — both its desktop floating
 * card and its Option 3 mobile/tablet modal render THIS SAME component
 * (with different `idPrefix`es, so the two never collide on DOM ids when
 * both happen to be in the document at once), rather than each having its
 * own copy of the form.
 *
 * Used to just GET to /contact with the typed values as query params, which
 * that page ignores — so it never actually reached anyone. It now saves to
 * the same Enquiry table the admin CRM reads and emails info@devyora.com,
 * via the same machinery as the "Bring your drawing to life" form further
 * down the page (see app/actions/requirement.actions.ts) — just without a
 * phone field, matching this card's existing 3-field layout.
 */
export function HeroEnquiryForm({ idPrefix, source }: { idPrefix: string; source: string }) {
  const [state, formAction, isPending] = useActionState(submitHeroQuickEnquiry, null);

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
    fontSize: 13,
    padding: "9px 11px",
  };

  if (state?.ok) {
    return (
      <div>
        <h3 style={{ fontFamily: theme.font.serif, fontWeight: 400, fontSize: 21, margin: "0 0 5px" }}>
          Thank you
        </h3>
        <p style={{ fontSize: 12.5, color: theme.color.muted, margin: 0, lineHeight: 1.5 }}>
          Your requirement has been received — our team will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <>
      <h3 style={{ fontFamily: theme.font.serif, fontWeight: 400, fontSize: 21, margin: "0 0 5px" }}>
        Start Your Project
      </h3>
      <p style={{ fontSize: 12, color: theme.color.muted, margin: "0 0 15px" }}>
        Get in touch with our team.
      </p>

      <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        <input type="hidden" name="source" value={source} />

        <div>
          <label htmlFor={`${idPrefix}-name`} style={fieldLabelStyle}>
            Your Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
            style={fieldInputStyle}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} style={fieldLabelStyle}>
            Your Email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            style={fieldInputStyle}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-requirements`} style={fieldLabelStyle}>
            Your Project Details
          </label>
          <textarea
            id={`${idPrefix}-requirements`}
            name="requirements"
            placeholder="Tell us about your project, dimensions, quantity or requirements..."
            required
            rows={3}
            style={{ ...fieldInputStyle, resize: "vertical", lineHeight: 1.5 }}
          />
        </div>

        {state && !state.ok && (
          <p style={{ color: "#B3261E", fontSize: 11.5, margin: 0 }}>{state.error}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          style={{
            border: "none",
            background: theme.color.ink,
            color: theme.color.onDark,
            padding: "12px 18px",
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            cursor: isPending ? "default" : "pointer",
            opacity: isPending ? 0.6 : 1,
            fontFamily: "inherit",
            marginTop: 2,
          }}
        >
          {isPending ? "Submitting…" : "Get a Quote →"}
        </button>
      </form>
    </>
  );
}

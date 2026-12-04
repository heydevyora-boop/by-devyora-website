import Image from "next/image";
import { theme } from "@/lib/theme";
import { TransitionLink } from "@/components/site/transition-link";
import type { JournalHighlight } from "@/lib/journal-highlights";

/**
 * Magazine-style hero for the Journal page: one large featured story beside
 * three smaller highlight rows. Purely presentational (server component,
 * no interactivity) — the filterable product grid below it is the separate
 * `JournalGrid` client component.
 */
export function JournalHero({ highlights }: { highlights: JournalHighlight[] }) {
  const [featured, ...rest] = highlights;
  if (!featured) return null;

  return (
    <div className="grid-stack-tablet" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "clamp(20px, 3vw, 32px)" }}>
      <TransitionLink
        href={featured.href}
        title={featured.title}
        style={{
          position: "relative",
          display: "block",
          minHeight: 420,
          overflow: "hidden",
          color: theme.color.onDark,
          textDecoration: "none",
          boxShadow: "0 18px 40px rgba(20,17,12,0.14)",
        }}
      >
        <Image src={featured.image} alt={featured.imageAlt} fill sizes="(max-width: 860px) 92vw, 56vw" style={{ objectFit: "cover" }} priority />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(0deg, rgba(14,12,9,.88) 0%, rgba(14,12,9,.4) 48%, rgba(14,12,9,0) 72%)",
          }}
        />
        <span
          style={{
            position: "absolute",
            left: 24,
            top: 24,
            padding: "7px 14px",
            background: theme.color.accent,
            color: theme.color.onDark,
            fontSize: 10,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          Featured Story
        </span>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "clamp(20px, 3vw, 36px)" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85, marginBottom: 12 }}>
            {featured.category} &nbsp;·&nbsp; {featured.date} &nbsp;·&nbsp; {featured.readTime}
          </div>
          <h2 style={{ margin: "0 0 12px", fontFamily: theme.font.serif, fontWeight: 400, fontSize: "clamp(26px, 3.4vw, 38px)", lineHeight: 1.12, maxWidth: "18ch" }}>
            {featured.title}
          </h2>
          <p style={{ margin: "0 0 22px", maxWidth: "48ch", fontSize: 14, lineHeight: 1.6, opacity: 0.92 }}>{featured.description}</p>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "13px 22px",
              background: theme.color.onDark,
              color: theme.color.ink,
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Read Article <span aria-hidden="true">→</span>
          </span>
        </div>
      </TransitionLink>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {rest.map((item, i) => (
          <TransitionLink
            key={item.slug}
            href={item.href}
            title={item.title}
            style={{
              display: "grid",
              gridTemplateColumns: "104px 1fr",
              gap: 16,
              alignItems: "center",
              padding: "20px 0",
              borderTop: i === 0 ? "none" : `1px solid ${theme.color.border}`,
              color: theme.color.ink,
              textDecoration: "none",
            }}
          >
            <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", background: theme.color.mutedBg }}>
              <Image src={item.image} alt={item.imageAlt} fill sizes="104px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: theme.color.accent, marginBottom: 6 }}>
                {item.category}
              </div>
              <h3 style={{ margin: "0 0 8px", fontFamily: theme.font.serif, fontWeight: 400, fontSize: 18, lineHeight: 1.25 }}>{item.title}</h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: theme.color.muted }}>
                <span>
                  {item.date} · {item.readTime}
                </span>
                <span aria-hidden="true" style={{ color: theme.color.accent }}>
                  →
                </span>
              </div>
            </div>
          </TransitionLink>
        ))}
      </div>
    </div>
  );
}

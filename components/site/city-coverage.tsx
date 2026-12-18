"use client";

import { useState } from "react";
import { theme } from "@/lib/theme";
import { TransitionLink } from "./transition-link";
import { SERVICE_COUNTRIES, SERVICE_STATE_LIST, SERVICE_CITIES, type ServiceCity } from "@/lib/data/service-cities";

type Level = "country" | "state" | "city";

function GlobeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 21s-7-6.4-7-11.5A7 7 0 0 1 19 9.5C19 14.6 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
      <path d="M10 21v-4h4v4" />
    </svg>
  );
}

const LEVELS: { level: Level; label: string; entries: ServiceCity[]; Icon: () => React.JSX.Element }[] = [
  { level: "country", label: "By Country", entries: SERVICE_COUNTRIES, Icon: GlobeIcon },
  { level: "state", label: "By State", entries: SERVICE_STATE_LIST, Icon: PinIcon },
  { level: "city", label: "By City", entries: SERVICE_CITIES, Icon: BuildingIcon },
];

// How many entries show before "Show more locations" — plenty for a few
// rows of the grid below without the longest list (countries, state) making
// the page feel endless by default.
const INITIAL_VISIBLE = 24;

/**
 * "<Material or product>, by country / by state / by city" — one switcher,
 * not three always-open sections: pick a level with the tabs, see that
 * level's full, flat, linked list of entries in a grid (no further grouping
 * — a flat list reads faster than splitting attention across state/country
 * labels), each one linking to its own page, with a "show more" toggle once
 * a list runs long.
 *
 * Each entry links to `${basePath}/<slug>` — e.g. a material page passes
 * `/materials/grc/facades` so "Bhopal" becomes
 * `/materials/grc/facades/bhopal`, "Madhya Pradesh" becomes
 * `/materials/grc/facades/madhya-pradesh`, and "India" becomes
 * `/materials/grc/facades/india` — all three resolved by the same [city]
 * route segment (see its own resolve()), since Next.js doesn't allow
 * sibling dynamic segments with different names at the same path level. A
 * product/type page passes `/products/<slug>` the same way.
 *
 * `entityName` (e.g. "GRC Jali", "GRC Facades") is the plain name those
 * pages are about, without a ", by <level>" suffix — used for the curtain
 * transition's title ("GRC Jali in Bhopal") and that page's own heading, so
 * what the animation announces matches what the destination says.
 */
export function CityCoverage({
  label,
  entityName,
  basePath,
}: {
  label: string;
  entityName: string;
  basePath: string;
}) {
  const [level, setLevel] = useState<Level>("country");
  const [expanded, setExpanded] = useState(false);

  const active = LEVELS.find((l) => l.level === level)!;
  const visibleEntries = expanded ? active.entries : active.entries.slice(0, INITIAL_VISIBLE);
  const hasMore = active.entries.length > INITIAL_VISIBLE;

  function selectLevel(next: Level) {
    if (next === level) return;
    setLevel(next);
    setExpanded(false);
  }

  return (
    <section style={{ padding: "clamp(40px, 6vw, 72px) 0 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "clamp(16px, 3vw, 32px)", marginBottom: 32 }}>
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: theme.color.border }} />
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: theme.color.accent,
            whiteSpace: "nowrap",
          }}
        >
          {label}, {active.label.toLowerCase()}
        </div>
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: theme.color.border }} />
      </div>

      <div
        role="tablist"
        aria-label={`${label} coverage level`}
        style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap", marginBottom: "clamp(28px, 4vw, 44px)" }}
      >
        {LEVELS.map((l) => {
          const isActive = l.level === level;
          return (
            <button
              key={l.level}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectLevel(l.level)}
              style={{
                appearance: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 24px",
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                border: `1px solid ${isActive ? theme.color.ink : theme.color.border}`,
                background: isActive ? theme.color.ink : "transparent",
                color: isActive ? theme.color.onDark : theme.color.muted,
                transition: "border-color 160ms ease, background-color 160ms ease, color 160ms ease",
              }}
            >
              <l.Icon />
              {l.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
          columnGap: "clamp(16px, 3vw, 32px)",
          rowGap: 8,
        }}
      >
        {visibleEntries.map((entry) => (
          <TransitionLink
            key={entry.slug}
            href={`${basePath}/${entry.slug}`}
            title={`${entityName} in ${entry.name}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "10px 0",
              fontSize: 13,
              color: theme.color.ink,
              borderBottom: `1px solid ${theme.color.border}`,
            }}
          >
            <span>{entry.name}</span>
            <span aria-hidden="true" style={{ color: theme.color.accent, fontSize: 14 }}>
              ›
            </span>
          </TransitionLink>
        ))}
      </div>

      {/* Every location link not shown above, present in the page's HTML so
          crawlers can discover all of them (the tabs/"show more" only reveal
          them to people). Hidden from view; the grid above is unchanged. */}
      <nav hidden aria-label={`${label} — all locations`}>
        {Array.from(
          new Map(
            LEVELS.flatMap((l) => l.entries).map((entry) => [entry.slug, entry] as const)
          ).values()
        )
          .filter((entry) => !visibleEntries.some((v) => v.slug === entry.slug))
          .map((entry) => (
            <a key={entry.slug} href={`${basePath}/${entry.slug}`}>
              {entityName} in {entry.name}
            </a>
          ))}
      </nav>

      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "clamp(24px, 4vw, 36px)" }}>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            style={{
              appearance: "none",
              background: "none",
              border: 0,
              cursor: "pointer",
              padding: 0,
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: theme.color.muted,
            }}
          >
            {expanded ? "Show fewer locations ∧" : "Show more locations ∨"}
          </button>
        </div>
      )}
    </section>
  );
}

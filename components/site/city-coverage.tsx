import { theme } from "@/lib/theme";
import { TransitionLink } from "./transition-link";
import { SERVICE_COUNTRIES, SERVICE_STATE_LIST, SERVICE_CITIES, type ServiceCity } from "@/lib/data/service-cities";

/**
 * "<Material or product>, by country" / "…, by state" / "…, by city" —
 * three stacked sections, each one flat, flowing, linked list (no grouping
 * — a flat list reads faster and keeps every entry equally prominent
 * instead of splitting attention across state/country labels). Country is
 * shown first (broadest), then state, then city (narrowest) — matching the
 * page's own hero (country → state → city).
 *
 * Each entry links to `${basePath}/<slug>` — e.g. a material page passes
 * `/materials/grc/facades` so "Bhopal" becomes
 * `/materials/grc/facades/bhopal`, "Madhya Pradesh" becomes
 * `/materials/grc/facades/madhya-pradesh`, and "India" becomes
 * `/materials/grc/facades/india` — all three resolved by the same [city]
 * route segment (see its own resolve()), since Next.js doesn't allow
 * sibling dynamic segments with different names at the same path level.
 * A product/type page passes `/products/<slug>` the same way.
 *
 * `entityName` (e.g. "GRC Jali", "GRC Facades") is the plain name those
 * pages are about, without a ", by <level>" suffix — used for the curtain
 * transition's title ("GRC Jali in Bhopal") and that page's own heading,
 * so what the animation announces matches what the destination says.
 */
export function CityCoverage({
  label,
  entityName,
  basePath,
}: {
  /** The entity's own label, e.g. "GRC Jali" — each section appends its own ", by <level>". */
  label: string;
  entityName: string;
  basePath: string;
}) {
  return (
    <>
      <CoverageSection label={`${label}, by country`} entityName={entityName} basePath={basePath} entries={SERVICE_COUNTRIES} />
      <CoverageSection label={`${label}, by state`} entityName={entityName} basePath={basePath} entries={SERVICE_STATE_LIST} />
      <CoverageSection label={`${label}, by city`} entityName={entityName} basePath={basePath} entries={SERVICE_CITIES} />
    </>
  );
}

function CoverageSection({
  label,
  entityName,
  basePath,
  entries,
}: {
  label: string;
  entityName: string;
  basePath: string;
  entries: ServiceCity[];
}) {
  return (
    <section style={{ padding: "clamp(40px, 6vw, 72px) 0 0" }}>
      <div
        style={{
          fontSize: 10,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: theme.color.accent,
          paddingBottom: 18,
          borderBottom: `1px solid ${theme.color.ink}`,
          marginBottom: 26,
        }}
      >
        {label}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", rowGap: 10 }}>
        {entries.map((entry, index) => (
          <span key={entry.slug} style={{ display: "inline-flex", alignItems: "baseline" }}>
            <TransitionLink
              href={`${basePath}/${entry.slug}`}
              title={`${entityName} in ${entry.name}`}
              style={{ fontSize: 13, color: theme.color.accent }}
            >
              {entry.name}
            </TransitionLink>
            {index < entries.length - 1 && (
              <span
                aria-hidden="true"
                style={{ color: theme.color.border, margin: "0 12px", fontSize: 12 }}
              >
                ·
              </span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
}

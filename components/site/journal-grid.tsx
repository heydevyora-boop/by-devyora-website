"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { theme } from "@/lib/theme";
import { TransitionLink } from "@/components/site/transition-link";
import type { JournalCategory, JournalProduct } from "@/lib/journal-products";

/**
 * Category-wise Product Knowledge Hub grid for the Journal page.
 *
 * Two levels, not one flat list:
 *   - "All" shows one card per category (its material overview). Clicking a
 *     category card doesn't navigate away — it expands that category in
 *     place, exactly like clicking its pill above.
 *   - A specific category shows every product under it (including that same
 *     overview card, which still links to the real material page there).
 *
 * Filtering/expanding is all client-side state — no navigation, no query
 * params, so switching is instant.
 */
export function JournalGrid({ categories, products }: { categories: JournalCategory[]; products: JournalProduct[] }) {
  const [active, setActive] = useState<string>("all");

  const categoryLabel = useMemo(() => {
    const map = new Map<string, string>(categories.map((c) => [c.slug, c.label]));
    return (slug: string) => map.get(slug) ?? slug;
  }, [categories]);

  // Each category's own overview entry has slug === category (see
  // lib/journal-products.ts) — one card per category, used for the
  // collapsed "All" view instead of dumping all 89 cards at once.
  const categoryCards = useMemo(() => products.filter((p) => p.slug === p.category), [products]);

  const isAll = active === "all";
  const visible = isAll ? categoryCards : products.filter((p) => p.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter journal entries by product category"
        style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingBottom: 24, borderBottom: `1px solid ${theme.color.border}`, marginBottom: "clamp(28px, 4vw, 44px)" }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={isAll}
          onClick={() => setActive("all")}
          style={{
            padding: "8px 16px",
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            border: `1px solid ${isAll ? theme.color.ink : theme.color.border}`,
            background: isAll ? theme.color.ink : "transparent",
            color: isAll ? theme.color.onDark : theme.color.ink,
          }}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            role="tab"
            aria-selected={active === c.slug}
            onClick={() => setActive(c.slug)}
            style={{
              padding: "8px 16px",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              border: `1px solid ${active === c.slug ? theme.color.ink : theme.color.border}`,
              background: active === c.slug ? theme.color.ink : "transparent",
              color: active === c.slug ? theme.color.onDark : theme.color.ink,
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: 11, color: theme.color.muted, margin: "0 0 clamp(20px, 3vw, 32px)" }}>
        {isAll ? `${visible.length} categories` : `${visible.length} product${visible.length === 1 ? "" : "s"}`}
      </p>

      <div
        role="tabpanel"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(290px, 100%), 1fr))",
          gap: "clamp(22px, 2.8vw, 36px)",
        }}
      >
        {visible.map((product) => {
          // In the collapsed "All" view, a card expands its category in
          // place instead of navigating to the material page.
          const expandsCategory = isAll;
          const cardImage = (
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: theme.color.mutedBg }}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 44vw, 23vw"
                  style={{ objectFit: "cover" }}
                />
              ) : null}
              <span
                style={{
                  position: "absolute",
                  left: 12,
                  top: 12,
                  padding: "6px 10px",
                  background: "rgba(18,17,16,.74)",
                  color: theme.color.onDark,
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                {categoryLabel(product.category)}
              </span>
            </div>
          );

          return (
            <article
              key={product.slug}
              style={{
                display: "flex",
                flexDirection: "column",
                background: "#FFFFFF",
                border: `1px solid ${theme.color.border}`,
                boxShadow: "0 10px 26px rgba(20,17,12,0.05)",
              }}
            >
              {expandsCategory ? (
                <button
                  type="button"
                  onClick={() => setActive(product.category)}
                  style={{ appearance: "none", border: 0, padding: 0, background: "transparent", cursor: "pointer", color: theme.color.ink, textAlign: "left" }}
                >
                  {cardImage}
                </button>
              ) : (
                <TransitionLink href={product.href} title={product.name} style={{ color: theme.color.ink, textDecoration: "none" }}>
                  {cardImage}
                </TransitionLink>
              )}

              <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                <h2 style={{ margin: 0, fontFamily: theme.font.serif, fontWeight: 400, fontSize: 21, lineHeight: 1.2 }}>{product.title}</h2>
                <p style={{ margin: 0, flex: 1, fontSize: 13, color: theme.color.muted, lineHeight: 1.6 }}>{product.description}</p>
                {expandsCategory ? (
                  <button
                    type="button"
                    onClick={() => setActive(product.category)}
                    style={{
                      appearance: "none",
                      border: 0,
                      background: "transparent",
                      padding: 0,
                      marginTop: 4,
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: theme.color.accent,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    Explore {categoryLabel(product.category)} →
                  </button>
                ) : (
                  <TransitionLink
                    href={product.href}
                    title={product.name}
                    style={{ marginTop: 4, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: theme.color.accent, textDecoration: "none" }}
                  >
                    View Details →
                  </TransitionLink>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

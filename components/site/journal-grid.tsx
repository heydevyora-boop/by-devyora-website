"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { theme } from "@/lib/theme";
import { TransitionLink } from "@/components/site/transition-link";
import type { JournalCategory, JournalProduct } from "@/lib/journal-products";

/**
 * Category-wise Product Knowledge Hub grid for the Journal page.
 *
 * Filtering happens entirely client-side against the static products array
 * passed in from the server component — no navigation, no query params, so
 * switching categories is instant. "All" plus one pill per category in
 * `categories`, in the order given.
 */
export function JournalGrid({ categories, products }: { categories: JournalCategory[]; products: JournalProduct[] }) {
  const [active, setActive] = useState<string>("all");

  const categoryLabel = useMemo(() => {
    const map = new Map<string, string>(categories.map((c) => [c.slug, c.label]));
    return (slug: string) => map.get(slug) ?? slug;
  }, [categories]);

  const visible = active === "all" ? products : products.filter((p) => p.category === active);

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
          aria-selected={active === "all"}
          onClick={() => setActive("all")}
          style={{
            padding: "8px 16px",
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            border: `1px solid ${active === "all" ? theme.color.ink : theme.color.border}`,
            background: active === "all" ? theme.color.ink : "transparent",
            color: active === "all" ? theme.color.onDark : theme.color.ink,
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
        {visible.length} product{visible.length === 1 ? "" : "s"}
      </p>

      <div
        role="tabpanel"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(290px, 100%), 1fr))",
          gap: "clamp(22px, 2.8vw, 36px)",
        }}
      >
        {visible.map((product) => (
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
            <TransitionLink href={product.href} title={product.name} style={{ color: theme.color.ink, textDecoration: "none" }}>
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
            </TransitionLink>

            <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              <h2 style={{ margin: 0, fontFamily: theme.font.serif, fontWeight: 400, fontSize: 21, lineHeight: 1.2 }}>{product.title}</h2>
              <p style={{ margin: 0, flex: 1, fontSize: 13, color: theme.color.muted, lineHeight: 1.6 }}>{product.description}</p>
              <TransitionLink
                href={product.href}
                title={product.name}
                style={{ marginTop: 4, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: theme.color.accent, textDecoration: "none" }}
              >
                View Details →
              </TransitionLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { theme } from "@/lib/theme";
import { TransitionLink } from "./transition-link";
import { usePageTransition } from "./page-transition";

type NavItem = {
  href: string;
  label: string;
  newTab?: boolean;
};

type ProductType = { name: string; slug: string };

type ProductItem = {
  name: string;
  slug: string;
  image: string;
  // Sub-types shown in the expandable panel under each tile — same shape
  // and source (lib/product-types.ts via header.tsx) as the desktop
  // Products dropdown's types panel.
  types?: ProductType[];
};

export function MobileNav({
  nav,
  products,
}: {
  nav: NavItem[];
  products: ProductItem[];
}) {
  const [open, setOpen] = useState(false);
  const [openTypesFor, setOpenTypesFor] = useState<string | null>(null);
  const { start } = usePageTransition();

  // Don't carry a selection over to the next time the menu opens.
  useEffect(() => {
    if (!open) setOpenTypesFor(null);
  }, [open]);

  const selectedProduct = products.find((p) => p.slug === openTypesFor) ?? null;
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProducts = useMemo(
    () => (normalizedQuery ? products.filter((p) => p.name.toLowerCase().includes(normalizedQuery)) : products),
    [products, normalizedQuery]
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="mobile-menu-toggle"
        style={{
          appearance: "none",
          border: 0,
          background: "transparent",
          padding: 8,
          margin: "-8px",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 5,
          cursor: "pointer",
        }}
      >
        <span
          style={{
            display: "block",
            width: 22,
            height: 1,
            background: theme.color.ink,
            transition: "transform 200ms ease, opacity 200ms ease",
            transform: open ? "translateY(6px) rotate(45deg)" : "none",
          }}
        />
        <span
          style={{
            display: "block",
            width: 22,
            height: 1,
            background: theme.color.ink,
            transition: "opacity 200ms ease",
            opacity: open ? 0 : 1,
          }}
        />
        <span
          style={{
            display: "block",
            width: 22,
            height: 1,
            background: theme.color.ink,
            transition: "transform 200ms ease, opacity 200ms ease",
            transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
          }}
        />
      </button>

      <div
        aria-hidden={!open}
        className="mobile-menu-panel"
        style={{
          position: "fixed",
          top: "var(--site-header-height, 81px)",
          left: 0,
          right: 0,
          height: "calc(100vh - var(--site-header-height, 81px))",
          zIndex: 30,
          background: theme.color.bg,
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transform: open ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1), visibility 240ms",
        }}
      >
        <div style={{ paddingTop: 20 }}>
          <div
            style={{
              padding: "0 clamp(20px, 5vw, 40px)",
              marginBottom: 16,
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: theme.color.muted,
            }}
          >
            Products
          </div>

          {/* Static grid — no auto-scroll/drag animation here (that stays on
              the desktop Products dropdown's own rail, unchanged). Each tile
              navigates to its material on tap; the chevron in its corner
              reveals that material's sub-products in the shared panel below,
              exactly as the old rail's per-card chevron did. */}
          <div style={{ padding: "0 clamp(20px, 5vw, 40px)" }}>
            <div style={{ position: "relative", marginBottom: 16 }}>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "flex",
                  color: "#A6A29B",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products…"
                aria-label="Search products"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "10px 14px 10px 36px",
                  fontSize: 13,
                  border: "1px solid #E4E1DC",
                  background: "#FFFFFF",
                  color: "#121110",
                }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {visibleProducts.map((product) => {
                const typesOpen = openTypesFor === product.slug;
                return (
                  <div key={product.slug} style={{ position: "relative" }}>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        start(`/materials/${product.slug}`, product.name);
                      }}
                      style={{
                        appearance: "none",
                        border: 0,
                        background: "transparent",
                        padding: 0,
                        width: "100%",
                        textAlign: "left",
                        cursor: "pointer",
                        display: "block",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          aspectRatio: "4/3",
                          overflow: "hidden",
                          background: "#F6F4F1",
                        }}
                      >
                        <img
                          src={product.image}
                          alt={`${product.name} architectural material`}
                          loading="eager"
                          decoding="async"
                          draggable={false}
                          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            bottom: 0,
                            padding: "20px 10px 10px",
                            background: "linear-gradient(transparent, rgba(18,17,16,0.55))",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: theme.font.serif,
                              fontSize: 17,
                              color: "#FFFFFF",
                            }}
                          >
                            {product.name}
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Reveals that material's types in the shared panel
                        below the grid — a separate control from the tile
                        above so it never triggers navigation. */}
                    <button
                      type="button"
                      aria-label={`${product.name} types`}
                      aria-expanded={typesOpen}
                      onClick={(event) => {
                        event.stopPropagation();
                        setOpenTypesFor((current) => (current === product.slug ? null : product.slug));
                      }}
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        width: "50%",
                        height: "50%",
                        appearance: "none",
                        border: 0,
                        background: "transparent",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="mobile-nav-type-chevron"
                        style={{
                          position: "absolute",
                          top: 8,
                          right: 8,
                          width: 26,
                          height: 26,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "50%",
                          background: "rgba(18,17,16,0.55)",
                          transition: "background 150ms ease",
                        }}
                      >
                        <svg
                          width="11"
                          height="7"
                          viewBox="0 0 11 7"
                          fill="none"
                          style={{
                            transform: typesOpen ? "rotate(180deg)" : "none",
                            transition: "transform 200ms ease",
                          }}
                        >
                          <path d="M1 1L5.5 5.5L10 1" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TYPES PANEL — shared across all cards, same shape as the desktop
              dropdown's. Sits outside .product-rail so it's never clipped by
              the rail's overflow mask. */}
          <div
            style={{
              padding: "0 clamp(20px, 5vw, 40px)",
              maxHeight: selectedProduct ? 320 : 0,
              overflow: "hidden",
              transition: "max-height 280ms ease",
            }}
          >
            {selectedProduct && (
              <div style={{ borderTop: `1px solid ${theme.color.border}`, padding: "18px 0 4px" }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#8C6A45",
                    marginBottom: 14,
                  }}
                >
                  {selectedProduct.name} — Range of Products
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingBottom: 14 }}>
                  {selectedProduct.types && selectedProduct.types.length > 0 ? (
                    selectedProduct.types.map((t) => (
                      <TransitionLink
                        key={t.slug}
                        href={`/products/${t.slug}-sample`}
                        title={t.name}
                        onClick={() => setOpen(false)}
                        className="type-pill"
                        style={{
                          padding: "9px 16px",
                          border: `1px solid ${theme.color.border}`,
                          fontSize: 12,
                          color: theme.color.ink,
                        }}
                      >
                        {t.name}
                      </TransitionLink>
                    ))
                  ) : (
                    <span style={{ fontSize: 12, color: "#A6A29B" }}>Range of products coming soon.</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "28px clamp(20px, 5vw, 40px) 40px",
          }}
        >
          <TransitionLink
            href="/materials"
            title="Products"
            onClick={() => setOpen(false)}
            style={{
              padding: "0 0 22px",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: theme.color.muted,
            }}
          >
            View all products →
          </TransitionLink>

          {nav.map((item) =>
            item.newTab || item.href.startsWith("http") ? (
              <a
                key={item.href}
                href={item.href}
                target={item.newTab ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                style={{
                  padding: "18px 0",
                  borderTop: `1px solid ${theme.color.border}`,
                  fontSize: 22,
                  fontFamily: theme.font.serif,
                  color: theme.color.ink,
                }}
              >
                {item.label}
              </a>
            ) : (
              <TransitionLink
                key={item.href}
                href={item.href}
                title={item.label}
                onClick={() => setOpen(false)}
                style={{
                  padding: "18px 0",
                  borderTop: `1px solid ${theme.color.border}`,
                  fontSize: 22,
                  fontFamily: theme.font.serif,
                  color: theme.color.ink,
                }}
              >
                {item.label}
              </TransitionLink>
            )
          )}
        </nav>
      </div>
    </>
  );
}

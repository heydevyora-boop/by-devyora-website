"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

// Short descriptor shown under each material's name in the stacked rows.
const PRODUCT_SUBTITLES: Record<string, string> = {
  grc: "Architectural Elements",
  frp: "Facade & Forms",
  terracotta: "Jali & Cladding",
  wpc: "Decking & Pergolas",
  uhpc: "Panels & Pillars",
  marble: "Carved & Inlay",
  "grg-pop": "Ceilings & Cornices",
  planters: "Indoor & Outdoor",
  "wall-art": "Sculptural & Relief",
  brass: "Antiques & Accents",
  "handmade-ceramics": "Tiles, Basins & Murals",
  terrazzo: "Cast & On-Site",
  "designer-tiles": "Designer Surfaces",
  basins: "Designer Basins",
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

  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Bring the opened material to the top of the menu so its products are
  // fully in view right under it, not pushed below the fold.
  useEffect(() => {
    if (!openTypesFor) return;
    const timer = window.setTimeout(() => {
      rowRefs.current[openTypesFor]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [openTypesFor]);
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

            {/* Stacked horizontal rows — every material visible at once. Tapping
                a row opens its products inline, directly under that row (an
                accordion), so the range appears in front of the person and
                every other material stays visible above and below it. */}
            <div style={{ borderTop: `1px solid ${theme.color.border}`, marginBottom: 8 }}>
              {visibleProducts.map((product) => {
                const typesOpen = openTypesFor === product.slug;
                const hasTypes = Boolean(product.types && product.types.length > 0);
                const panelId = `mobile-nav-types-${product.slug}`;
                return (
                  <div
                    key={product.slug}
                    ref={(el) => {
                      rowRefs.current[product.slug] = el;
                    }}
                    style={{ borderBottom: `1px solid ${theme.color.border}`, scrollMarginTop: 8 }}
                  >
                    <button
                      type="button"
                      aria-expanded={hasTypes ? typesOpen : undefined}
                      aria-controls={hasTypes ? panelId : undefined}
                      onClick={() => {
                        if (!hasTypes) {
                          setOpen(false);
                          start(`/materials/${product.slug}`, product.name);
                          return;
                        }
                        setOpenTypesFor((current) => (current === product.slug ? null : product.slug));
                      }}
                      style={{
                        appearance: "none",
                        border: 0,
                        background: "transparent",
                        padding: "8px 0",
                        width: "100%",
                        textAlign: "left",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        color: theme.color.ink,
                      }}
                    >
                      <span
                        style={{
                          flex: "0 0 auto",
                          width: "clamp(84px, 22vw, 132px)",
                          aspectRatio: "3/2",
                          overflow: "hidden",
                          background: "#F6F4F1",
                          display: "block",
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
                      </span>
                      <span style={{ flex: "1 1 auto", minWidth: 0 }}>
                        <span
                          style={{
                            display: "block",
                            fontFamily: theme.font.serif,
                            fontSize: 22,
                            lineHeight: 1.15,
                          }}
                        >
                          {product.name}
                        </span>
                        {PRODUCT_SUBTITLES[product.slug] && (
                          <span style={{ display: "block", marginTop: 3, fontSize: 12, color: theme.color.muted }}>
                            {PRODUCT_SUBTITLES[product.slug]}
                          </span>
                        )}
                      </span>
                      <svg
                        aria-hidden="true"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          flex: "0 0 auto",
                          marginRight: 4,
                          transform: typesOpen ? "rotate(90deg)" : "none",
                          transition: "transform 200ms ease",
                        }}
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>

                    {hasTypes && (
                      <div
                        id={panelId}
                        role="region"
                        aria-label={`${product.name} range of products`}
                        aria-hidden={!typesOpen}
                        style={{
                          display: "grid",
                          gridTemplateRows: typesOpen ? "1fr" : "0fr",
                          transition: "grid-template-rows 260ms ease",
                        }}
                      >
                        <div style={{ overflow: "hidden", minHeight: 0 }}>
                          <div style={{ padding: "6px 0 18px" }}>
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
                                gap: 8,
                              }}
                            >
                              {product.types!.map((t) => (
                                <TransitionLink
                                  key={t.slug}
                                  href={`/products/${t.slug}-sample`}
                                  title={t.name}
                                  onClick={() => setOpen(false)}
                                  className="type-pill"
                                  tabIndex={typesOpen ? 0 : -1}
                                  style={{
                                    padding: "10px 14px",
                                    border: `1px solid ${theme.color.border}`,
                                    fontSize: 13,
                                    lineHeight: 1.3,
                                    color: theme.color.ink,
                                    background: "#FFFFFF",
                                  }}
                                >
                                  {t.name}
                                </TransitionLink>
                              ))}
                            </div>
                            <TransitionLink
                              href={`/materials/${product.slug}`}
                              title={product.name}
                              onClick={() => setOpen(false)}
                              tabIndex={typesOpen ? 0 : -1}
                              style={{
                                display: "inline-block",
                                marginTop: 14,
                                fontSize: 10,
                                letterSpacing: "0.18em",
                                textTransform: "uppercase",
                                color: "#8C6A45",
                              }}
                            >
                              View all {product.name} →
                            </TransitionLink>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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

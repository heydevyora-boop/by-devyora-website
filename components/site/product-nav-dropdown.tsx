"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePageTransition } from "./page-transition";
import { TransitionLink } from "./transition-link";

type ProductType = { name: string; slug: string };

type ProductItem = {
  name: string;
  slug: string;
  image: string;
  // Sub-types shown in the expandable panel under each card, each one
  // linking to its own product page. Left unset (or empty) until a
  // material has real types — the panel then shows a "coming soon"
  // placeholder instead of an empty box.
  types?: ProductType[];
};

export function ProductNavDropdown({ products }: { products: ProductItem[] }) {
  const [open, setOpen] = useState(false);
  const [openTypesFor, setOpenTypesFor] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const { start } = usePageTransition();

  const normalizedQuery = query.trim().toLowerCase();
  const visibleProducts = useMemo(
    () => (normalizedQuery ? products.filter((p) => p.name.toLowerCase().includes(normalizedQuery)) : products),
    [products, normalizedQuery]
  );

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Don't carry a selection (or a typed search) over to the next time the
  // menu opens.
  useEffect(() => {
    if (!open) {
      setOpenTypesFor(null);
      setQuery("");
    }
  }, [open]);

  const selectedProduct = products.find((p) => p.slug === openTypesFor) ?? null;

  return (
    <div
      ref={rootRef}
      style={{
        position: "relative",
        height: "100%",
        display: "flex",
        alignItems: "center",
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        style={{
          appearance: "none",
          border: 0,
          outline: 0,
          background: "transparent",
          padding: 0,
          margin: 0,
          font: "inherit",
          color: "inherit",
          cursor: "pointer",
          letterSpacing: "inherit",
          textTransform: "inherit",
          fontWeight: "inherit",
        }}
      >
        Products
      </button>

      <div
        aria-hidden={!open}
        style={{
          position: "fixed",
          top: "var(--site-header-height, 81px)",
          left: 0,
          right: 0,
          zIndex: 100,
          // Reverted to plain white — the rustic-paper texture (reused from
          // the page-transition curtain) looked weird here once seen live,
          // both behind the card rail and behind the types panel below it.
          background: "#FFFFFF",
          borderTop: "1px solid #E4E1DC",
          borderBottom: "1px solid #121110",
          boxShadow: open ? "0 18px 40px rgba(18,17,16,0.08)" : "none",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transform: open ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: open ? "auto" : "none",
          transition:
            "opacity 180ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1), visibility 240ms",
        }}
      >
        {/* Static grid — no auto-scroll/drag animation. Every material is
            visible at once; the chevron in each card's corner reveals that
            material's sub-products in the shared panel below, same as the
            rail version did. */}
        <div style={{ width: "min(1440px, 100%)", margin: "0 auto", padding: "48px clamp(20px, 3vw, 48px) 0" }}>
          <div style={{ position: "relative", maxWidth: 360, marginBottom: 28 }}>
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

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: "28px clamp(16px, 1.8vw, 28px)",
            }}
          >
            {visibleProducts.map((product) => {
              const typesOpen = openTypesFor === product.slug;
              return (
                <div key={product.slug} style={{ position: "relative" }}>
                  <button
                    type="button"
                    className="dropdown-item-link"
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
                      color: "#121110",
                    }}
                  >
                    <div style={{ width: "100%", aspectRatio: "282 / 170", overflow: "hidden", background: "#F6F4F1" }}>
                      <img
                        src={product.image}
                        alt={`${product.name} architectural material`}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <span
                      className="dropdown-item-name"
                      style={{
                        display: "inline-block",
                        marginTop: 11,
                        fontFamily: "Arial, Helvetica, sans-serif",
                        fontSize: "clamp(14px, 1.1vw, 18px)",
                        lineHeight: 1.2,
                        letterSpacing: "-0.01em",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {product.name}
                      <span className="dropdown-item-underline" />
                    </span>
                  </button>

                  {/* Reveals that material's types in the shared panel below
                      the grid — a separate control from the card above so it
                      never triggers navigation. */}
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
                      width: "60%",
                      height: "60%",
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

        {/* TYPES PANEL — shared across all cards, populated once real type
            copy exists per material (ProductItem.types). Sits outside
            .product-rail so it's never clipped by the rail's overflow mask. */}
        <div
          style={{
            width: "min(1440px, 100%)",
            margin: "0 auto",
            padding: "0 clamp(20px, 3vw, 48px)",
            maxHeight: selectedProduct ? 280 : 0,
            overflow: "hidden",
            transition: "max-height 280ms ease",
          }}
        >
          {selectedProduct && (
            <div
              style={{
                borderTop: "1px solid #E4E1DC",
                padding: "22px 0 26px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#8C6A45",
                  marginBottom: 16,
                }}
              >
                {selectedProduct.name} — Range of Products
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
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
                        border: "1px solid #E4E1DC",
                        fontSize: 12,
                        color: "#121110",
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

        <div
          style={{
            width: "min(1440px, 100%)",
            margin: "0 auto",
            padding: "0 clamp(20px, 3vw, 48px) 34px",
          }}
        >
          <TransitionLink
            href="/materials"
            title="Products"
            onClick={() => setOpen(false)}
            style={{
              display: "inline-block",
              marginTop: 28,
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#6B6862",
            }}
          >
            View all products ↗
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type RailProduct = {
  name: string;
  slug: string;
  image: string;
};

/**
 * The auto-scrolling, drag/swipe-able row of material cards shown in the
 * Products dropdown (desktop) and the hamburger menu (mobile) — the same
 * component, so both share one implementation of the rail mechanics
 * instead of two copies that could drift apart. Also carries the search
 * box above it and the left/right arrow controls over it, so both appear
 * identically wherever this component is used (desktop, tablet, phone)
 * with no changes needed at either call site.
 *
 * Auto-scroll + manual drag-to-scroll, driven by JS (scrollLeft on a
 * genuinely scrollable track) rather than a CSS transform/keyframe, for two
 * reasons: it lets a pointer (mouse, touch or pen) drag the rail left and
 * right with the exact same code path — touch no longer falls back to the
 * browser's own native swipe-scroll (see onRailPointerDown below for why) —
 * and it lets "paused while hovered" be real mouse-presence state instead
 * of CSS :focus-within — which stayed true (and the animation stayed
 * paused) after clicking a card, even once the pointer had moved away,
 * since the clicked button kept focus.
 */
export function ProductRail({
  products,
  active,
  onSelect,
  renderCardExtra,
}: {
  products: RailProduct[];
  /** Whether this rail's auto-scroll should run — tie this to whatever
   * open/closed state controls the menu this rail lives in, so a closed,
   * invisible rail isn't animating in the background. */
  active: boolean;
  onSelect: (product: RailProduct) => void;
  /** Optional extra control rendered on top of each card (e.g. the
   * Products dropdown's types-reveal chevron) — passed its own `wasDrag`
   * check so a drag release doesn't also trigger whatever this renders. */
  renderCardExtra?: (
    product: RailProduct,
    isClone: boolean,
    wasDrag: () => boolean
  ) => React.ReactNode;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragDistanceRef = useRef(0);
  // The rail's true (sub-pixel) scroll position, read and written by both
  // the auto-scroll loop below and the search-driven jump further down —
  // a ref (not a plain closure variable) specifically so the search effect
  // can nudge it from outside the animation loop's own effect.
  const posRef = useRef(0);
  // -1 / 0 / 1 while a left/right arrow button is held down — the
  // auto-scroll loop below moves the rail at a brisk, constant speed in
  // that direction for as long as it stays non-zero, i.e. "drag as far as
  // you like" without needing an actual pointer drag.
  const manualDirectionRef = useRef<0 | 1 | -1>(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!active) return;
    const rail = railRef.current;
    if (!rail) return;
    // Reduced motion only suppresses the *ambient* auto-scroll below, not
    // this whole loop — holding an arrow button or dragging is something
    // the user asked for directly, not uninvited animation, so both still
    // need this frame loop running to take effect either way.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A full set-width (half the doubled track's scrollWidth) every
    // `products.length * 7` seconds.
    const halfWidth = rail.scrollWidth / 2;
    const durationMs = products.length * 7000;
    const pxPerMs = halfWidth / durationMs;
    // Holding an arrow button moves the rail at a fixed speed well above
    // the ambient auto-scroll pace — brisk enough to feel deliberate, not
    // so fast it's hard to stop on the card you want.
    const manualPxPerMs = 0.6;

    posRef.current = rail.scrollLeft;
    let rafId: number;
    let lastTime: number | null = null;

    function step(time: number) {
      if (lastTime === null) lastTime = time;
      const dt = time - lastTime;
      lastTime = time;

      if (rail) {
        if (manualDirectionRef.current !== 0) {
          // An arrow button is held — this takes priority over both drag
          // state and hover-pause, since pressing it means the pointer is
          // very likely already over the rail.
          posRef.current += manualDirectionRef.current * manualPxPerMs * dt;
          rail.scrollLeft = posRef.current;
        } else if (isDraggingRef.current) {
          // The drag handler below writes straight to rail.scrollLeft —
          // keep this loop's own tracked position following the real one
          // so auto-scroll resumes from the right place once released,
          // instead of fighting the drag or snapping back afterwards.
          posRef.current = rail.scrollLeft;
        } else if (!isHoveringRef.current && !prefersReducedMotion) {
          posRef.current += pxPerMs * dt;
          rail.scrollLeft = posRef.current;
        }
        // Runs every frame regardless of pause state, so a manual drag,
        // arrow hold, or search jump that crosses into the clone set wraps
        // just as seamlessly as auto-scroll. If a drag is in progress when
        // this fires, dragStartScrollRef has to shift by the same amount,
        // or the next pointermove would jump the track back using a
        // now-stale start position.
        const half = rail.scrollWidth / 2;
        if (posRef.current >= half) {
          posRef.current -= half;
          rail.scrollLeft = posRef.current;
          if (isDraggingRef.current) dragStartScrollRef.current -= half;
        } else if (posRef.current < 0) {
          posRef.current += half;
          rail.scrollLeft = posRef.current;
          if (isDraggingRef.current) dragStartScrollRef.current += half;
        }
      }
      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, products.length]);

  // Deliberately NOT using setPointerCapture here: capturing the pointer on
  // the rail retargets the browser's mouseup/click to the rail itself
  // instead of whatever card (or its extra control) is under the cursor,
  // so those stopped receiving clicks entirely. Tracking the drag with
  // plain window listeners (the standard "grab to scroll" pattern) avoids
  // that — the click still lands on the real button, and wasDrag() below
  // is what tells that click to ignore itself if it was really a drag.
  //
  // Touch and pen go through this exact same path as mouse now (no more
  // falling back to the browser's native swipe-scroll) — relying on native
  // touch scrolling let an in-progress swipe still fire a click on
  // whatever card was under the finger on release, since dragDistanceRef
  // was never updated for a touch gesture and wasDrag() therefore always
  // read false. Driving scrollLeft here ourselves for every pointer type
  // means dragDistanceRef is always accurate, so a real swipe reliably
  // suppresses the click the same way a mouse drag does. CSS `touch-action:
  // pan-y` on .product-rail (see globals.css) tells the browser to leave
  // horizontal gestures on this element to us, while still handling
  // vertical page-scroll natively for a touch that isn't a horizontal swipe.
  function onRailPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!railRef.current) return;

    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = railRef.current.scrollLeft;
    railRef.current.dataset.dragging = "true";

    function onMove(moveEvent: PointerEvent) {
      if (!railRef.current) return;
      // On a diagonal or fast swipe, some mobile browsers briefly contend
      // for the gesture against an ancestor's own native scrolling (e.g.
      // the mobile menu panel this rail sits in, which is `overflow-y:
      // auto` with `-webkit-overflow-scrolling: touch`) even with
      // `touch-action: pan-y` already restricting this element to vertical
      // panning — that contention is what made a real swipe feel like it
      // "didn't drag" and then still let the card underneath register a
      // tap on release. preventDefault() here removes that contention; the
      // listener is registered non-passive below since pointermove
      // defaults to passive on touch in most browsers, which would
      // otherwise make this a silent no-op.
      if (moveEvent.pointerType !== "mouse") moveEvent.preventDefault();
      const delta = moveEvent.clientX - dragStartXRef.current;
      dragDistanceRef.current = Math.abs(delta);
      railRef.current.scrollLeft = dragStartScrollRef.current - delta;
    }

    function onUp() {
      isDraggingRef.current = false;
      if (railRef.current) delete railRef.current.dataset.dragging;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    }

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  // A click that's really the end of a drag shouldn't also navigate or
  // trigger a card's extra control.
  function wasDrag() {
    return dragDistanceRef.current > 5;
  }

  function startManualScroll(direction: 1 | -1) {
    manualDirectionRef.current = direction;
    function stop() {
      manualDirectionRef.current = 0;
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    }
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  }

  // Finds the first product whose name contains the typed text (match by
  // text, not an exact match) and scrolls it into view, centred in the
  // rail — the same product card the auto-scroll/drag animation already
  // shows, just brought to the middle immediately instead of waiting for
  // the ambient scroll to reach it.
  const normalizedQuery = query.trim().toLowerCase();
  const matchedSlug = useMemo(() => {
    if (!normalizedQuery) return null;
    return products.find((p) => p.name.toLowerCase().includes(normalizedQuery))?.slug ?? null;
  }, [normalizedQuery, products]);

  useEffect(() => {
    if (!matchedSlug) return;
    const rail = railRef.current;
    const card = cardRefs.current[matchedSlug];
    if (!rail || !card) return;
    const target = Math.max(0, card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2);
    posRef.current = target;
    rail.scrollLeft = target;
  }, [matchedSlug]);

  return (
    <div>
      <div
        style={{
          position: "relative",
          maxWidth: 360,
          margin: "0 clamp(20px, 5vw, 40px) 20px",
        }}
      >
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

      <div style={{ position: "relative" }}>
        <div
          ref={railRef}
          className="product-rail"
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
          onPointerDown={onRailPointerDown}
        >
          <div className="product-rail-track">
            {[false, true].map((isClone) => (
              <div
                key={isClone ? "clone" : "original"}
                className={isClone ? "product-rail-set product-rail-clone" : "product-rail-set"}
                aria-hidden={isClone || undefined}
              >
                {products.map((product) => (
                  <div
                    key={product.slug}
                    ref={isClone ? undefined : (el) => { cardRefs.current[product.slug] = el; }}
                    className="product-rail-card"
                    style={{ position: "relative" }}
                  >
                    <button
                      type="button"
                      className="dropdown-item-link"
                      tabIndex={isClone ? -1 : undefined}
                      onClick={() => {
                        if (wasDrag()) return;
                        onSelect(product);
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
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "282 / 170",
                          overflow: "hidden",
                          background: "#F6F4F1",
                        }}
                      >
                        <img
                          src={product.image}
                          alt={isClone ? "" : `${product.name} architectural material`}
                          loading="eager"
                          decoding="async"
                          draggable={false}
                          style={{
                            display: "block",
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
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

                    {renderCardExtra?.(product, isClone, wasDrag)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <RailArrowButton direction="left" onPress={() => startManualScroll(-1)} />
        <RailArrowButton direction="right" onPress={() => startManualScroll(1)} />
      </div>
    </div>
  );
}

function RailArrowButton({ direction, onPress }: { direction: "left" | "right"; onPress: () => void }) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Scroll products left" : "Scroll products right"}
      onPointerDown={(event) => {
        event.stopPropagation();
        onPress();
      }}
      style={{
        position: "absolute",
        top: "50%",
        [direction === "left" ? "left" : "right"]: 4,
        transform: "translateY(-50%)",
        width: 36,
        height: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        border: 0,
        background: "rgba(18,17,16,0.55)",
        color: "#FFFFFF",
        cursor: "pointer",
        touchAction: "manipulation",
        zIndex: 2,
      }}
    >
      <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
        <path
          d={direction === "left" ? "M8 1L2 7l6 6" : "M1 1l6 6-6 6"}
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

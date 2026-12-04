import type { Metadata } from "next";
import { theme, pagePadX } from "@/lib/theme";
import { Eyebrow } from "@/components/site/ui";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { JOURNAL_CATEGORIES, JOURNAL_PRODUCTS } from "@/lib/journal-products";
import { JOURNAL_HIGHLIGHTS } from "@/lib/journal-highlights";
import { JournalGrid } from "@/components/site/journal-grid";
import { JournalHero } from "@/components/site/journal-hero";

export const metadata: Metadata = buildMetadata({
  title: "Journal — Design, Materials & Architecture",
  description:
    "Ideas, guides and a complete product knowledge hub from the By Devyora studio — GRC, FRP, UHPC, WPC, GRG POP, Terracotta, Marble, Handmade Ceramics, Wall Art, Terrazzo, Designer Tiles, Basins, Planters and Brass.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <main style={{ background: "#FBF6EF" }}>
      <div style={{ padding: `clamp(40px, 7vw, 90px) ${pagePadX} 0` }}>
        <Breadcrumbs items={[{ name: "Journal", path: "/journal" }]} />
        <Eyebrow>The Journal</Eyebrow>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px 40px",
            marginBottom: "clamp(36px, 5vw, 56px)",
          }}
        >
          <h1
            style={{
              fontFamily: theme.font.serif,
              fontWeight: 400,
              fontSize: "clamp(38px, 5.2vw, 64px)",
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
              margin: 0,
              maxWidth: "15ch",
            }}
          >
            Design, Materials &amp; Architecture
          </h1>
          <div style={{ display: "flex", gap: 20, maxWidth: 300 }}>
            <span aria-hidden="true" style={{ width: 1, background: theme.color.border, alignSelf: "stretch" }} />
            <p style={{ margin: 0, fontStyle: "italic", fontSize: 15, color: theme.color.muted, lineHeight: 1.55 }}>
              Ideas, guides and inspiration from the world of architectural décor.
            </p>
          </div>
        </div>

        <JournalHero highlights={JOURNAL_HIGHLIGHTS} />
      </div>

      <div style={{ padding: `clamp(56px, 7vw, 96px) ${pagePadX} clamp(64px, 10vw, 160px)` }}>
        <div style={{ borderTop: `1px solid ${theme.color.border}`, paddingTop: "clamp(40px, 5vw, 64px)" }}>
          <h2 style={{ fontFamily: theme.font.serif, fontWeight: 400, fontSize: "clamp(26px, 3vw, 36px)", margin: "0 0 10px" }}>
            Browse All Products
          </h2>
          <p style={{ margin: "0 0 clamp(28px, 4vw, 44px)", maxWidth: "62ch", fontSize: 15, color: theme.color.muted, lineHeight: 1.6 }}>
            A complete guide to every material and product By Devyora manufactures. Filter by category to explore a
            product&rsquo;s design, strength and application.
          </p>
          <JournalGrid categories={JOURNAL_CATEGORIES} products={JOURNAL_PRODUCTS} />
        </div>
      </div>
    </main>
  );
}

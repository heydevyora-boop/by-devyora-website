import type { Metadata } from "next";
import { theme, pagePadX } from "@/lib/theme";
import { Eyebrow } from "@/components/site/ui";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { JOURNAL_CATEGORIES, JOURNAL_PRODUCTS } from "@/lib/journal-products";
import { JournalGrid } from "@/components/site/journal-grid";

export const metadata: Metadata = buildMetadata({
  title: "Journal — The Material Library",
  description:
    "A complete product knowledge hub from the By Devyora studio — GRC, FRP, UHPC, WPC, GRG POP, Terracotta, Marble, Handmade Ceramics, Wall Art, Terrazzo, Designer Tiles, Basins, Planters and Brass.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <main style={{ background: "#FBF6EF" }}>
      <div style={{ padding: `clamp(48px, 9vw, 130px) ${pagePadX} clamp(64px, 10vw, 160px)` }}>
        <Breadcrumbs items={[{ name: "Journal", path: "/journal" }]} />
        <Eyebrow>The Journal</Eyebrow>
        <h1
          style={{
            fontFamily: theme.font.serif,
            fontWeight: 400,
            fontSize: "clamp(38px, 5.2vw, 64px)",
            lineHeight: 1.05,
            letterSpacing: "-0.015em",
            margin: "0 0 clamp(28px, 4vw, 44px)",
          }}
        >
          The Material Library
        </h1>

        <div style={{ borderTop: `1px solid ${theme.color.border}`, paddingTop: "clamp(28px, 4vw, 40px)" }}>
          <p style={{ margin: "0 0 clamp(28px, 4vw, 44px)", maxWidth: "62ch", fontSize: 15, color: theme.color.muted, lineHeight: 1.6 }}>
            Every material By Devyora manufactures, organised by category. Pick a material to see its full range —
            design, strength and application for each product within it.
          </p>
          <JournalGrid categories={JOURNAL_CATEGORIES} products={JOURNAL_PRODUCTS} />
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { theme, pagePadX } from "@/lib/theme";
import { Eyebrow } from "@/components/site/ui";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { JOURNAL_CATEGORIES, JOURNAL_PRODUCTS } from "@/lib/journal-products";
import { JournalGrid } from "@/components/site/journal-grid";

export const metadata: Metadata = buildMetadata({
  title: "Journal — Product Knowledge Hub",
  description:
    "Browse every By Devyora product by category — GRC, FRP, UHPC, WPC, GRG POP, Terracotta, Marble, Handmade Ceramics, Wall Art, Terrazzo, Designer Tiles, Basins, Planters and Brass.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <main style={{ padding: `clamp(48px, 9vw, 130px) ${pagePadX} clamp(64px, 10vw, 160px)` }}>
      <Breadcrumbs items={[{ name: "Journal", path: "/journal" }]} />
      <Eyebrow>Product knowledge hub</Eyebrow>
      <h1 style={{ fontFamily: theme.font.serif, fontWeight: 400, fontSize: "clamp(48px, 8vw, 110px)", lineHeight: 0.9, letterSpacing: "-0.02em", margin: "0 0 clamp(18px, 3vw, 28px)" }}>
        Journal
      </h1>
      <p style={{ maxWidth: "62ch", fontSize: 15, color: theme.color.muted, lineHeight: 1.6, margin: "0 0 clamp(28px, 4vw, 48px)" }}>
        A complete guide to every material and product By Devyora manufactures — from GRC and FRP to marble, terrazzo and
        handcrafted ceramics. Filter by category to explore a product's design, strength and application.
      </p>

      <JournalGrid categories={JOURNAL_CATEGORIES} products={JOURNAL_PRODUCTS} />
    </main>
  );
}

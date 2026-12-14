import Image from "next/image";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { pagePadX, theme } from "@/lib/theme";
import { TransitionLink } from "./transition-link";
import { ProductNavDropdown } from "./product-nav-dropdown";
import { MobileNav } from "./mobile-nav";
import { PRODUCT_TYPES } from "@/lib/product-types";
import { MATERIAL_NAV_ITEMS } from "@/lib/material-nav";
import { NavigationRepository } from "@/lib/repositories/navigation.repository";

export async function SiteHeader() {
  const [materials, navItems] = await Promise.all([
    MaterialRepository.findAll({ publishedOnly: true }),
    NavigationRepository.findByMenu("HEADER"),
  ]);
  const NAV = navItems.map((item) => ({ href: item.href, label: item.label, newTab: item.newTab }));

  const byName = new Map(
    materials.map((material) => [material.name.trim().toLowerCase(), material])
  );

  const productMenu = MATERIAL_NAV_ITEMS.map((item) => ({
    name: item.name,
    slug: byName.get(item.name.toLowerCase())?.slug ?? item.slug,
    image: item.image,
    types: PRODUCT_TYPES[item.slug],
  }));

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        padding: `20px ${pagePadX}`,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "saturate(140%) blur(6px)",
        borderBottom: `1px solid ${theme.color.border}`,
        height: "81px",
        boxSizing: "border-box",
        ["--site-header-height" as string]: "81px",
      }}
    >
      <TransitionLink
        href="/"
        title="By Devyora"
        style={{ display: "flex", alignItems: "center", gap: 10 }}
      >
        <Image
          src="/images/logo.png"
          alt="By Devyora"
          width={786}
          height={229}
          priority
          style={{ height: 40, width: "auto" }}
        />
        
      </TransitionLink>

      <nav
        className="desktop-nav"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "clamp(16px, 2.4vw, 36px)",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: theme.color.muted,
        }}
      >
        <ProductNavDropdown products={productMenu} />

        {NAV.map((item) =>
          item.newTab || item.href.startsWith("http") ? (
            <a key={item.href} href={item.href} target={item.newTab ? "_blank" : undefined} rel="noopener noreferrer">
              {item.label}
            </a>
          ) : (
            <TransitionLink key={item.href} href={item.href} title={item.label}>
              {item.label}
            </TransitionLink>
          )
        )}
      </nav>

      <MobileNav nav={NAV} products={productMenu} />
    </header>
  );
}

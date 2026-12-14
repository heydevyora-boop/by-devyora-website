import Image from "next/image";
import Link from "next/link";
import { pagePadX, theme } from "@/lib/theme";
import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";
import { NavigationRepository } from "@/lib/repositories/navigation.repository";

export async function SiteFooter() {
  const [settings, footerLinks] = await Promise.all([
    GlobalSettingsRepository.get(),
    NavigationRepository.findByMenu("FOOTER"),
  ]);
  return (
    <footer
      style={{
        borderTop: `1px solid ${theme.color.border}`,
        padding: `clamp(36px, 5vw, 64px) ${pagePadX}`,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
        gap: 28,
        fontSize: 12,
        color: theme.color.muted,
      }}
    >
      <Image
        src="/images/logo.png"
        alt="By Devyora"
        width={786}
        height={229}
        style={{ height: 34, width: "auto" }}
      />
      <span>
        Architectural products
        <br />
        made to drawing.
      </span>
      <span>
        {settings.email}
        <br />
        {settings.primaryPhone}
      </span>
      {footerLinks.length > 0 && (
        <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {footerLinks.map((item) =>
            item.newTab || item.href.startsWith("http") ? (
              <a key={item.id} href={item.href} target={item.newTab ? "_blank" : undefined} rel="noopener noreferrer" style={{ color: theme.color.muted }}>
                {item.label}
              </a>
            ) : (
              <Link key={item.id} href={item.href} style={{ color: theme.color.muted }}>
                {item.label}
              </Link>
            )
          )}
        </span>
      )}
      <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase" }}>© 2026</span>
    </footer>
  );
}

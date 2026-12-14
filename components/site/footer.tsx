import Image from "next/image";
import { pagePadX, theme } from "@/lib/theme";
import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";

export async function SiteFooter() {
  const settings = await GlobalSettingsRepository.get();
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
      <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase" }}>© 2026</span>
    </footer>
  );
}

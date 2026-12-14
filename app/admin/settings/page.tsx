import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";
import { BrandingForm } from "@/components/admin/branding-form";

export default async function AdminGlobalSettingsPage() {
  const session = await auth();
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.GLOBAL_SETTINGS_MANAGE)) {
    redirect("/admin/unauthorized");
  }

  const settings = await GlobalSettingsRepository.get();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 8 }}>
        Global website settings
      </h1>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 640 }}>
        Brand name, logo, favicon and default social-sharing (Open Graph) copy. These values are stored here and can
        be read by any future server code, but nothing on the public site reads them yet — the live &lt;title&gt;,
        favicon and OG tags are still driven by lib/seo.ts and app/layout.tsx. Wiring those up is intentionally left
        for a separate, explicitly approved change rather than done silently as part of this module.
      </p>
      <BrandingForm
        defaultValues={{
          siteName: settings.siteName ?? "",
          logoAssetUrl: settings.logoAssetUrl ?? "",
          faviconAssetUrl: settings.faviconAssetUrl ?? "",
          defaultOgTitle: settings.defaultOgTitle ?? "",
          defaultOgDescription: settings.defaultOgDescription ?? "",
          defaultOgImageUrl: settings.defaultOgImageUrl ?? "",
        }}
      />
    </div>
  );
}

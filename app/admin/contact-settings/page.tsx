import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";
import { GlobalSettingsForm } from "@/components/admin/global-settings-form";

export default async function AdminContactSettingsPage() {
  const settings = await GlobalSettingsRepository.get();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>
        Global contact settings
      </h1>
      <GlobalSettingsForm
        defaultValues={{
          primaryPhone: settings.primaryPhone,
          whatsappNumber: settings.whatsappNumber ?? "",
          secondaryPhone: settings.secondaryPhone ?? "",
          email: settings.email,
          address: settings.address,
          facebookUrl: settings.facebookUrl ?? "",
          instagramUrl: settings.instagramUrl ?? "",
          linkedinUrl: settings.linkedinUrl ?? "",
          youtubeUrl: settings.youtubeUrl ?? "",
        }}
      />
    </div>
  );
}

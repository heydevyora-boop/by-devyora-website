import { MaterialRepository } from "@/lib/repositories/material.repository";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES } from "@/lib/data/service-cities";
import { LocationContentForm } from "@/components/admin/location-content-form";

export default async function NewLocationContentPage() {
  const materials = await MaterialRepository.findAll({ publishedOnly: true });
  const materialOptions = materials.map((m) => ({ slug: m.slug, name: m.name }));
  const applicationOptionsByMaterial = Object.fromEntries(
    materials.map((m) => [m.slug, m.applications.map((a) => a.slug)])
  );
  const locationOptions = [...SERVICE_CITIES, ...SERVICE_STATE_LIST, ...SERVICE_COUNTRIES].map((l) => l.slug);

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New location override</h1>
      <LocationContentForm
        materialOptions={materialOptions}
        applicationOptionsByMaterial={applicationOptionsByMaterial}
        locationOptions={locationOptions}
      />
    </div>
  );
}

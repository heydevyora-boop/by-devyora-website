import { notFound } from "next/navigation";
import { LocationContentRepository } from "@/lib/repositories/location-content.repository";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { SERVICE_CITIES, SERVICE_STATE_LIST, SERVICE_COUNTRIES } from "@/lib/data/service-cities";
import { LocationContentForm } from "@/components/admin/location-content-form";

export default async function EditLocationContentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [override, materials] = await Promise.all([
    LocationContentRepository.findById(id),
    MaterialRepository.findAll({ publishedOnly: true }),
  ]);
  if (!override) notFound();

  const materialOptions = materials.map((m) => ({ slug: m.slug, name: m.name }));
  const applicationOptionsByMaterial = Object.fromEntries(
    materials.map((m) => [m.slug, m.applications.map((a) => a.slug)])
  );
  const locationOptions = [...SERVICE_CITIES, ...SERVICE_STATE_LIST, ...SERVICE_COUNTRIES].map((l) => l.slug);

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit location override</h1>
      <LocationContentForm
        defaultValues={{
          id: override.id,
          materialSlug: override.materialSlug,
          applicationSlug: override.applicationSlug ?? "",
          locationSlug: override.locationSlug ?? "",
          title: override.title ?? "",
          description: override.description ?? "",
          seoTitle: override.seoTitle ?? "",
          seoDescription: override.seoDescription ?? "",
        }}
        materialOptions={materialOptions}
        applicationOptionsByMaterial={applicationOptionsByMaterial}
        locationOptions={locationOptions}
      />
    </div>
  );
}

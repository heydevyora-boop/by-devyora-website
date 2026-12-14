import { notFound } from "next/navigation";
import { RedirectRepository } from "@/lib/repositories/redirect.repository";
import { RedirectForm } from "@/components/admin/redirect-form";

export default async function EditRedirectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const redirect = await RedirectRepository.findById(id);
  if (!redirect) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit redirect</h1>
      <RedirectForm
        defaultValues={{
          id: redirect.id,
          source: redirect.source,
          destination: redirect.destination,
          type: redirect.type,
          enabled: redirect.enabled,
          notes: redirect.notes ?? undefined,
        }}
      />
    </div>
  );
}

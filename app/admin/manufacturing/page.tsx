import { ManufacturingContentForm } from "@/components/admin/manufacturing-content-form";
import { ManufacturingRepository } from "@/lib/repositories/branch.repository";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminManufacturingPage() {
  const [steps, stats, certifications] = await Promise.all([
    ManufacturingRepository.findSteps(),
    ManufacturingRepository.findStats(),
    ManufacturingRepository.findCertifications(),
  ]);

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 8 }}>Manufacturing Management</h1>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 28, maxWidth: "60ch" }}>
        This content powers the public <code>/manufacturing</code> page — the process steps, quality/infrastructure
        stats and certifications shown there. Changes here go live immediately on save.
      </p>
      <ManufacturingContentForm
        defaultValues={{
          steps: steps.map((s) => ({ num: s.num, title: s.title, description: s.description, order: s.order })),
          stats: stats.map((s) => ({ type: s.type, label: s.label, value: s.value, order: s.order })),
          certifications: certifications.map((c) => ({ name: c.name, body: c.body, order: c.order })),
        }}
      />
    </div>
  );
}

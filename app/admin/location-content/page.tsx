import Link from "next/link";
import { LocationContentRepository } from "@/lib/repositories/location-content.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteLocationContentAction } from "@/app/actions/location-content.actions";

type Row = Awaited<ReturnType<typeof LocationContentRepository.findAll>>[number];

export default async function AdminLocationContentPage() {
  const overrides = await LocationContentRepository.findAll();

  const columns: Column<Row>[] = [
    { header: "Material", cell: (o) => o.materialSlug },
    { header: "Application", cell: (o) => o.applicationSlug ?? <span style={{ color: "#6B6862" }}>all</span> },
    { header: "Location", cell: (o) => o.locationSlug ?? <span style={{ color: "#6B6862" }}>shared default</span> },
    { header: "Title override", cell: (o) => o.title ?? "—" },
    {
      header: "",
      align: "right",
      cell: (o) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/location-content/${o.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={o.id} action={deleteLocationContentAction} confirmMessage="Delete this override?" />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Location page content</h1>
        <Link href="/admin/location-content/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New override</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 700 }}>
        Shared or location-specific copy for the material × application × city/state/country landing pages, keyed by
        template rather than one row per location — so covering every city for a material takes one "shared
        default" row, not thousands. <code>SERVICE_CITIES</code> and the existing page-generation files are
        untouched by this module. <strong>Saving an override here does not change the live public page yet</strong> —
        reading these values into the actual location-page templates would mean editing those protected
        generation files, which is deliberately left for a separate, explicitly approved change.
      </p>
      <DataTable columns={columns} rows={overrides} rowKey={(o) => o.id} emptyState="No overrides yet." />
    </div>
  );
}

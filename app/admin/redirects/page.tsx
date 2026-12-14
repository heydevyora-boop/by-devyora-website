import Link from "next/link";
import { RedirectRepository } from "@/lib/repositories/redirect.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteRedirectAction } from "@/app/actions/redirect.actions";

type RedirectRow = Awaited<ReturnType<typeof RedirectRepository.findAll>>[number];

export default async function AdminRedirectsPage() {
  const redirects = await RedirectRepository.findAll();

  const columns: Column<RedirectRow>[] = [
    { header: "Source", cell: (r) => <Link href={`/admin/redirects/${r.id}`} style={{ color: "#121110" }}>{r.source}</Link> },
    { header: "Destination", cell: (r) => <span style={{ color: "#6B6862" }}>{r.destination}</span> },
    { header: "Type", cell: (r) => (r.type === "PERMANENT" ? "301" : "302") },
    { header: "Status", cell: (r) => (r.enabled ? <span style={{ color: "#3F7A4E" }}>Enabled</span> : <span style={{ color: "#B3261E" }}>Disabled</span>) },
    {
      header: "",
      align: "right",
      cell: (r) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/redirects/${r.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={r.id} action={deleteRedirectAction} confirmMessage={`Delete the redirect from "${r.source}"?`} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Redirect management</h1>
        <Link href="/admin/redirects/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New redirect</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 640 }}>
        Records are validated for duplicate sources and redirect loops here, but <strong>nothing reads this table on
        the live site yet</strong> — enforcing a redirect on a real visit would mean widening middleware.ts to match
        every public route, which is outside this phase&apos;s public-website-protection boundary. Treat this as a
        staged list ready for that wiring once it&apos;s explicitly approved.
      </p>
      <DataTable columns={columns} rows={redirects} rowKey={(r) => r.id} emptyState="No redirects yet." />
    </div>
  );
}

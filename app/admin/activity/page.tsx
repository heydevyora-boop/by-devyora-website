import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { ActivityLogRepository } from "@/lib/repositories/activity-log.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { Pagination } from "@/components/admin/pagination";
import type { ListSearchParams } from "@/lib/list-params";

export default async function AdminActivityPage({ searchParams }: { searchParams: Promise<ListSearchParams> }) {
  // The audit trail can reveal who changed what across every other module,
  // so — unlike most read-only admin pages in this app, which rely only on
  // the Server Action layer's permission checks — this one is also gated at
  // the page itself rather than just hidden from EDITOR's nav.
  const session = await auth();
  if (!hasPermission(session?.user.role, PERMISSIONS.ACTIVITY_LOG_VIEW)) redirect("/admin/unauthorized");

  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const perPage = 30;

  const { items, total, totalPages } = await ActivityLogRepository.findPaginated({ page, perPage });

  type Row = (typeof items)[number];
  const columns: Column<Row>[] = [
    {
      header: "Time",
      cell: (log) => log.createdAt.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
    },
    { header: "Actor", cell: (log) => log.actorName },
    { header: "Action", cell: (log) => log.action },
    { header: "Entity", cell: (log) => `${log.entityType}${log.entityId ? ` (${log.entityId.slice(0, 8)}…)` : ""}` },
    { header: "Summary", cell: (log) => log.summary },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Activity log</h1>
        <p style={{ fontSize: 13, color: "#6B6862", marginTop: 6 }}>
          A read-only audit trail of admin-panel changes — who changed what, and when.
        </p>
      </div>

      <DataTable columns={columns} rows={items} rowKey={(log) => log.id} emptyState="No activity recorded yet." />

      <Pagination page={page} totalPages={totalPages} total={total} perPage={perPage} searchParams={sp} basePath="/admin/activity" />
    </div>
  );
}

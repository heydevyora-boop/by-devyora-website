import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { RevisionRepository } from "@/lib/repositories/revision.repository";
import { labelForEntity, type RevisionEntityType } from "@/lib/revisions";
import { DataTable, type Column } from "@/components/admin/data-table";

type RevisionRow = Awaited<ReturnType<typeof RevisionRepository.findRecent>>[number];

const EDIT_HREF: Record<RevisionEntityType, (id: string) => string> = {
  Material: (id) => `/admin/materials/${id}`,
  Product: (id) => `/admin/products/${id}`,
  Project: (id) => `/admin/projects/${id}`,
  BlogPost: (id) => `/admin/blog/${id}`,
};

export default async function AdminRevisionsPage() {
  const session = await auth();
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.REVISION_VIEW)) {
    redirect("/admin/unauthorized");
  }

  const revisions = await RevisionRepository.findRecent(100);

  const columns: Column<RevisionRow>[] = [
    { header: "When", cell: (r) => <span style={{ color: "#6B6862" }}>{r.createdAt.toLocaleString()}</span> },
    { header: "Type", cell: (r) => <span style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>{r.entityType}</span> },
    {
      header: "Record",
      cell: (r) => (
        <Link href={EDIT_HREF[r.entityType as RevisionEntityType]?.(r.entityId) ?? "#"} style={{ color: "#121110" }}>
          {labelForEntity(r.entityType as RevisionEntityType, r.data as Record<string, unknown>)}
        </Link>
      ),
    },
    { header: "Action", cell: (r) => (r.action === "rollback" ? <span style={{ color: "#8C6A45" }}>Rollback</span> : "Update") },
    { header: "By", cell: (r) => r.actorName },
    {
      header: "",
      align: "right",
      cell: (r) => <Link href={`/admin/revisions/${r.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>View / restore</Link>,
    },
  ];

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 8 }}>Revision history</h1>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 640 }}>
        A snapshot is saved automatically every time a Material, Product, Project or Journal post is updated,
        capturing what it looked like right before the save. Currently covers those four record types —
        other admin modules don&apos;t snapshot yet.
      </p>
      <DataTable columns={columns} rows={revisions} rowKey={(r) => r.id} emptyState="No revisions recorded yet — they appear as soon as a covered record is edited." />
    </div>
  );
}

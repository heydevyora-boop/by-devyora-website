import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { RevisionRepository } from "@/lib/repositories/revision.repository";
import { labelForEntity, type RevisionEntityType } from "@/lib/revisions";
import { restoreRevisionAction } from "@/app/actions/revision.actions";
import { DeleteButton } from "@/components/admin/delete-button";

export default async function RevisionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.REVISION_VIEW)) {
    redirect("/admin/unauthorized");
  }

  const { id } = await params;
  const revision = await RevisionRepository.findById(id);
  if (!revision) notFound();

  const entityType = revision.entityType as RevisionEntityType;
  const data = revision.data as Record<string, unknown>;
  const history = await RevisionRepository.findForEntity(entityType, revision.entityId);
  const canRollback = hasPermission(session.user.role, PERMISSIONS.REVISION_ROLLBACK);

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 8 }}>
        {entityType}: {labelForEntity(entityType, data)}
      </h1>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24 }}>
        Saved {revision.createdAt.toLocaleString()} by {revision.actorName} — this is the state the record was in
        right {revision.action === "rollback" ? "before a rollback" : "before that save"}.
      </p>

      {canRollback && (
        <div style={{ marginBottom: 24 }}>
          <DeleteButton
            id={revision.id}
            action={restoreRevisionAction}
            confirmMessage="Restore the record to this version? The current version will itself be saved as a new revision first, so this can be undone."
            label="Restore this version"
          />
        </div>
      )}

      <pre
        style={{
          background: "#F6F4F1",
          border: "1px solid #E4E1DC",
          padding: 20,
          fontSize: 12,
          overflowX: "auto",
          maxWidth: 800,
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>

      <h2 style={{ fontSize: 16, marginTop: 32, marginBottom: 12 }}>Full history for this record</h2>
      <ul style={{ listStyle: "none", padding: 0, fontSize: 13 }}>
        {history.map((h) => (
          <li key={h.id} style={{ padding: "8px 0", borderBottom: "1px solid #E4E1DC" }}>
            <a href={`/admin/revisions/${h.id}`} style={{ color: h.id === revision.id ? "#8C6A45" : "#121110" }}>
              {h.createdAt.toLocaleString()} — {h.action === "rollback" ? "Rollback" : "Update"} by {h.actorName}
              {h.id === revision.id ? " (viewing)" : ""}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

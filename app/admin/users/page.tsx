import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { UserRepository } from "@/lib/repositories/user.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteUserAction } from "@/app/actions/user.actions";

type UserRow = Awaited<ReturnType<typeof UserRepository.findAll>>[number];

export default async function AdminUsersPage() {
  const session = await auth();
  // Unlike most /admin/* pages (which are readable by any authenticated
  // role and rely on the Server Action for the real permission check),
  // this page reveals every admin account's email and role, so it gets an
  // explicit page-level guard too — the same deliberate exception already
  // made for /admin/activity.
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.USER_MANAGE)) {
    redirect("/admin/unauthorized");
  }
  const users = await UserRepository.findAll();

  const columns: Column<UserRow>[] = [
    {
      header: "Name",
      cell: (u) => (
        <Link href={`/admin/users/${u.id}`} style={{ color: "#121110" }}>
          {u.name}
          {u.id === session?.user.id && <span style={{ color: "#8C6A45" }}> (you)</span>}
        </Link>
      ),
    },
    { header: "Email", cell: (u) => <span style={{ color: "#6B6862" }}>{u.email}</span> },
    { header: "Role", cell: (u) => <span style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>{u.role.replaceAll("_", " ")}</span> },
    { header: "Status", cell: (u) => (u.disabled ? <span style={{ color: "#B3261E" }}>Disabled</span> : <span style={{ color: "#3F7A4E" }}>Active</span>) },
    {
      header: "",
      align: "right",
      cell: (u) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/users/${u.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          {u.id !== session?.user.id && (
            <DeleteButton id={u.id} action={deleteUserAction} confirmMessage={`Delete the account "${u.email}"?`} />
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Users</h1>
        <Link href="/admin/users/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New account</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 640 }}>
        Admin Panel accounts and roles. Every sensitive action is also checked server-side by its own permission
        (see lib/permissions.ts) — this list only controls who can sign in and what role they hold.
      </p>
      <DataTable columns={columns} rows={users} rowKey={(u) => u.id} emptyState="No accounts yet." />
    </div>
  );
}

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { UserForm } from "@/components/admin/user-form";

export default async function NewUserPage() {
  const session = await auth();
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.USER_MANAGE)) {
    redirect("/admin/unauthorized");
  }

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New account</h1>
      <UserForm />
    </div>
  );
}

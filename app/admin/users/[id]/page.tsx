import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { hasPermission, PERMISSIONS } from "@/lib/permissions";
import { UserRepository } from "@/lib/repositories/user.repository";
import { UserForm } from "@/components/admin/user-form";

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user || !hasPermission(session.user.role, PERMISSIONS.USER_MANAGE)) {
    redirect("/admin/unauthorized");
  }

  const { id } = await params;
  const user = await UserRepository.findById(id);
  if (!user) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit account</h1>
      <UserForm
        defaultValues={{ id: user.id, name: user.name, email: user.email, role: user.role, disabled: user.disabled }}
        isSelf={user.id === session.user.id}
      />
    </div>
  );
}

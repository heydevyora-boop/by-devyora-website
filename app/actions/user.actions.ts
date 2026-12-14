"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createUserSchema, updateUserSchema } from "@/lib/validations/user";
import { UserRepository } from "@/lib/repositories/user.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createUserAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.USER_MANAGE);
  const parsed = createUserSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const user = await UserRepository.create(parsed.data);
    revalidatePath("/admin/users");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "user.create", entityType: "User", entityId: user.id, summary: `Created admin account "${user.email}" (${user.role})` });
    return { ok: true, data: { id: user.id } };
  } catch (err) {
    console.error("createUserAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create the account.") };
  }
}

export async function updateUserAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.USER_MANAGE);
  const parsed = updateUserSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  // Prevent locking yourself out — never let an admin disable or demote
  // away from USER_MANAGE on their own account via this form.
  if (parsed.data.id === session.user.id && (parsed.data.disabled || parsed.data.role !== session.user.role)) {
    return { ok: false, error: "You can't change your own role or disable your own account." };
  }
  try {
    const user = await UserRepository.update(parsed.data);
    revalidatePath("/admin/users");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "user.update", entityType: "User", entityId: user.id, summary: `Updated admin account "${user.email}" (role: ${user.role}${user.disabled ? ", disabled" : ""})` });
    return { ok: true, data: { id: user.id } };
  } catch (err) {
    console.error("updateUserAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update the account.") };
  }
}

export async function deleteUserAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.USER_MANAGE);
  if (id === session.user.id) {
    return { ok: false, error: "You can't delete your own account." };
  }
  try {
    const user = await UserRepository.delete(id);
    revalidatePath("/admin/users");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "user.delete", entityType: "User", entityId: id, summary: `Deleted admin account "${user.email}"` });
    return { ok: true, data: null };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return { ok: false, error: "This account is referenced by other records (e.g. assigned enquiries) and can't be deleted — disable it instead." };
    }
    console.error("deleteUserAction failed:", err);
    return { ok: false, error: "Could not delete the account." };
  }
}

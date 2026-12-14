"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createRedirectSchema, updateRedirectSchema } from "@/lib/validations/redirect";
import { RedirectRepository, RedirectLoopError } from "@/lib/repositories/redirect.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createRedirectAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.REDIRECT_MANAGE);
  const parsed = createRedirectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const redirect = await RedirectRepository.create(parsed.data);
    revalidatePath("/admin/redirects");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "redirect.create", entityType: "Redirect", entityId: redirect.id, summary: `Created redirect "${redirect.source}" → "${redirect.destination}"` });
    return { ok: true, data: { id: redirect.id } };
  } catch (err) {
    if (err instanceof RedirectLoopError) return { ok: false, error: err.message };
    console.error("createRedirectAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create redirect.") };
  }
}

export async function updateRedirectAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.REDIRECT_MANAGE);
  const parsed = updateRedirectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const redirect = await RedirectRepository.update(parsed.data);
    revalidatePath("/admin/redirects");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "redirect.update", entityType: "Redirect", entityId: redirect.id, summary: `Updated redirect "${redirect.source}" → "${redirect.destination}"` });
    return { ok: true, data: { id: redirect.id } };
  } catch (err) {
    if (err instanceof RedirectLoopError) return { ok: false, error: err.message };
    console.error("updateRedirectAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update redirect.") };
  }
}

export async function deleteRedirectAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.REDIRECT_MANAGE);
  try {
    const redirect = await RedirectRepository.delete(id);
    revalidatePath("/admin/redirects");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "redirect.delete", entityType: "Redirect", entityId: id, summary: `Deleted redirect "${redirect.source}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteRedirectAction failed:", err);
    return { ok: false, error: "Could not delete redirect." };
  }
}

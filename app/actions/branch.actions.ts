"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createBranchSchema, updateBranchSchema } from "@/lib/validations/branch";
import { BranchRepository } from "@/lib/repositories/branch.repository";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createBranchAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BRANCH_MANAGE);
  const parsed = createBranchSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const branch = await BranchRepository.create(parsed.data);
    revalidatePath("/admin/branches");
    revalidatePath("/contact");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "branch.create", entityType: "Branch", entityId: branch.id, summary: `Created branch "${branch.city}"` });
    return { ok: true, data: { id: branch.id } };
  } catch (err) {
    console.error("createBranchAction failed:", err);
    return { ok: false, error: "Could not create branch." };
  }
}

export async function updateBranchAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BRANCH_MANAGE);
  const parsed = updateBranchSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const branch = await BranchRepository.update(parsed.data);
    revalidatePath("/admin/branches");
    revalidatePath("/contact");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "branch.update", entityType: "Branch", entityId: branch.id, summary: `Updated branch "${branch.city}"` });
    return { ok: true, data: { id: branch.id } };
  } catch (err) {
    console.error("updateBranchAction failed:", err);
    return { ok: false, error: "Could not update branch." };
  }
}

export async function deleteBranchAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.BRANCH_MANAGE);
  try {
    const branch = await BranchRepository.delete(id);
    revalidatePath("/admin/branches");
    revalidatePath("/contact");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "branch.delete", entityType: "Branch", entityId: id, summary: `Deleted branch "${branch.city}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteBranchAction failed:", err);
    return { ok: false, error: "Could not delete branch." };
  }
}

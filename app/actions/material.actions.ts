"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createMaterialSchema, updateMaterialSchema } from "@/lib/validations/material";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import { recordRevision, materialSnapshot } from "@/lib/revisions";
import type { ActionState } from "./enquiry.actions";

export async function createMaterialAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.MATERIAL_CREATE);
  const parsed = createMaterialSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const material = await MaterialRepository.create(parsed.data);
    revalidatePath("/admin/materials");
    revalidatePath("/products");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "material.create", entityType: "Material", entityId: material.id, summary: `Created material "${material.name}" (${material.slug})` });
    return { ok: true, data: { id: material.id } };
  } catch (err) {
    console.error("createMaterialAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create material.") };
  }
}

export async function updateMaterialAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.MATERIAL_UPDATE);
  const parsed = updateMaterialSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const before = await MaterialRepository.findById(parsed.data.id);
    const material = await MaterialRepository.update(parsed.data);
    if (before) {
      await recordRevision({ entityType: "Material", entityId: material.id, data: materialSnapshot(before), actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown" });
    }
    revalidatePath("/admin/materials");
    revalidatePath("/products");
    revalidatePath(`/products/${material.slug}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "material.update", entityType: "Material", entityId: material.id, summary: `Updated material "${material.name}" (${material.slug})` });
    return { ok: true, data: { id: material.id } };
  } catch (err) {
    console.error("updateMaterialAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update material.") };
  }
}

export async function deleteMaterialAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.MATERIAL_DELETE);
  try {
    const material = await MaterialRepository.delete(id);
    revalidatePath("/admin/materials");
    revalidatePath("/products");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "material.delete", entityType: "Material", entityId: id, summary: `Deleted material "${material.name}" (${material.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteMaterialAction failed:", err);
    return { ok: false, error: "Could not delete material. It may still have products attached." };
  }
}

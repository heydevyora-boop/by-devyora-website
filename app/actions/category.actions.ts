"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createCategorySchema, updateCategorySchema } from "@/lib/validations/category";
import { CategoryRepository } from "@/lib/repositories/category.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createCategoryAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.CATEGORY_MANAGE);
  const parsed = createCategorySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const category = await CategoryRepository.create(parsed.data);
    revalidatePath("/admin/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "category.create", entityType: "Category", entityId: category.id, summary: `Created category "${category.name}" (${category.slug})` });
    return { ok: true, data: { id: category.id } };
  } catch (err) {
    console.error("createCategoryAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create category.") };
  }
}

export async function updateCategoryAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.CATEGORY_MANAGE);
  const parsed = updateCategorySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const category = await CategoryRepository.update(parsed.data);
    revalidatePath("/admin/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "category.update", entityType: "Category", entityId: category.id, summary: `Updated category "${category.name}" (${category.slug})` });
    return { ok: true, data: { id: category.id } };
  } catch (err) {
    console.error("updateCategoryAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update category.") };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.CATEGORY_MANAGE);
  try {
    const category = await CategoryRepository.delete(id);
    revalidatePath("/admin/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "category.delete", entityType: "Category", entityId: id, summary: `Deleted category "${category.name}" (${category.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteCategoryAction failed:", err);
    return { ok: false, error: "Could not delete category. Move or remove its products first." };
  }
}

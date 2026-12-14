"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createNavigationItemSchema, updateNavigationItemSchema } from "@/lib/validations/navigation";
import { NavigationRepository } from "@/lib/repositories/navigation.repository";
import type { ActionState } from "./enquiry.actions";

export async function createNavigationItemAction(input: unknown): Promise<ActionState<{ id: string }>> {
  await requirePermission(PERMISSIONS.NAVIGATION_MANAGE);
  const parsed = createNavigationItemSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const item = await NavigationRepository.create(parsed.data);
    revalidatePath("/", "layout");
    revalidatePath("/admin/navigation");
    return { ok: true, data: { id: item.id } };
  } catch (err) {
    console.error("createNavigationItemAction failed:", err);
    return { ok: false, error: "Could not create navigation item." };
  }
}

export async function updateNavigationItemAction(input: unknown): Promise<ActionState<{ id: string }>> {
  await requirePermission(PERMISSIONS.NAVIGATION_MANAGE);
  const parsed = updateNavigationItemSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const item = await NavigationRepository.update(parsed.data);
    revalidatePath("/", "layout");
    revalidatePath("/admin/navigation");
    return { ok: true, data: { id: item.id } };
  } catch (err) {
    console.error("updateNavigationItemAction failed:", err);
    return { ok: false, error: "Could not update navigation item." };
  }
}

export async function deleteNavigationItemAction(id: string): Promise<ActionState> {
  await requirePermission(PERMISSIONS.NAVIGATION_MANAGE);
  try {
    await NavigationRepository.delete(id);
    revalidatePath("/", "layout");
    revalidatePath("/admin/navigation");
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteNavigationItemAction failed:", err);
    return { ok: false, error: "Could not delete navigation item." };
  }
}

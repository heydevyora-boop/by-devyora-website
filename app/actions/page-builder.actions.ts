"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createPageSchema, updatePageSchema, createBlockSchema, updateBlockSchema } from "@/lib/validations/page-builder";
import { PageRepository, PageBlockRepository } from "@/lib/repositories/page-builder.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createPageAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PAGE_MANAGE);
  const parsed = createPageSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const page = await PageRepository.create(parsed.data);
    revalidatePath("/admin/pages");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "page.create", entityType: "Page", entityId: page.id, summary: `Created page "${page.title}" (${page.slug})` });
    return { ok: true, data: { id: page.id } };
  } catch (err) {
    console.error("createPageAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create page.") };
  }
}

export async function updatePageAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PAGE_MANAGE);
  const parsed = updatePageSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const page = await PageRepository.update(parsed.data);
    revalidatePath("/admin/pages");
    revalidatePath(`/admin/pages/${page.id}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "page.update", entityType: "Page", entityId: page.id, summary: `Updated page "${page.title}" (status: ${page.status})` });
    return { ok: true, data: { id: page.id } };
  } catch (err) {
    console.error("updatePageAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update page.") };
  }
}

export async function deletePageAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.PAGE_MANAGE);
  try {
    const page = await PageRepository.delete(id);
    revalidatePath("/admin/pages");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "page.delete", entityType: "Page", entityId: id, summary: `Deleted page "${page.title}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deletePageAction failed:", err);
    return { ok: false, error: "Could not delete page." };
  }
}

export async function addBlockAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PAGE_MANAGE);
  const parsed = createBlockSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid block JSON", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const block = await PageBlockRepository.create(parsed.data);
    revalidatePath(`/admin/pages/${parsed.data.pageId}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "pageBlock.create", entityType: "Page", entityId: parsed.data.pageId, summary: `Added a ${block.type} block` });
    return { ok: true, data: { id: block.id } };
  } catch (err) {
    console.error("addBlockAction failed:", err);
    return { ok: false, error: "Could not add block." };
  }
}

export async function updateBlockAction(input: unknown): Promise<ActionState<{ id: string }>> {
  await requirePermission(PERMISSIONS.PAGE_MANAGE);
  const parsed = updateBlockSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid block JSON", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const block = await PageBlockRepository.update(parsed.data);
    revalidatePath(`/admin/pages/${block.pageId}`);
    return { ok: true, data: { id: block.id } };
  } catch (err) {
    console.error("updateBlockAction failed:", err);
    return { ok: false, error: "Could not update block." };
  }
}

export async function deleteBlockAction(id: string): Promise<ActionState> {
  await requirePermission(PERMISSIONS.PAGE_MANAGE);
  try {
    const block = await PageBlockRepository.delete(id);
    revalidatePath(`/admin/pages/${block.pageId}`);
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteBlockAction failed:", err);
    return { ok: false, error: "Could not delete block." };
  }
}

export async function moveBlockAction(id: string, direction: "up" | "down"): Promise<ActionState> {
  await requirePermission(PERMISSIONS.PAGE_MANAGE);
  try {
    const block = await PageBlockRepository.move(id, direction);
    revalidatePath(`/admin/pages/${block.pageId}`);
    return { ok: true, data: null };
  } catch (err) {
    console.error("moveBlockAction failed:", err);
    return { ok: false, error: "Could not reorder block." };
  }
}

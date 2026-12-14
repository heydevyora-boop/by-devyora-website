"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createDownloadFileSchema, updateDownloadFileSchema } from "@/lib/validations/download";
import { DownloadRepository } from "@/lib/repositories/download.repository";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function createDownloadFileAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.DOWNLOAD_MANAGE);
  const parsed = createDownloadFileSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const file = await DownloadRepository.create(parsed.data);
    revalidatePath("/downloads");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "download.create", entityType: "DownloadFile", entityId: file.id, summary: `Created download "${file.name}"` });
    return { ok: true, data: { id: file.id } };
  } catch (err) {
    console.error("createDownloadFileAction failed:", err);
    return { ok: false, error: "Could not create download." };
  }
}

export async function updateDownloadFileAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.DOWNLOAD_MANAGE);
  const parsed = updateDownloadFileSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const file = await DownloadRepository.update(parsed.data);
    revalidatePath("/downloads");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "download.update", entityType: "DownloadFile", entityId: file.id, summary: `Updated download "${file.name}"` });
    return { ok: true, data: { id: file.id } };
  } catch (err) {
    console.error("updateDownloadFileAction failed:", err);
    return { ok: false, error: "Could not update download." };
  }
}

export async function deleteDownloadFileAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.DOWNLOAD_MANAGE);
  try {
    const file = await DownloadRepository.delete(id);
    revalidatePath("/downloads");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "download.delete", entityType: "DownloadFile", entityId: id, summary: `Deleted download "${file.name}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteDownloadFileAction failed:", err);
    return { ok: false, error: "Could not delete download." };
  }
}

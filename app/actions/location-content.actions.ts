"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { upsertLocationContentSchema } from "@/lib/validations/location-content";
import { LocationContentRepository, DuplicateLocationOverrideError } from "@/lib/repositories/location-content.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function upsertLocationContentAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.LOCATION_CONTENT_MANAGE);
  const parsed = upsertLocationContentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const record = await LocationContentRepository.upsert(parsed.data);
    revalidatePath("/admin/location-content");
    await logActivity({
      actorId: session.user.id,
      actorName: session.user.name ?? session.user.email ?? "Unknown",
      action: parsed.data.id ? "locationContent.update" : "locationContent.create",
      entityType: "LocationContentOverride",
      entityId: record.id,
      summary: `Saved override for ${record.materialSlug}${record.applicationSlug ? `/${record.applicationSlug}` : ""}${record.locationSlug ? `/${record.locationSlug}` : " (shared default)"}`,
    });
    return { ok: true, data: { id: record.id } };
  } catch (err) {
    if (err instanceof DuplicateLocationOverrideError) return { ok: false, error: err.message };
    console.error("upsertLocationContentAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not save this override.") };
  }
}

export async function deleteLocationContentAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.LOCATION_CONTENT_MANAGE);
  try {
    const record = await LocationContentRepository.delete(id);
    revalidatePath("/admin/location-content");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "locationContent.delete", entityType: "LocationContentOverride", entityId: id, summary: `Deleted override for ${record.materialSlug}` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteLocationContentAction failed:", err);
    return { ok: false, error: "Could not delete this override." };
  }
}

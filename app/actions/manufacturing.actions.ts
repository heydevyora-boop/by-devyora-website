"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { updateManufacturingContentSchema } from "@/lib/validations/manufacturing";
import { ManufacturingRepository } from "@/lib/repositories/branch.repository";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function updateManufacturingContentAction(input: unknown): Promise<ActionState<null>> {
  const session = await requirePermission(PERMISSIONS.MANUFACTURING_MANAGE);
  const parsed = updateManufacturingContentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    await ManufacturingRepository.replaceAll(parsed.data);
    revalidatePath("/admin/manufacturing");
    revalidatePath("/manufacturing");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "manufacturing.update", entityType: "ManufacturingContent", summary: "Updated manufacturing content (steps, stats, certifications)" });
    return { ok: true, data: null };
  } catch (err) {
    console.error("updateManufacturingContentAction failed:", err);
    return { ok: false, error: "Could not save manufacturing content." };
  }
}

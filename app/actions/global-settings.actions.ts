"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { updateGlobalSettingsSchema } from "@/lib/validations/global-settings";
import { updateBrandingSchema } from "@/lib/validations/branding";
import { GlobalSettingsRepository } from "@/lib/repositories/global-settings.repository";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

export async function updateGlobalSettingsAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.GLOBAL_SETTINGS_MANAGE);
  const parsed = updateGlobalSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }
  try {
    const settings = await GlobalSettingsRepository.update(parsed.data);
    // Contact details appear on nearly every public page (header/footer layout,
    // the contact page, and product/material pages) — revalidate the whole
    // public tree rather than guessing which paths render them.
    revalidatePath("/", "layout");
    revalidatePath("/admin/contact-settings");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "globalSettings.update", entityType: "GlobalSettings", entityId: settings.id, summary: "Updated global contact settings" });
    return { ok: true, data: { id: settings.id } };
  } catch (err) {
    console.error("updateGlobalSettingsAction failed:", err);
    return { ok: false, error: "Could not save contact settings." };
  }
}

export async function updateBrandingAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.GLOBAL_SETTINGS_MANAGE);
  const parsed = updateBrandingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }
  try {
    const settings = await GlobalSettingsRepository.updateBranding(parsed.data);
    revalidatePath("/admin/settings");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "globalSettings.updateBranding", entityType: "GlobalSettings", entityId: settings.id, summary: "Updated global website branding settings" });
    return { ok: true, data: { id: settings.id } };
  } catch (err) {
    console.error("updateBrandingAction failed:", err);
    return { ok: false, error: "Could not save branding settings." };
  }
}

"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { updateAboutContentSchema } from "@/lib/validations/about";
import { AboutRepository } from "@/lib/repositories/about.repository";
import type { ActionState } from "./enquiry.actions";

export async function updateAboutContentAction(input: unknown): Promise<ActionState<null>> {
  await requirePermission(PERMISSIONS.ABOUT_MANAGE);
  const parsed = updateAboutContentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    await AboutRepository.replaceAll(parsed.data);
    revalidatePath("/admin/about");
    revalidatePath("/about");
    return { ok: true, data: null };
  } catch (err) {
    console.error("updateAboutContentAction failed:", err);
    return { ok: false, error: "Could not save About Us content." };
  }
}

"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createReviewSchema, updateReviewSchema, reviewImportRowSchema, type ReviewImportRowInput } from "@/lib/validations/review";
import { ReviewRepository } from "@/lib/repositories/review.repository";
import { parseReviewCsv } from "@/lib/reviews/csv";
import type { ActionState } from "./enquiry.actions";

function revalidatePublicPages() {
  revalidatePath("/admin/reviews");
  revalidatePath("/", "layout");
}

export async function createReviewAction(input: unknown): Promise<ActionState<{ id: string }>> {
  await requirePermission(PERMISSIONS.REVIEW_MANAGE);
  const parsed = createReviewSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const review = await ReviewRepository.create(parsed.data);
    revalidatePublicPages();
    return { ok: true, data: { id: review.id } };
  } catch (err) {
    console.error("createReviewAction failed:", err);
    return { ok: false, error: "Could not create review." };
  }
}

export async function updateReviewAction(input: unknown): Promise<ActionState<{ id: string }>> {
  await requirePermission(PERMISSIONS.REVIEW_MANAGE);
  const parsed = updateReviewSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const review = await ReviewRepository.update(parsed.data);
    revalidatePublicPages();
    return { ok: true, data: { id: review.id } };
  } catch (err) {
    console.error("updateReviewAction failed:", err);
    return { ok: false, error: "Could not update review." };
  }
}

export async function deleteReviewAction(id: string): Promise<ActionState<null>> {
  await requirePermission(PERMISSIONS.REVIEW_MANAGE);
  try {
    await ReviewRepository.delete(id);
    revalidatePublicPages();
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteReviewAction failed:", err);
    return { ok: false, error: "Could not delete review." };
  }
}

type PreviewRow = Awaited<ReturnType<typeof ReviewRepository.previewImport>>["rows"][number];
type PreviewResult = Awaited<ReturnType<typeof ReviewRepository.previewImport>>;

export async function previewReviewImportAction(csvText: string): Promise<ActionState<PreviewResult>> {
  await requirePermission(PERMISSIONS.REVIEW_MANAGE);
  const parsed = parseReviewCsv(csvText);
  if (!parsed.ok) {
    return { ok: false, error: parsed.error };
  }
  try {
    const result = await ReviewRepository.previewImport(parsed.rows);
    return { ok: true, data: result };
  } catch (err) {
    console.error("previewReviewImportAction failed:", err);
    return { ok: false, error: "Could not read the file." };
  }
}

export async function confirmReviewImportAction(validRows: PreviewRow["data"][]): Promise<ActionState<{ created: number }>> {
  await requirePermission(PERMISSIONS.REVIEW_MANAGE);
  const rows = validRows.filter((r): r is ReviewImportRowInput & { materialIds: string[] } => !!r);
  // Re-validate server-side rather than trusting what the client round-tripped back.
  for (const row of rows) {
    const check = reviewImportRowSchema.safeParse(row);
    if (!check.success) {
      return { ok: false, error: "One of the rows failed re-validation. Please re-run the preview." };
    }
  }
  try {
    const created = await ReviewRepository.confirmImport(rows);
    revalidatePublicPages();
    return { ok: true, data: { created } };
  } catch (err) {
    console.error("confirmReviewImportAction failed:", err);
    return { ok: false, error: "Could not import the reviews." };
  }
}

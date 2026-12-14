"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createProductSchema, updateProductSchema } from "@/lib/validations/product";
import { ProductRepository } from "@/lib/repositories/product.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import { recordRevision, productSnapshot } from "@/lib/revisions";
import type { ActionState } from "./enquiry.actions";

export async function createProductAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PRODUCT_CREATE);
  const parsed = createProductSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const product = await ProductRepository.create(parsed.data);
    revalidatePath("/admin/products");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "product.create", entityType: "Product", entityId: product.id, summary: `Created product "${product.name}" (${product.slug})` });
    return { ok: true, data: { id: product.id } };
  } catch (err) {
    console.error("createProductAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create product.") };
  }
}

export async function updateProductAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PRODUCT_UPDATE);
  const parsed = updateProductSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const before = await ProductRepository.findById(parsed.data.id);
    const product = await ProductRepository.update(parsed.data);
    if (before) {
      await recordRevision({ entityType: "Product", entityId: product.id, data: productSnapshot(before), actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown" });
    }
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${product.id}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "product.update", entityType: "Product", entityId: product.id, summary: `Updated product "${product.name}" (${product.slug})` });
    return { ok: true, data: { id: product.id } };
  } catch (err) {
    console.error("updateProductAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update product.") };
  }
}

export async function updateProductStatusAction(
  id: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED"
): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.PRODUCT_PUBLISH);
  try {
    const product = await ProductRepository.updateStatus(id, status);
    revalidatePath("/admin/products");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "product.status", entityType: "Product", entityId: id, summary: `Set product "${product.name}" status to ${status}` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("updateProductStatusAction failed:", err);
    return { ok: false, error: "Could not update status." };
  }
}

export async function deleteProductAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.PRODUCT_DELETE);
  try {
    const product = await ProductRepository.delete(id);
    revalidatePath("/admin/products");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "product.delete", entityType: "Product", entityId: id, summary: `Deleted product "${product.name}" (${product.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteProductAction failed:", err);
    return { ok: false, error: "Could not delete product." };
  }
}

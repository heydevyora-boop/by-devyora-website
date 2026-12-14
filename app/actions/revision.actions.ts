"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { MaterialRepository } from "@/lib/repositories/material.repository";
import { ProductRepository } from "@/lib/repositories/product.repository";
import { ProjectRepository } from "@/lib/repositories/project.repository";
import { BlogRepository } from "@/lib/repositories/blog.repository";
import { RevisionRepository } from "@/lib/repositories/revision.repository";
import { recordRevision, materialSnapshot, productSnapshot, projectSnapshot, blogPostSnapshot } from "@/lib/revisions";
import { logActivity } from "@/lib/activity-log";
import type { ActionState } from "./enquiry.actions";

/**
 * Restores a past revision by running its stored snapshot back through the
 * same validated update schema + repository every normal edit already
 * takes (never a direct write that bypasses it). Before restoring, it
 * snapshots the record's CURRENT state as a new "rollback" revision, so
 * the pre-rollback state is itself recoverable — a restore never destroys
 * history.
 */
export async function restoreRevisionAction(revisionId: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.REVISION_ROLLBACK);
  const revision = await RevisionRepository.findById(revisionId);
  if (!revision) return { ok: false, error: "Revision not found." };

  const actorName = session.user.name ?? session.user.email ?? "Unknown";
  const data = revision.data as Record<string, unknown>;

  try {
    switch (revision.entityType) {
      case "Material": {
        const before = await MaterialRepository.findById(revision.entityId);
        if (!before) return { ok: false, error: "The material this revision belongs to no longer exists." };
        await recordRevision({ entityType: "Material", entityId: revision.entityId, data: materialSnapshot(before), actorId: session.user.id, actorName, action: "rollback" });
        await MaterialRepository.update({ id: revision.entityId, ...data } as Parameters<typeof MaterialRepository.update>[0]);
        revalidatePath("/admin/materials");
        revalidatePath("/products");
        break;
      }
      case "Product": {
        const before = await ProductRepository.findById(revision.entityId);
        if (!before) return { ok: false, error: "The product this revision belongs to no longer exists." };
        await recordRevision({ entityType: "Product", entityId: revision.entityId, data: productSnapshot(before), actorId: session.user.id, actorName, action: "rollback" });
        await ProductRepository.update({ id: revision.entityId, ...data } as Parameters<typeof ProductRepository.update>[0]);
        revalidatePath("/admin/products");
        break;
      }
      case "Project": {
        const before = await ProjectRepository.findById(revision.entityId);
        if (!before) return { ok: false, error: "The project this revision belongs to no longer exists." };
        await recordRevision({ entityType: "Project", entityId: revision.entityId, data: projectSnapshot(before), actorId: session.user.id, actorName, action: "rollback" });
        await ProjectRepository.update({ id: revision.entityId, ...data } as Parameters<typeof ProjectRepository.update>[0]);
        revalidatePath("/projects");
        break;
      }
      case "BlogPost": {
        const before = await prisma.blogPost.findUnique({ where: { id: revision.entityId }, include: { tags: true } });
        if (!before) return { ok: false, error: "The journal post this revision belongs to no longer exists." };
        await recordRevision({ entityType: "BlogPost", entityId: revision.entityId, data: blogPostSnapshot(before), actorId: session.user.id, actorName, action: "rollback" });
        await BlogRepository.update({ id: revision.entityId, ...data } as Parameters<typeof BlogRepository.update>[0]);
        revalidatePath("/journal");
        break;
      }
      default:
        return { ok: false, error: `Restoring a "${revision.entityType}" revision isn't supported yet.` };
    }

    revalidatePath("/admin/revisions");
    await logActivity({
      actorId: session.user.id,
      actorName,
      action: "revision.rollback",
      entityType: revision.entityType,
      entityId: revision.entityId,
      summary: `Restored ${revision.entityType} to its ${revision.createdAt.toISOString()} revision`,
    });
    return { ok: true, data: null };
  } catch (err) {
    console.error("restoreRevisionAction failed:", err);
    return { ok: false, error: "Could not restore this revision." };
  }
}

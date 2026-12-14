"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { createProjectSchema, updateProjectSchema } from "@/lib/validations/project";
import { ProjectRepository } from "@/lib/repositories/project.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import { recordRevision, projectSnapshot } from "@/lib/revisions";
import type { ActionState } from "./enquiry.actions";

export async function createProjectAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PROJECT_CREATE);
  const parsed = createProjectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const project = await ProjectRepository.create(parsed.data);
    revalidatePath("/projects");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "project.create", entityType: "Project", entityId: project.id, summary: `Created project "${project.name}" (${project.slug})` });
    return { ok: true, data: { id: project.id } };
  } catch (err) {
    console.error("createProjectAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create project.") };
  }
}

export async function updateProjectAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.PROJECT_UPDATE);
  const parsed = updateProjectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const before = await ProjectRepository.findById(parsed.data.id);
    const project = await ProjectRepository.update(parsed.data);
    if (before) {
      await recordRevision({ entityType: "Project", entityId: project.id, data: projectSnapshot(before), actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown" });
    }
    revalidatePath("/projects");
    revalidatePath(`/projects/${project.slug}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "project.update", entityType: "Project", entityId: project.id, summary: `Updated project "${project.name}" (${project.slug})` });
    return { ok: true, data: { id: project.id } };
  } catch (err) {
    console.error("updateProjectAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update project.") };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.PROJECT_DELETE);
  try {
    const project = await ProjectRepository.delete(id);
    revalidatePath("/projects");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "project.delete", entityType: "Project", entityId: id, summary: `Deleted project "${project.name}" (${project.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteProjectAction failed:", err);
    return { ok: false, error: "Could not delete project." };
  }
}

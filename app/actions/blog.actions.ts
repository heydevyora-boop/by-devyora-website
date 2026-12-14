"use server";

import { revalidatePath } from "next/cache";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import {
  createBlogPostSchema,
  updateBlogPostSchema,
  createBlogCategorySchema,
  updateBlogCategorySchema,
  createTagSchema,
} from "@/lib/validations/blog";
import { BlogRepository, BlogCategoryRepository, TagRepository } from "@/lib/repositories/blog.repository";
import { friendlyUniqueConstraintError } from "@/lib/prisma-errors";
import { logActivity } from "@/lib/activity-log";
import { recordRevision, blogPostSnapshot } from "@/lib/revisions";
import { prisma } from "@/lib/prisma";
import type { ActionState } from "./enquiry.actions";

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

export async function createBlogPostAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BLOG_CREATE);
  const parsed = createBlogPostSchema.safeParse({
    ...(input as Record<string, unknown>),
    authorId: (input as { authorId?: string })?.authorId ?? session.user.id,
  });
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const post = await BlogRepository.create(parsed.data);
    revalidatePath("/journal");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogPost.create", entityType: "BlogPost", entityId: post.id, summary: `Created journal post "${post.title}" (${post.slug})` });
    return { ok: true, data: { id: post.id } };
  } catch (err) {
    console.error("createBlogPostAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create post.") };
  }
}

export async function updateBlogPostAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  const parsed = updateBlogPostSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const before = await prisma.blogPost.findUnique({ where: { id: parsed.data.id }, include: { tags: true } });
    const post = await BlogRepository.update(parsed.data);
    if (before) {
      await recordRevision({ entityType: "BlogPost", entityId: post.id, data: blogPostSnapshot(before), actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown" });
    }
    revalidatePath("/journal");
    revalidatePath(`/journal/${post.slug}`);
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogPost.update", entityType: "BlogPost", entityId: post.id, summary: `Updated journal post "${post.title}" (${post.slug})` });
    return { ok: true, data: { id: post.id } };
  } catch (err) {
    console.error("updateBlogPostAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update post.") };
  }
}

export async function publishBlogPostAction(id: string, published: boolean): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.BLOG_PUBLISH);
  try {
    const post = await BlogRepository.update({ id, published, publishedAt: published ? new Date() : undefined });
    revalidatePath("/journal");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogPost.publish", entityType: "BlogPost", entityId: id, summary: `${published ? "Published" : "Unpublished"} journal post "${post.title}" (${post.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("publishBlogPostAction failed:", err);
    return { ok: false, error: "Could not update publish status." };
  }
}

export async function deleteBlogPostAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.BLOG_DELETE);
  try {
    const post = await BlogRepository.delete(id);
    revalidatePath("/journal");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogPost.delete", entityType: "BlogPost", entityId: id, summary: `Deleted journal post "${post.title}" (${post.slug})` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteBlogPostAction failed:", err);
    return { ok: false, error: "Could not delete post." };
  }
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export async function createBlogCategoryAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  const parsed = createBlogCategorySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const category = await BlogCategoryRepository.create(parsed.data);
    revalidatePath("/admin/blog/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogCategory.create", entityType: "BlogCategory", entityId: category.id, summary: `Created journal category "${category.name}"` });
    return { ok: true, data: { id: category.id } };
  } catch (err) {
    console.error("createBlogCategoryAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create category.") };
  }
}

export async function updateBlogCategoryAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  const parsed = updateBlogCategorySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const category = await BlogCategoryRepository.update(parsed.data);
    revalidatePath("/admin/blog/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogCategory.update", entityType: "BlogCategory", entityId: category.id, summary: `Updated journal category "${category.name}"` });
    return { ok: true, data: { id: category.id } };
  } catch (err) {
    console.error("updateBlogCategoryAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not update category.") };
  }
}

export async function deleteBlogCategoryAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  try {
    const category = await BlogCategoryRepository.delete(id);
    revalidatePath("/admin/blog/categories");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "blogCategory.delete", entityType: "BlogCategory", entityId: id, summary: `Deleted journal category "${category.name}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteBlogCategoryAction failed:", err);
    return { ok: false, error: "Could not delete category — move or remove its posts first." };
  }
}

// ---------------------------------------------------------------------------
// Tags
// ---------------------------------------------------------------------------

export async function createTagAction(input: unknown): Promise<ActionState<{ id: string }>> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  const parsed = createTagSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }
  try {
    const tag = await TagRepository.create(parsed.data);
    revalidatePath("/admin/blog/tags");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "tag.create", entityType: "Tag", entityId: tag.id, summary: `Created tag "${tag.name}"` });
    return { ok: true, data: { id: tag.id } };
  } catch (err) {
    console.error("createTagAction failed:", err);
    return { ok: false, error: friendlyUniqueConstraintError(err, "Could not create tag.") };
  }
}

export async function deleteTagAction(id: string): Promise<ActionState> {
  const session = await requirePermission(PERMISSIONS.BLOG_UPDATE);
  try {
    const tag = await TagRepository.delete(id);
    revalidatePath("/admin/blog/tags");
    await logActivity({ actorId: session.user.id, actorName: session.user.name ?? session.user.email ?? "Unknown", action: "tag.delete", entityType: "Tag", entityId: id, summary: `Deleted tag "${tag.name}"` });
    return { ok: true, data: null };
  } catch (err) {
    console.error("deleteTagAction failed:", err);
    return { ok: false, error: "Could not delete tag." };
  }
}

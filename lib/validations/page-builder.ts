import { z } from "zod";

export const PAGE_BLOCK_TYPES = [
  "HEADING",
  "RICH_TEXT",
  "IMAGE",
  "GALLERY",
  "VIDEO",
  "TWO_COLUMN",
  "IMAGE_WITH_TEXT",
  "PRODUCT_GRID",
  "PROJECT_GRID",
  "FAQ",
  "CTA",
  "FEATURE_SECTION",
  "SPACER",
] as const;

export const PAGE_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

export const createPageSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z
    .string()
    .min(1)
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase, kebab-case"),
  template: z.string().min(1).max(60).default("standard"),
  status: z.enum(PAGE_STATUSES).default("DRAFT"),
  seoTitle: z.string().max(70).optional().or(z.literal("")),
  seoDescription: z.string().max(200).optional().or(z.literal("")),
});

export const updatePageSchema = createPageSchema.partial().extend({
  id: z.string().cuid(),
});

// Block `data` is free-form JSON (the admin edits it as raw JSON for now —
// see /admin/pages' note on scope) so it's validated only as "parses as an
// object", not against a per-type shape.
export const createBlockSchema = z.object({
  pageId: z.string().cuid(),
  type: z.enum(PAGE_BLOCK_TYPES),
  data: z.record(z.string(), z.unknown()).default({}),
});

export const updateBlockSchema = z.object({
  id: z.string().cuid(),
  type: z.enum(PAGE_BLOCK_TYPES).optional(),
  data: z.record(z.string(), z.unknown()).optional(),
});

export type CreatePageInput = z.infer<typeof createPageSchema>;
export type UpdatePageInput = z.infer<typeof updatePageSchema>;
export type CreateBlockInput = z.infer<typeof createBlockSchema>;
export type UpdateBlockInput = z.infer<typeof updateBlockSchema>;

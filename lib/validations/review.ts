import { z } from "zod";

export const reviewSourceSchema = z.enum(["WEBSITE_TESTIMONIAL", "GOOGLE", "OTHER"]);
export const reviewStatusSchema = z.enum(["PUBLISHED", "HIDDEN"]);

export const reviewFormSchema = z.object({
  customerName: z.string().min(1).max(80),
  text: z.string().min(1).max(600),
  rating: z.number().int().min(1).max(5),
  reviewDate: z.string().min(1), // yyyy-mm-dd from a date input
  source: reviewSourceSchema,
  status: reviewStatusSchema,
  showOnHomepage: z.boolean().default(false),
  materialIds: z.array(z.string().cuid()).max(14).default([]),
});

export const createReviewSchema = reviewFormSchema;
export const updateReviewSchema = reviewFormSchema.extend({ id: z.string().cuid() });

export type ReviewFormInput = z.infer<typeof reviewFormSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;

// --- CSV import -------------------------------------------------------------
// One row as parsed straight from the sheet, before cross-referencing
// material slugs against the DB (that lookup needs a query, so it happens
// in the repository, not here).
export const reviewImportRowSchema = z.object({
  customerName: z.string().trim().min(1, "Customer name is required").max(80),
  text: z.string().trim().min(1, "Review text is required").max(600),
  rating: z.coerce.number().int().min(1, "Rating must be 1-5").max(5, "Rating must be 1-5"),
  reviewDate: z.coerce.date({ message: "Invalid date" }),
  source: reviewSourceSchema.default("WEBSITE_TESTIMONIAL"),
  showOnHomepage: z.boolean().default(false),
  materialSlugs: z.array(z.string()).default([]),
});

export type ReviewImportRowInput = z.infer<typeof reviewImportRowSchema>;

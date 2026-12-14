import { z } from "zod";

export const upsertLocationContentSchema = z.object({
  id: z.string().cuid().optional(),
  materialSlug: z.string().min(1).max(80),
  applicationSlug: z.string().max(80).optional().or(z.literal("")),
  locationSlug: z.string().max(120).optional().or(z.literal("")),
  title: z.string().max(200).optional().or(z.literal("")),
  description: z.string().max(4000).optional().or(z.literal("")),
  seoTitle: z.string().max(70).optional().or(z.literal("")),
  seoDescription: z.string().max(200).optional().or(z.literal("")),
});

export type UpsertLocationContentInput = z.infer<typeof upsertLocationContentSchema>;

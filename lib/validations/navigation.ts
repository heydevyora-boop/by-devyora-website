import { z } from "zod";

export const navMenuSchema = z.enum(["HEADER", "FOOTER"]);

export const createNavigationItemSchema = z.object({
  menu: navMenuSchema,
  label: z.string().min(1, "Label is required").max(60),
  href: z
    .string()
    .min(1, "Link is required")
    .max(300)
    .refine((v) => v.startsWith("/") || v.startsWith("http://") || v.startsWith("https://"), {
      message: "Link must start with / for an internal page, or http(s):// for an external one",
    }),
  order: z.number().int().min(0).default(0),
  newTab: z.boolean().default(false),
});

export const updateNavigationItemSchema = createNavigationItemSchema.partial().extend({
  id: z.string().cuid(),
});

export type CreateNavigationItemInput = z.infer<typeof createNavigationItemSchema>;
export type UpdateNavigationItemInput = z.infer<typeof updateNavigationItemSchema>;

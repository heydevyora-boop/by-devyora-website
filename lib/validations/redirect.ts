import { z } from "zod";

// Source/destination are path-or-URL strings, not restricted to this site's
// own route format — kept loose since this is storage-only (see the admin
// page's note on why nothing enforces these live yet).
export const createRedirectSchema = z.object({
  source: z.string().min(1).max(500),
  destination: z.string().min(1).max(500),
  type: z.enum(["PERMANENT", "TEMPORARY"]).default("PERMANENT"),
  enabled: z.boolean().default(true),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export const updateRedirectSchema = createRedirectSchema.partial().extend({
  id: z.string().cuid(),
});

export type CreateRedirectInput = z.infer<typeof createRedirectSchema>;
export type UpdateRedirectInput = z.infer<typeof updateRedirectSchema>;

import { z } from "zod";

export const updateBrandingSchema = z.object({
  siteName: z.string().max(80).optional().or(z.literal("")),
  logoAssetUrl: z.string().url("Enter a valid URL").max(500).optional().or(z.literal("")),
  faviconAssetUrl: z.string().url("Enter a valid URL").max(500).optional().or(z.literal("")),
  defaultOgTitle: z.string().max(70).optional().or(z.literal("")),
  defaultOgDescription: z.string().max(200).optional().or(z.literal("")),
  defaultOgImageUrl: z.string().url("Enter a valid URL").max(500).optional().or(z.literal("")),
});

export type UpdateBrandingInput = z.infer<typeof updateBrandingSchema>;

import { z } from "zod";

export const updateGlobalSettingsSchema = z.object({
  primaryPhone: z.string().min(1, "Primary phone is required").max(40),
  whatsappNumber: z.string().max(40).optional().or(z.literal("")),
  secondaryPhone: z.string().max(40).optional().or(z.literal("")),
  email: z.string().email("Enter a valid email").max(150),
  address: z.string().min(1, "Address is required").max(300),
  facebookUrl: z.string().url("Enter a valid URL").max(300).optional().or(z.literal("")),
  instagramUrl: z.string().url("Enter a valid URL").max(300).optional().or(z.literal("")),
  linkedinUrl: z.string().url("Enter a valid URL").max(300).optional().or(z.literal("")),
  youtubeUrl: z.string().url("Enter a valid URL").max(300).optional().or(z.literal("")),
});

export type UpdateGlobalSettingsInput = z.infer<typeof updateGlobalSettingsSchema>;

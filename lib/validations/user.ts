import { z } from "zod";

export const ROLE_VALUES = [
  "SUPER_ADMIN",
  "ADMIN",
  "CONTENT_MANAGER",
  "PRODUCT_MANAGER",
  "MARKETING_MANAGER",
  "EDITOR",
  "VIEWER",
] as const;

export const createUserSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(150),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
  role: z.enum(ROLE_VALUES),
});

// Same shape the edit form's react-hook-form resolver validates against —
// password is optional here (blank means "keep the current one").
export const editUserFormSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(150),
  role: z.enum(ROLE_VALUES),
  password: z.union([z.string().min(8).max(200), z.literal("")]).optional(),
});

export const updateUserSchema = editUserFormSchema.extend({
  id: z.string().cuid(),
  disabled: z.boolean().default(false),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

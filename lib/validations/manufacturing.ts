import { z } from "zod";

export const manufacturingStepSchema = z.object({
  num: z.string().min(1).max(4),
  title: z.string().min(1).max(80),
  description: z.string().min(1).max(600),
  order: z.number().int().min(0).default(0),
});

export const facilityStatSchema = z.object({
  type: z.enum(["QUALITY_STANDARD", "INFRASTRUCTURE"]),
  label: z.string().min(1).max(80),
  value: z.string().min(1).max(80),
  order: z.number().int().min(0).default(0),
});

export const certificationSchema = z.object({
  name: z.string().min(1).max(80),
  body: z.string().min(1).max(120),
  order: z.number().int().min(0).default(0),
});

export const updateManufacturingContentSchema = z.object({
  steps: z.array(manufacturingStepSchema).max(12),
  stats: z.array(facilityStatSchema).max(24),
  certifications: z.array(certificationSchema).max(20),
});

export type ManufacturingStepInput = z.infer<typeof manufacturingStepSchema>;
export type FacilityStatInput = z.infer<typeof facilityStatSchema>;
export type CertificationInput = z.infer<typeof certificationSchema>;
export type UpdateManufacturingContentInput = z.infer<typeof updateManufacturingContentSchema>;

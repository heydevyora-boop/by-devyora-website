import { z } from "zod";

export const aboutValueSchema = z.object({
  title: z.string().min(1).max(60),
  description: z.string().min(1).max(400),
  order: z.number().int().min(0).default(0),
});

export const aboutTimelineEntrySchema = z.object({
  year: z.string().min(1).max(10),
  event: z.string().min(1).max(300),
  order: z.number().int().min(0).default(0),
});

export const aboutLeaderSchema = z.object({
  name: z.string().min(1).max(80),
  role: z.string().min(1).max(100),
  bio: z.string().min(1).max(500),
  order: z.number().int().min(0).default(0),
});

export const updateAboutContentSchema = z.object({
  heading: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
  values: z.array(aboutValueSchema).max(12),
  timeline: z.array(aboutTimelineEntrySchema).max(30),
  leaders: z.array(aboutLeaderSchema).max(20),
});

export type AboutValueInput = z.infer<typeof aboutValueSchema>;
export type AboutTimelineEntryInput = z.infer<typeof aboutTimelineEntrySchema>;
export type AboutLeaderInput = z.infer<typeof aboutLeaderSchema>;
export type UpdateAboutContentInput = z.infer<typeof updateAboutContentSchema>;

import { z } from "zod";

export const writerSchema = z.object({
  name: z.string().trim().min(2, "Enter the writer's name.").max(80),
  degree: z.string().trim().max(120).optional().default(""),
  subjects: z.array(z.string().trim().min(1).max(60)).max(20).optional().default([]),
  email: z
    .union([z.literal(""), z.string().trim().toLowerCase().email("Enter a valid email address.")])
    .optional()
    .default(""),
  whatsapp: z.string().trim().max(30).optional().default(""),
  active: z.boolean().optional().default(true),
});

import { z } from "zod";

export const dealSchema = z.object({
  country: z.string().trim().max(80),
  owner: z.string().trim().max(100),
  language: z.string().trim().max(80),
  service: z.string().trim().max(160),
  level: z.string().trim().max(100),
  deadline: z.string().refine(s => !s || (/^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s)),
  quote: z.number().min(0).max(1000000).multipleOf(0.01),
  currency: z.enum(["EUR","USD","GBP"]),
  words: z.number().int().min(0).max(1000000),
  kind: z.enum(["editing","writing"]),
});
export type Deal = z.infer<typeof dealSchema>;

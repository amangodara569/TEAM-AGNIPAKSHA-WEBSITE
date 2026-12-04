import { z } from "zod";
import { cleanString } from "@/lib/validation/helpers";

const hasNoNullBytes = (value: string) => !value.includes("\0");

// Strict allow-list schema for POST /api/contact with a hidden honeypot field.
export const contactSchema = z
  .object({
    name: z
      .string()
      .refine(hasNoNullBytes, "Invalid characters.")
      .transform(cleanString)
      .pipe(z.string().min(1).max(120)),
    email: z
      .string()
      .refine(hasNoNullBytes, "Invalid characters.")
      .transform(cleanString)
      .pipe(z.string().email().max(254)),
    message: z
      .string()
      .refine(hasNoNullBytes, "Invalid characters.")
      .transform(cleanString)
      .pipe(z.string().min(1).max(4000)),
    // Honeypot must remain empty; bots filling it are rejected.
    company: z.string().max(0).optional(),
    // Optional Cloudflare Turnstile token verified when TURNSTILE_SECRET_KEY is configured.
    turnstileToken: z.string().max(2048).optional(),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;

import { z } from "zod";

// Validate runtime environment variables with safe local defaults.
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url()
    .default("https://agnipaksha.space"),
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_FROM_EMAIL: z.string().email().optional(),
  CONTACT_TO_EMAIL: z.string().email().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

// Parse and cache validated env variables so missing or malformed values fail clearly.
export function getEnv(source: Record<string, string | undefined> = process.env): AppEnv {
  const normalized = {
    NODE_ENV: source.NODE_ENV || undefined,
    NEXT_PUBLIC_SITE_URL: source.NEXT_PUBLIC_SITE_URL || undefined,
    RESEND_API_KEY: source.RESEND_API_KEY || undefined,
    CONTACT_FROM_EMAIL: source.CONTACT_FROM_EMAIL || undefined,
    CONTACT_TO_EMAIL: source.CONTACT_TO_EMAIL || undefined,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: source.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined,
    TURNSTILE_SECRET_KEY: source.TURNSTILE_SECRET_KEY || undefined,
    UPSTASH_REDIS_REST_URL: source.UPSTASH_REDIS_REST_URL || undefined,
    UPSTASH_REDIS_REST_TOKEN: source.UPSTASH_REDIS_REST_TOKEN || undefined,
  };

  const parsed = envSchema.safeParse(normalized);
  if (!parsed.success) {
    const keys = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(`Invalid environment configuration: ${keys}`);
  }
  return parsed.data;
}

const OFFICIAL_SITE_URL = "https://agnipaksha.space";
const DEPRECATED_HOSTS = new Set(["teamagnipaksha.in", "www.teamagnipaksha.in"]);

// Resolve canonical site origin: use explicit NEXT_PUBLIC_SITE_URL unless it still holds the deprecated domain.
export function getSiteUrl(
  source: Record<string, string | undefined> = process.env
): string {
  if (source.NEXT_PUBLIC_SITE_URL) {
    const parsed = getEnv(source).NEXT_PUBLIC_SITE_URL;
    const host = new URL(parsed).hostname.toLowerCase();
    if (!DEPRECATED_HOSTS.has(host)) {
      return parsed.replace(/\/$/, "");
    }
  }
  return OFFICIAL_SITE_URL;
}

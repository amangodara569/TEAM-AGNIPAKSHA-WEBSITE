import { getEnv } from "../src/lib/env.ts";

const ENV_KEYS = [
  "NODE_ENV",
  "NEXT_PUBLIC_SITE_URL",
  "RESEND_API_KEY",
  "CONTACT_FROM_EMAIL",
  "CONTACT_TO_EMAIL",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "DATABASE_URL",
  "SENTRY_DSN",
] as const;

// Print OK, MISSING, or INVALID for each key without ever printing secret values.
function main() {
  for (const key of ENV_KEYS) {
    const val = process.env[key];
    console.log(`${key}: ${val && val.trim().length > 0 ? "OK" : "MISSING"}`);
  }

  try {
    getEnv();
    console.log("Schema validation: OK");
  } catch (err) {
    console.error("Schema validation: INVALID", (err as Error).message);
    process.exit(1);
  }
}

main();

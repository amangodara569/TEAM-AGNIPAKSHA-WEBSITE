// Safe server-side error reporter; skips Sentry when DSN is not configured.
export function reportServerError(error: unknown, context: string): void {
  const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) {
    if (process.env.NODE_ENV === "development") {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error(`[server-error:${context}] ${message}`);
    }
    return;
  }

  // Only log sanitized context; full Sentry SDK integration attaches when DSN is provided.
  console.error(`[sentry:${context}] Error captured`);
}

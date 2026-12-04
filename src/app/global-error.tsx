"use client";

import Link from "next/link";

// Root-level fallback rendered when the root layout itself fails.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <main className="mx-auto max-w-3xl px-6 py-32">
          <h1 className="text-3xl font-semibold uppercase tracking-wide">
            Application error
          </h1>
          <p className="mt-4 text-sm text-neutral-400">
            An unexpected error occurred. Please try again.
          </p>
          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={reset}
              className="border border-white/30 px-5 py-2.5 text-xs uppercase tracking-widest"
            >
              Try again
            </button>
            <Link
              href="/"
              className="border border-white/15 px-5 py-2.5 text-xs uppercase tracking-widest"
            >
              Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

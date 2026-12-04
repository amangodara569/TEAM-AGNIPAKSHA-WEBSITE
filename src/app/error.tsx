"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

// Safe route-level error boundary that never exposes internal stack traces.
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <Section tone="base" className="pt-40 pb-28">
        <Container className="space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            System Notice
          </span>
          <h1 className="font-display text-3xl uppercase tracking-wide text-text md:text-5xl">
            Something went wrong
          </h1>
          <p className="max-w-prose text-base text-muted">
            An unexpected error interrupted this page. You can retry or return home.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button onClick={reset} variant="secondary" size="lg">
              Try again
            </Button>
            <Button href="/" variant="ghost" size="lg">
              Back to home
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}

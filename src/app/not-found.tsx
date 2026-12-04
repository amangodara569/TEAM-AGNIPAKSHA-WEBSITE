import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

// Branded 404 fallback rendered for unknown routes.
export default function NotFound() {
  return (
    <main>
      <Section tone="base" className="pt-40 pb-28">
        <Container className="space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            404 / Trajectory Not Found
          </span>
          <h1 className="font-display text-3xl uppercase tracking-wide text-text md:text-5xl">
            Page not found
          </h1>
          <p className="max-w-prose text-base text-muted">
            The requested route does not exist or has been moved.
          </p>
          <Button href="/" variant="secondary" size="lg" arrow>
            Back to home
          </Button>
        </Container>
      </Section>
    </main>
  );
}

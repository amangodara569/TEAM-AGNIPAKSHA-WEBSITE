import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

// Shared route-level loading state while server components stream (hero-min-h prevents footer CLS)
export default function Loading() {
  return (
    <main>
      <Section tone="base" className="hero-min-h pt-28 pb-24 md:pt-40 md:pb-28">
        <Container className="space-y-4">
          <div className="h-4 w-32 animate-pulse bg-surface" />
          <div className="h-10 w-64 animate-pulse bg-surface" />
          <div className="h-24 w-full max-w-xl animate-pulse bg-surface" />
        </Container>
      </Section>
    </main>
  );
}

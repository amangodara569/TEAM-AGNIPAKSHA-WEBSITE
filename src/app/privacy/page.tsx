import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy | Team Agnipaksha",
  description:
    "How Team Agnipaksha handles contact inquiries, preferences, and anonymous section metrics.",
  alternates: { canonical: "/privacy" },
};

// Public privacy notice rendered using shared ui/ components and placeholder organization details.
export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal / Privacy"
        title="Privacy *Policy*"
        subtitle="Minimal data collection, zero third-party ad trackers, and full visitor control."
        backHref="/"
        backLabel="Back to home"
      />

      <Section tone="base" className="border-t border-border py-16 md:py-24">
        <Container className="space-y-6">
          <Card className="space-y-3">
            <h2 className="font-display text-lg uppercase tracking-wide text-text">
              Data Controller
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              This website is operated by [Company name]. For privacy or data
              requests, reach us at [Contact email].
            </p>
          </Card>

          <Card className="space-y-3">
            <h2 className="font-display text-lg uppercase tracking-wide text-text">
              What We Collect
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Contact form submissions are validated and used only to respond to
              your inquiry. This website sets no analytics or preference cookies
              and performs no visitor tracking.
            </p>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-lg uppercase tracking-wide text-text">
              Your Controls
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Animations automatically respect your device or browser reduced
              motion setting without storing any cookies.
            </p>
          </Card>
        </Container>
      </Section>
    </main>
  );
}

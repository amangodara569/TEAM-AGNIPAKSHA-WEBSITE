import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Cookie Policy | Team Agnipaksha",
  description:
    "Details of every cookie and anonymous telemetry signal used on Team Agnipaksha.",
  alternates: { canonical: "/cookies" },
};

const COOKIE_LIST = [
  {
    name: "site_consent",
    category: "Necessary",
    lifetime: "180 days",
    purpose:
      "Stores your consent choices and policy version ({ v: 1, prefs, analytics, ts }) so we do not re-ask on every visit.",
  },
  {
    name: "site_prefs",
    category: "Preferences (consent required)",
    lifetime: "365 days",
    purpose:
      "Stores animation reduction, hero slideshow autoplay, last visited section, and top 6 sections. Deleted immediately if consent is withdrawn.",
  },
  {
    name: "Auth session (future)",
    category: "Necessary",
    lifetime: "Session / 30 days",
    purpose:
      "Reserved HttpOnly session cookie for protected /admin routes only.",
  },
  {
    name: "Section analytics (cookie-less)",
    category: "Analytics (consent required)",
    lifetime: "None (no cookie)",
    purpose:
      "Sends anonymous section view and dwell totals to /api/track with no visitor ID or personal data.",
  },
] as const;

// Public cookie inventory page matching docs/COOKIES.md.
export default function CookiesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal / Cookies"
        title="Cookie *Policy*"
        subtitle="Managed by [Company name]. Questions? Write to [Contact email]."
        backHref="/"
        backLabel="Back to home"
      />

      <Section tone="base" className="border-t border-border py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {COOKIE_LIST.map((item) => (
            <Card key={item.name} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base uppercase tracking-wide text-text">
                  {item.name}
                </h2>
                <Badge tone="accent">{item.category}</Badge>
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {`Lifetime: ${item.lifetime}`}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {item.purpose}
              </p>
            </Card>
          ))}
        </Container>
      </Section>
    </main>
  );
}

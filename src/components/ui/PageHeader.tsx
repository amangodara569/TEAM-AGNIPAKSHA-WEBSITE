import { Fragment } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
}

// Splits a title on *word* markers so accented words render in italic accent color
function renderAccentTitle(title: string) {
  const parts = title.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic text-accent">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

// Shared inner-page header with optional back link, breadcrumb eyebrow, H1, and subtitle
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  backHref = "/",
  backLabel = "Back to home",
}: PageHeaderProps) {
  return (
    <Section tone="base" className="pt-24 pb-12 md:pt-44 md:pb-20">
      <Container>
        <div className="space-y-5 md:space-y-6">
          <Button variant="secondary" size="sm" href={backHref}>
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>{backLabel}</span>
          </Button>

          <p className="font-display text-xs uppercase tracking-widest text-muted">
            {eyebrow}
          </p>

          {/* Fluid clamp H1 scales smoothly from 320px phones up to desktop */}
          <h1 className="break-words font-display text-[length:var(--heading-h1)] leading-tight uppercase tracking-wide text-text">
            {renderAccentTitle(title)}
          </h1>

          {subtitle && (
            <p className="max-w-2xl text-base text-muted md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}

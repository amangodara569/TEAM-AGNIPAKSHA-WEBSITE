import { ArrowLeft } from "lucide-react";
import { BrandText } from "@/components/ui/BrandText";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { Section } from "@/components/ui/Section";
import { stripHeadingMarkup } from "@/lib/heading-scramble";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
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
            <BrandText text={eyebrow} />
          </p>

          {/* Fluid clamp H1 scales smoothly from 320px phones up to desktop */}
          <h1
            aria-label={stripHeadingMarkup(title)}
            className="break-words font-display text-[length:var(--heading-h1)] leading-tight uppercase tracking-wide text-text"
          >
            <ScrambleText title={title} immediate />
          </h1>

          {subtitle && (
            <p className="max-w-2xl text-base text-muted md:text-lg">
              <BrandText text={subtitle} />
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}

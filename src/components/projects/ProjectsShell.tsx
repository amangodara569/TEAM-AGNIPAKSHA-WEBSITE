import Link from "next/link";
import { ProjectBlueprint } from "@/components/projects/ProjectBlueprint";
import { ProjectSidebar } from "@/components/projects/ProjectSidebar";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  getProjectsByCategory,
  projectCategories,
  type ProjectCategory,
} from "@/content/projects";
import { cn } from "@/lib/utils";

// Props for the shared ProjectsShell layout
interface ProjectsShellProps {
  category: ProjectCategory;
}

// Shared shell for /projects, /projects/motors, /projects/engines, and /projects/payload
export function ProjectsShell({ category }: ProjectsShellProps) {
  const activeMeta =
    projectCategories.find((item) => item.id === category) ??
    projectCategories[0];
  const items = getProjectsByCategory(category);

  return (
    <main>
      <PageHeader
        eyebrow="Projects"
        title={activeMeta.title}
        backHref="/"
        backLabel="Back to home"
      />

      <Section tone="base" className="border-t border-border py-6">
        <Container>
          <nav
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-3"
          >
            {projectCategories.map((cat) => {
              const count = getProjectsByCategory(cat.id).length;
              const isCurrent = cat.id === category;

              return (
                <Link
                  key={cat.id}
                  href={cat.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "project-cat-tab relative inline-flex min-h-[var(--touch-target)] items-center gap-2 overflow-hidden rounded-full px-5 font-display text-xs font-semibold uppercase tracking-widest transition-all duration-200 active:scale-95",
                    isCurrent
                      ? "is-active bg-placeholder text-text"
                      : "bg-surface text-muted"
                  )}
                >
                  <span>{cat.label}</span>
                  <sup className="font-mono text-accent">{count}</sup>
                </Link>
              );
            })}
          </nav>

          {activeMeta.subtitle && (
            <p className="mt-5 max-w-3xl border-l-2 border-hero-brand pl-4 text-sm leading-relaxed text-text/90 md:text-base">
              {activeMeta.subtitle}
            </p>
          )}
        </Container>
      </Section>

      <Section tone="base" className="border-t border-border">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-3">
              <ProjectSidebar items={items} />
            </div>

            <div className="space-y-24 lg:col-span-9">
              {items.map((item) => (
                <ProjectBlueprint key={item.id} item={item} />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}

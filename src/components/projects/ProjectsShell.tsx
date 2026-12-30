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
        subtitle={activeMeta.subtitle}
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
                    "inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-display text-xs font-semibold uppercase tracking-widest transition-colors duration-200",
                    isCurrent
                      ? // Neutral border instead of orange border (was border-accent)
                        "border-text/60 bg-accent-soft text-text"
                      : "border-border text-text/85 hover:border-text/40 hover:text-text"
                  )}
                >
                  <span>{cat.label}</span>
                  <sup className="font-mono text-accent">{count}</sup>
                </Link>
              );
            })}
          </nav>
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

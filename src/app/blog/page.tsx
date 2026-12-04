import type { Metadata } from "next";
import { ArrowUp } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostBody } from "@/components/ui/PostBody";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";
import { getPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: homeContent.blog.meta.title,
  description: homeContent.blog.meta.description,
  alternates: { canonical: "/blog" },
};

// All Posts page rendering all 7 journal entries as anchor-linked sections
export default function BlogPage() {
  const { eyebrow, title, subtitle, backHref, backLabel, backToTopLabel } =
    homeContent.blog;
  const posts = getPosts();

  return (
    <main id="top">
      {posts.map((post) => (
        <JsonLd
          key={`ld-${post.slug}`}
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
          }}
        />
      ))}
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        backHref={backHref}
        backLabel={backLabel}
      />

      {posts.map((post, index) => (
        <Section
          key={post.slug}
          id={post.slug}
          tone="base"
          className="border-t border-border py-16 md:py-20"
        >
          <Container>
            <Reveal delay={0.08 * (index % 3)}>
              <article className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
                {/* Sticky metadata column on desktop, horizontal row on mobile */}
                <div className="flex flex-row flex-wrap items-center gap-4 md:sticky md:top-28 md:col-span-3 md:flex-col md:items-start md:self-start">
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {post.number}
                  </span>
                  <Badge>{post.category}</Badge>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {post.tag}
                  </span>
                </div>

                <div className="space-y-8 md:col-span-9">
                  <h2 className="font-display text-2xl leading-snug uppercase tracking-wide text-text md:text-3xl">
                    {post.title}
                  </h2>
                  <PostBody blocks={post.body} />
                </div>
              </article>
            </Reveal>
          </Container>
        </Section>
      ))}

      <Section tone="base" className="border-t border-border py-12">
        <Container className="flex justify-end">
          <Button variant="secondary" size="sm" href="#top">
            <span>{backToTopLabel}</span>
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
        </Container>
      </Section>
    </main>
  );
}

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/components/ui/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import { getPosts } from "@/content/posts";
import { cn } from "@/lib/utils";

// Maps each of the 7 posts to its 12-col desktop / 6-col tablet bento grid slot
const BENTO_SLOTS = [
  "md:col-span-6 lg:col-span-6 lg:row-span-3",
  "md:col-span-3 lg:col-span-3 lg:row-span-2",
  "md:col-span-3 lg:col-span-3 lg:row-span-2",
  "md:col-span-6 lg:col-span-6 lg:row-span-1",
  "md:col-span-6 lg:col-span-4 lg:row-span-2",
  "md:col-span-6 lg:col-span-4 lg:row-span-2",
  "md:col-span-6 lg:col-span-4 lg:row-span-2",
] as const;

// Home Journal section displaying 7 post cards in a responsive bento grid
export function Journal() {
  const { eyebrow, title, allPostsLabel, allPostsHref } = homeContent.journal;
  const posts = getPosts();

  return (
    <Section id="journal" tone="base" belowFold>
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              className="mb-0 flex-1"
            />
            <Button variant="link" href={allPostsHref} arrow className="mb-2">
              {allPostsLabel}
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 md:mt-14 md:grid-cols-6 lg:grid-cols-12">
          {posts.map((post, index) => {
            const layout =
              index === 0 ? "featured" : index === 3 ? "wide" : "default";

            return (
              <Reveal
                key={post.slug}
                delay={0.08 * index}
                className={cn(BENTO_SLOTS[index] ?? "lg:col-span-4")}
              >
                {/* Each card links to its section on the /blog page */}
                <PostCard
                  post={post}
                  layout={layout}
                  href={`${allPostsHref}#${post.slug}`}
                />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

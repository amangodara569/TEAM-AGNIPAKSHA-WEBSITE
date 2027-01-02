import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Stat } from "@/components/ui/Stat";
import type { Post } from "@/content/posts";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  layout?: "featured" | "wide" | "default";
  href: string;
  className?: string;
}

// Shared post card reused by Home Journal and future listing views
export function PostCard({
  post,
  layout = "default",
  href,
  className,
}: PostCardProps) {
  const isFeatured = layout === "featured";
  const isWide = layout === "wide";

  return (
    <Link href={href} className={cn("group block h-full", className)}>
      <Card
        variant="interactive"
        className={cn(
          "relative flex h-full flex-col justify-between overflow-hidden",
          isWide && "md:flex-row md:items-center md:gap-6"
        )}
      >
        {isFeatured && post.imageLabel && (
          <div className="hover-zoom-target absolute inset-0 z-0 opacity-35">
            <ImagePlaceholder
              label={post.imageLabel}
              sizes="(max-width: 768px) 100vw, 50vw"
              fill
              className="border-0 rounded-none"
            />
          </div>
        )}

        {!isFeatured && post.imageLabel && (
          <div
            className={cn(
              "hover-zoom-target mb-4 overflow-hidden rounded-md",
              isWide && "md:order-2 md:mb-0 md:w-1/3 md:shrink-0"
            )}
          >
            <ImagePlaceholder
              label={post.imageLabel}
              aspectRatio="16 / 9"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        )}

        <div className="relative z-10 flex flex-1 flex-col justify-end">
          <Badge>
            <span>{post.category}</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-muted"
            />
            <span>{post.tag}</span>
          </Badge>

          <h3
            className={cn(
              "mt-3 font-display uppercase tracking-wide text-text",
              isFeatured
                ? "text-xl leading-snug md:text-2xl"
                : "text-sm leading-relaxed"
            )}
          >
            {post.title}
          </h3>

          {!isWide && (
            <p className="mt-2 max-w-prose text-sm text-muted">
              {post.excerpt}
            </p>
          )}

          {post.stats && post.stats.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-8">
              {post.stats.map((stat) => (
                <Stat
                  key={stat.label}
                  value={stat.value}
                  unit={stat.unit}
                  label={stat.label}
                />
              ))}
            </div>
          )}

          {!isWide && (
            <span className="mt-4 inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-muted transition-colors group-hover:text-accent">
              <span>Read</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}

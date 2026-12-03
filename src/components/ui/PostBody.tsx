import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Stat } from "@/components/ui/Stat";
import type { PostBlock } from "@/content/posts";

interface PostBodyProps {
  blocks: readonly PostBlock[];
}

// Shared renderer for structured post body blocks using theme typography tokens
export function PostBody({ blocks }: PostBodyProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={index}
              className="max-w-prose text-base leading-relaxed text-text/85 md:text-lg"
            >
              {block.text}
            </p>
          );
        }

        if (block.type === "heading") {
          return (
            <h3
              key={index}
              className="pt-2 font-display text-lg uppercase tracking-wide text-text md:text-xl"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={index} className="pt-2">
              <ImagePlaceholder
                label={block.label}
                aspectRatio={block.aspectRatio ?? "16 / 9"}
              />
              {block.caption && (
                <figcaption className="mt-3 font-mono text-xs uppercase tracking-widest text-muted">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.type === "stats") {
          return (
            <div
              key={index}
              className="flex flex-wrap gap-8 border-y border-border py-5"
            >
              {block.items.map((stat) => (
                <Stat
                  key={stat.label}
                  value={stat.value}
                  unit={stat.unit}
                  label={stat.label}
                />
              ))}
            </div>
          );
        }

        if (block.type === "list") {
          return (
            <ul
              key={index}
              className="list-disc space-y-2 pl-5 text-base text-muted"
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return (
          <blockquote
            key={index}
            className="border-l-2 border-accent pl-4 text-base italic text-text/90"
          >
            <p>{block.text}</p>
            {block.attribution && (
              <footer className="mt-2 font-mono text-xs not-italic uppercase tracking-widest text-muted">
                {block.attribution}
              </footer>
            )}
          </blockquote>
        );
      })}
    </div>
  );
}

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface NumberedItemProps {
  number: string;
  title: string;
  body: string;
  className?: string;
}

// Shared numbered block card used for sponsor benefits and outreach items
export function NumberedItem({
  number,
  title,
  body,
  className,
}: NumberedItemProps) {
  return (
    <Card variant="interactive" className={cn("h-full space-y-3", className)}>
      <span className="block font-mono text-xs tracking-widest text-accent">
        {number}
      </span>
      <h3 className="font-display text-sm uppercase tracking-wide text-text">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
    </Card>
  );
}

import { cn } from "@/lib/utils";

interface StatProps {
  value: string;
  unit?: string;
  label: string;
  className?: string;
}

// Shared metric display for numbers, units, and short captions
export function Stat({ value, unit, label, className }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-display text-2xl leading-none text-text md:text-3xl">
        {value}
      </span>
      <span className="font-mono text-xs uppercase tracking-widest text-muted">
        {unit ? `${unit} ${label}` : label}
      </span>
    </div>
  );
}

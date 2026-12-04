import type { ReactNode } from "react";
import { FormMessage } from "@/components/ui/FormMessage";
import { cn } from "@/lib/utils";

// Shared form field wrapper pairing label, control slot, and accessible error message.
export function FormField({
  htmlFor,
  label,
  errorId,
  error,
  children,
  className,
}: {
  htmlFor: string;
  label: string;
  errorId?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="font-display text-xs uppercase tracking-widest text-muted"
      >
        {label}
      </label>
      {children}
      <FormMessage id={errorId}>{error}</FormMessage>
    </div>
  );
}

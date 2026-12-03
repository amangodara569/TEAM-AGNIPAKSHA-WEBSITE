import { cn } from "@/lib/utils";

interface TextareaProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  error?: string;
  className?: string;
}

// Shared underline textarea with visible label and accessible error message
export function Textarea({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  rows = 4,
  error,
  className,
}: TextareaProps) {
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="font-display text-xs uppercase tracking-widest text-muted"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="w-full resize-y rounded-none border-0 border-b border-border bg-transparent pt-2 pb-3 text-base text-text placeholder:text-muted/60 transition-colors duration-200 focus:border-text focus:outline-none"
      />
      {error && (
        <p id={errorId} role="alert" className="text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

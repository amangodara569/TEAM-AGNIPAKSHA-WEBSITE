import { cn } from "@/lib/utils";

interface InputProps {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "search" | "url" | "numeric" | "decimal";
  enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send";
  required?: boolean;
  error?: string;
  className?: string;
}

// Shared underline text input with mobile keyboard hints, >=16px text, and accessible errors
export function Input({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  inputMode,
  enterKeyHint,
  required = false,
  error,
  className,
}: InputProps) {
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="font-display text-xs uppercase tracking-widest text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        enterKeyHint={enterKeyHint}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        // Keep font-size >= 16px (text-base) so iOS Safari does not auto-zoom, and add scroll margin for soft keyboard
        className="min-h-[var(--touch-target)] w-full scroll-mb-24 rounded-none border-0 border-b border-border bg-transparent pt-2 pb-3 text-base text-text placeholder:text-muted/60 transition-colors duration-200 focus:border-text focus:outline-none"
      />
      {error && (
        <p id={errorId} role="alert" className="text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

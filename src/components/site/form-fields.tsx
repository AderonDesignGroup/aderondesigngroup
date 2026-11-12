import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fieldCls =
  "block w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-[0.95rem] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-ring/25 aria-[invalid=true]:border-destructive";

export function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean | undefined;
  error?: string | undefined;
  hint?: string | undefined;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label} {required && <span className="text-royal" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

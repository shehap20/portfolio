import * as React from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  hint,
  error,
  required,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-text-muted"
      >
        <span>{label}</span>
        {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {hint && !error && (
        <span className="text-[11px] text-text-muted">{hint}</span>
      )}
      {error && (
        <span role="alert" className="font-mono text-[11px] text-accent">
          {error}
        </span>
      )}
    </div>
  );
}

export const adminInputClass =
  "w-full rounded-sm border border-border-subtle bg-bg-primary px-3 py-2 text-sm text-text-heading placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

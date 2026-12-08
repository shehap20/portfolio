import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "outline" | "muted";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-bg-elevated text-text-body border-border-subtle",
  accent:
    "bg-accent/10 text-accent border-accent/35",
  outline:
    "bg-transparent text-text-muted border-border-subtle",
  muted:
    "bg-bg-surface text-text-muted border-border-subtle/70",
};

/**
 * Monospace technical badge for CAD categories, tools, and status tags.
 */
export function Badge({
  variant = "default",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "accent" ? "bg-accent" : "bg-text-muted"
          )}
        />
      )}
      {children}
    </span>
  );
}

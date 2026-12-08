import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
}

/**
 * Consistent section header with JetBrains Mono technical eyebrow,
 * red precision accent bar, and clear typographic hierarchy.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCenter ? "items-center text-center mx-auto max-w-2xl" : "items-start text-start",
        className
      )}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest uppercase text-text-muted">
          <span aria-hidden="true" className="h-[2px] w-5 bg-accent" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-text-heading sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

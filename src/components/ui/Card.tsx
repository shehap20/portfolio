import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  corners?: boolean;
}

/**
 * Engineering-styled surface card with 1px borders, optional red hover glow,
 * and optional CAD corner registration marks.
 */
export function Card({
  interactive = false,
  corners = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-sm border border-border-subtle bg-bg-surface p-6",
        interactive && "hover-red-glow",
        className
      )}
      {...props}
    >
      {corners && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 start-0 h-2 w-2 border-t border-s border-accent/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 end-0 h-2 w-2 border-t border-e border-accent/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 start-0 h-2 w-2 border-b border-s border-accent/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 end-0 h-2 w-2 border-b border-e border-accent/60"
          />
        </>
      )}
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex flex-col gap-1.5", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-tight text-text-heading",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-text-muted", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-sm text-text-body", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-5 flex items-center gap-3 border-t border-border-subtle/70 pt-4",
        className
      )}
      {...props}
    />
  );
}

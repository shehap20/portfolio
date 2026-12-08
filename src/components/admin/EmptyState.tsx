import * as React from "react";
import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-border-subtle bg-bg-elevated text-text-muted">
          {icon ?? <Inbox className="h-5 w-5" aria-hidden="true" />}
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-text-heading">{title}</h3>
          <p className="max-w-sm text-xs text-text-muted">{description}</p>
        </div>
        {action && <div className="pt-2">{action}</div>}
      </CardContent>
    </Card>
  );
}

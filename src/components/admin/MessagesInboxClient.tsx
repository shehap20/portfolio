"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen, Reply, Search, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { EmptyState } from "@/components/admin/EmptyState";
import { useToast } from "@/components/admin/ToastProvider";
import {
  deleteMessageAction,
  toggleMessageReadAction,
} from "@/app/actions/admin";
import type { MessageRow } from "@/types/database";
import { cn } from "@/lib/utils";

export function MessagesInboxClient({
  initialMessages,
}: {
  initialMessages: MessageRow[];
}) {
  const router = useRouter();
  const toast = useToast();
  const [messages, setMessages] = React.useState(initialMessages);
  const [selectedId, setSelectedId] = React.useState<string | null>(
    initialMessages[0]?.id ?? null
  );
  const [query, setQuery] = React.useState("");
  const [unreadOnly, setUnreadOnly] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<MessageRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const filtered = React.useMemo(() => {
    return messages.filter((m) => {
      if (unreadOnly && m.is_read) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q)
      );
    });
  }, [messages, query, unreadOnly]);

  const activeMessage =
    messages.find((m) => m.id === selectedId) ?? filtered[0] ?? null;

  const handleSelect = async (msg: MessageRow) => {
    setSelectedId(msg.id);
    if (!msg.is_read) {
      const res = await toggleMessageReadAction(msg.id, true);
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
        );
        router.refresh();
      }
    }
  };

  const handleToggleRead = async (msg: MessageRow) => {
    const next = !msg.is_read;
    const res = await toggleMessageReadAction(msg.id, next);
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: next } : m))
      );
      toast.success(next ? "Marked as read." : "Marked as unread.");
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteMessageAction(deleteTarget.id);
    setDeleting(false);

    if (res.ok) {
      const remaining = messages.filter((m) => m.id !== deleteTarget.id);
      setMessages(remaining);
      if (selectedId === deleteTarget.id) {
        setSelectedId(remaining[0]?.id ?? null);
      }
      toast.success("Message deleted.");
      setDeleteTarget(null);
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-heading">
            Messages Inbox
          </h1>
          <p className="font-mono text-xs text-text-muted">
            Inquiries submitted via the portfolio contact form.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sender or subject..."
            className="w-full rounded-sm border border-border-subtle bg-bg-surface py-2 ps-9 pe-3 text-sm text-text-heading placeholder:text-text-muted/70 focus:border-accent focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => setUnreadOnly((u) => !u)}
          className={cn(
            "rounded-sm border px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
            unreadOnly
              ? "border-accent bg-accent text-white"
              : "border-border-subtle bg-bg-surface text-text-muted hover:text-text-heading"
          )}
        >
          Unread Only
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No messages found"
          description="Your inbox is clear or no messages match the current filter."
          icon={<Mail className="h-5 w-5" />}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Inbox List */}
          <div className="flex flex-col gap-2 lg:col-span-5">
            {filtered.map((msg) => {
              const isSelected = activeMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelect(msg)}
                  className={cn(
                    "w-full rounded-sm border p-4 text-start transition-colors cursor-pointer",
                    isSelected
                      ? "border-accent bg-bg-surface"
                      : "border-border-subtle bg-bg-surface/60 hover:border-text-muted/50",
                    !msg.is_read && "border-s-2 border-s-accent"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-text-heading">
                      {msg.name}
                    </span>
                    {!msg.is_read && <Badge variant="accent">Unread</Badge>}
                  </div>
                  <p className="mt-1 truncate text-xs font-medium text-text-body">
                    {msg.subject}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-text-muted">
                    {new Date(msg.created_at).toLocaleString()}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Message View */}
          {activeMessage && (
            <Card className="lg:col-span-7">
              <CardHeader className="border-b border-border-subtle pb-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle>{activeMessage.subject}</CardTitle>
                    <p className="mt-1 font-mono text-xs text-text-muted">
                      From: {activeMessage.name} &lt;{activeMessage.email}&gt;
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                      {new Date(activeMessage.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${activeMessage.email}?subject=${encodeURIComponent(
                        `Re: ${activeMessage.subject}`
                      )}`}
                      className={buttonVariants({ variant: "primary", size: "sm" })}
                    >
                      <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reply</span>
                    </a>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleToggleRead(activeMessage)}
                      leftIcon={<MailOpen className="h-3.5 w-3.5" />}
                    >
                      {activeMessage.is_read ? "Mark Unread" : "Mark Read"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteTarget(activeMessage)}
                      leftIcon={<Trash2 className="h-3.5 w-3.5 text-accent" />}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-body">
                  {activeMessage.message}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message"
        description={`Delete the message from "${deleteTarget?.name}"? This cannot be undone.`}
        isLoading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

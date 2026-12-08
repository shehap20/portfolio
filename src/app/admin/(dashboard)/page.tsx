import Link from "next/link";
import { Box, Mail, Plus, Wrench } from "lucide-react";
import { requireAdmin } from "@/lib/auth/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });

  const [projectsRes, toolsRes, unreadRes, recentMsgsRes, recentProjectsRes] =
    await Promise.all([
      adminClient.from("projects").select("id, status"),
      adminClient.from("tools").select("id", { count: "exact", head: true }),
      adminClient
        .from("messages")
        .select("id", { count: "exact", head: true })
        .eq("is_read", false),
      adminClient
        .from("messages")
        .select("id, name, subject, is_read, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
      adminClient
        .from("projects")
        .select("id, title_en, status, updated_at")
        .order("updated_at", { ascending: false })
        .limit(5),
    ]);

  const allProjects = projectsRes.data ?? [];
  const publishedCount = allProjects.filter((p) => p.status === "published").length;
  const draftCount = allProjects.length - publishedCount;
  const toolsCount = toolsRes.count ?? 0;
  const unreadCount = unreadRes.count ?? 0;

  return (
    <div className="flex flex-col gap-8">
      {/* Header + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-heading">
            Dashboard Overview
          </h1>
          <p className="font-mono text-xs text-text-muted">
            Portfolio status, recent inquiries, and project activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/projects/new"
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Project</span>
          </Link>
          <Link
            href="/admin/tools"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Tool</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card corners>
          <CardContent className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Projects
              </span>
              <span className="font-mono text-3xl font-bold text-text-heading">
                {allProjects.length}
              </span>
              <span className="font-mono text-[11px] text-text-muted">
                {publishedCount} published · {draftCount} draft
              </span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
              <Box className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card corners>
          <CardContent className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Tools
              </span>
              <span className="font-mono text-3xl font-bold text-text-heading">
                {toolsCount}
              </span>
              <span className="font-mono text-[11px] text-text-muted">
                Engineering stack items
              </span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-bg-elevated text-accent">
              <Wrench className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card corners>
          <CardContent className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Unread Messages
              </span>
              <span className="font-mono text-3xl font-bold text-accent">
                {unreadCount}
              </span>
              <span className="font-mono text-[11px] text-text-muted">
                Inbox notifications
              </span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
              <Mail className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Messages</CardTitle>
            <Link
              href="/admin/messages"
              className="font-mono text-xs text-accent hover:underline"
            >
              View All
            </Link>
          </CardHeader>
          <CardContent>
            {(recentMsgsRes.data ?? []).length === 0 ? (
              <p className="font-mono text-xs text-text-muted">No messages yet.</p>
            ) : (
              <ul className="divide-y divide-border-subtle/70">
                {(recentMsgsRes.data ?? []).map((msg) => (
                  <li key={msg.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-text-heading">
                        {msg.subject}
                      </p>
                      <p className="truncate text-xs text-text-muted">
                        {msg.name} · {new Date(msg.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    {!msg.is_read && <Badge variant="accent">Unread</Badge>}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Recently Updated Projects</CardTitle>
            <Link
              href="/admin/projects"
              className="font-mono text-xs text-accent hover:underline"
            >
              Manage
            </Link>
          </CardHeader>
          <CardContent>
            {(recentProjectsRes.data ?? []).length === 0 ? (
              <p className="font-mono text-xs text-text-muted">No projects yet.</p>
            ) : (
              <ul className="divide-y divide-border-subtle/70">
                {(recentProjectsRes.data ?? []).map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                    <Link
                      href={`/admin/projects/${p.id}`}
                      className="min-w-0 flex-1 hover:text-accent transition-colors"
                    >
                      <p className="truncate text-sm font-medium text-text-heading">
                        {p.title_en}
                      </p>
                      <p className="font-mono text-[11px] text-text-muted">
                        Updated {new Date(p.updated_at).toLocaleDateString()}
                      </p>
                    </Link>
                    <Badge variant={p.status === "published" ? "accent" : "outline"}>
                      {p.status}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

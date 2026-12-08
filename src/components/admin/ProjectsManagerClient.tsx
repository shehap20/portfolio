"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Edit3, Plus, Star, Trash2 } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";
import {
  deleteProjectAction,
  toggleProjectFeaturedAction,
  toggleProjectStatusAction,
} from "@/app/actions/admin";
import type { CategoryRow, ProjectRow } from "@/types/database";
import { cn } from "@/lib/utils";

interface ProjectsManagerClientProps {
  initialProjects: ProjectRow[];
  categories: CategoryRow[];
}

export function ProjectsManagerClient({
  initialProjects,
  categories,
}: ProjectsManagerClientProps) {
  const toast = useToast();
  const [projects, setProjects] = React.useState(initialProjects);
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all");
  const [deleteTarget, setDeleteTarget] = React.useState<ProjectRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const catMap = React.useMemo(
    () => new Map(categories.map((c) => [c.id, c.name_en])),
    [categories]
  );

  const filteredData = React.useMemo(() => {
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (categoryFilter !== "all" && p.category_id !== categoryFilter) return false;
      return true;
    });
  }, [projects, statusFilter, categoryFilter]);

  const handleToggleStatus = async (row: ProjectRow) => {
    const next = row.status === "published" ? "draft" : "published";
    const res = await toggleProjectStatusAction(row.id, next);
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) => (p.id === row.id ? { ...p, status: next } : p))
      );
      toast.success(`Marked "${row.title_en}" as ${next}.`);
    } else {
      toast.error(res.error);
    }
  };

  const handleToggleFeatured = async (row: ProjectRow) => {
    const next = !row.featured;
    const res = await toggleProjectFeaturedAction(row.id, next);
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) => (p.id === row.id ? { ...p, featured: next } : p))
      );
      toast.success(next ? "Added to featured." : "Removed from featured.");
    } else {
      toast.error(res.error);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteProjectAction(deleteTarget.id);
    setDeleting(false);

    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      toast.success(`Deleted "${deleteTarget.title_en}".`);
      setDeleteTarget(null);
    } else {
      toast.error(res.error);
    }
  };

  const columns: DataTableColumn<ProjectRow>[] = [
    {
      key: "project",
      header: "Project",
      sortable: true,
      sortValue: (r) => r.title_en,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-sm border border-border-subtle bg-bg-elevated">
            <Image
              src={row.thumbnail_url || "/projects/wishbone.svg"}
              alt={row.title_en}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-text-heading">{row.title_en}</p>
            <p className="truncate font-mono text-[11px] text-text-muted">/{row.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      sortable: true,
      sortValue: (r) => (r.category_id ? catMap.get(r.category_id) ?? "" : ""),
      render: (row) => (
        <span className="font-mono text-xs text-text-muted">
          {row.category_id ? catMap.get(row.category_id) ?? "—" : "—"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(row)}
          className="cursor-pointer"
          title="Toggle publish status"
        >
          <Badge variant={row.status === "published" ? "accent" : "outline"} dot>
            {row.status}
          </Badge>
        </button>
      ),
    },
    {
      key: "featured",
      header: "Featured",
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleFeatured(row)}
          aria-label="Toggle featured"
          className="cursor-pointer text-text-muted hover:text-accent"
        >
          <Star
            className={cn(
              "h-4 w-4",
              row.featured && "fill-accent text-accent"
            )}
          />
        </button>
      ),
    },
    {
      key: "updated",
      header: "Updated",
      sortable: true,
      sortValue: (r) => new Date(r.updated_at).getTime(),
      render: (row) => (
        <span className="font-mono text-xs text-text-muted">
          {new Date(row.updated_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-end",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/admin/projects/${row.id}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border-subtle bg-bg-primary text-text-body hover:border-accent/60 hover:text-accent"
            aria-label={`Edit ${row.title_en}`}
          >
            <Edit3 className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border-subtle bg-bg-primary text-text-muted hover:border-accent/60 hover:text-accent cursor-pointer"
            aria-label={`Delete ${row.title_en}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-heading">
            Projects Manager
          </h1>
          <p className="font-mono text-xs text-text-muted">
            Create, edit, publish, and organize CAD portfolio projects.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className={buttonVariants({ variant: "primary", size: "sm" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Project</span>
        </Link>
      </div>

      <DataTable
        data={filteredData}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by title or slug..."
        searchFilter={(r, q) =>
          r.title_en.toLowerCase().includes(q) ||
          r.title_ar.toLowerCase().includes(q) ||
          r.slug.toLowerCase().includes(q)
        }
        toolbarExtra={
          <>
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-sm border border-border-subtle bg-bg-surface px-3 py-2 font-mono text-xs text-text-heading focus:border-accent focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-sm border border-border-subtle bg-bg-surface px-3 py-2 font-mono text-xs text-text-heading focus:border-accent focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name_en}
                </option>
              ))}
            </select>
          </>
        }
        mobileCardRender={(row) => (
          <Card className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-text-heading">{row.title_en}</p>
                <p className="font-mono text-[11px] text-text-muted">/{row.slug}</p>
              </div>
              <Badge variant={row.status === "published" ? "accent" : "outline"}>
                {row.status}
              </Badge>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-xs text-text-muted">
                {row.category_id ? catMap.get(row.category_id) ?? "—" : "—"}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/projects/${row.id}`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(row)}
                  className="text-xs font-mono text-accent cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </Card>
        )}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Are you sure you want to delete "${deleteTarget?.title_en}"? This will also remove its uploaded storage files.`}
        isLoading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

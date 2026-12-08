"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Edit3, GripVertical, Plus, Trash2, Wrench, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FormField, adminInputClass } from "@/components/admin/FormField";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { EmptyState } from "@/components/admin/EmptyState";
import { useToast } from "@/components/admin/ToastProvider";
import {
  deleteToolAction,
  reorderToolsAction,
  saveToolAction,
} from "@/app/actions/admin";
import type { ToolRow } from "@/types/database";

const LEVEL_MAP: Record<string, string> = {
  Beginner: "مبتدئ",
  Intermediate: "متوسط",
  Advanced: "متقدم",
  Primary: "أساسي",
};

export function ToolsManagerClient({ initialTools }: { initialTools: ToolRow[] }) {
  const router = useRouter();
  const toast = useToast();
  const [tools, setTools] = React.useState(initialTools);
  const [dragIdx, setDragIdx] = React.useState<number | null>(null);

  // Dialog state
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<ToolRow | null>(null);
  const [name, setName] = React.useState("");
  const [catEn, setCatEn] = React.useState("");
  const [catAr, setCatAr] = React.useState("");
  const [iconUrl, setIconUrl] = React.useState("solidworks");
  const [level, setLevel] = React.useState(80);
  const [levelLabel, setLevelLabel] = React.useState("Intermediate");
  const [saving, setSaving] = React.useState(false);

  // Delete state
  const [deleteTarget, setDeleteTarget] = React.useState<ToolRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCatEn("");
    setCatAr("");
    setIconUrl("solidworks");
    setLevel(75);
    setLevelLabel("Intermediate");
    setDialogOpen(true);
  };

  const openEdit = (tool: ToolRow) => {
    setEditing(tool);
    setName(tool.name);
    setCatEn(tool.category_en);
    setCatAr(tool.category_ar);
    setIconUrl(tool.icon_url);
    setLevel(tool.level);
    setLevelLabel(tool.level_label);
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const res = await saveToolAction({
      id: editing?.id,
      name,
      category_en: catEn,
      category_ar: catAr,
      icon_url: iconUrl,
      level: Number(level),
      level_label: levelLabel,
      level_label_ar: LEVEL_MAP[levelLabel] ?? levelLabel,
      sort_order: editing?.sort_order ?? tools.length + 1,
    });

    setSaving(false);
    if (res.ok) {
      toast.success(editing ? "Tool updated." : "Tool added.");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteToolAction(deleteTarget.id);
    setDeleting(false);

    if (res.ok) {
      setTools((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      toast.success(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  const handleDrop = async (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const next = [...tools];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    setTools(next);
    setDragIdx(null);

    await reorderToolsAction(next.map((t) => t.id));
    toast.success("Tool order updated.");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-heading">
            Tools Manager
          </h1>
          <p className="font-mono text-xs text-text-muted">
            Drag to reorder. Manage CAD software and autotronics tools.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={openCreate}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Add Tool
        </Button>
      </div>

      {tools.length === 0 ? (
        <EmptyState
          title="No tools yet"
          description="Add your first engineering tool such as SolidWorks or AutoCAD."
          icon={<Wrench className="h-5 w-5" />}
          action={
            <Button variant="primary" size="sm" onClick={openCreate}>
              Add Tool
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {tools.map((tool, idx) => {
            const isUrl = tool.icon_url.startsWith("http") || tool.icon_url.startsWith("/");
            return (
              <div
                key={tool.id}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(idx)}
              >
                <Card className="p-4">
                  <CardContent className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-4 w-4 cursor-grab text-text-muted" />
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border-subtle bg-bg-elevated">
                        {isUrl ? (
                          <Image
                            src={tool.icon_url}
                            alt={tool.name}
                            fill
                            sizes="40px"
                            className="object-contain p-1.5"
                          />
                        ) : (
                          <Wrench className="h-4 w-4 text-accent" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-text-heading">{tool.name}</h3>
                          <Badge variant={tool.level >= 85 ? "accent" : "outline"}>
                            {tool.level_label} ({tool.level}%)
                          </Badge>
                        </div>
                        <p className="text-xs text-text-muted">{tool.category_en}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(tool)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border-subtle bg-bg-primary text-text-body hover:border-accent/60 hover:text-accent cursor-pointer"
                        aria-label={`Edit ${tool.name}`}
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(tool)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border-subtle bg-bg-primary text-text-muted hover:border-accent/60 hover:text-accent cursor-pointer"
                        aria-label={`Delete ${tool.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Dialog */}
      {dialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-sm border border-border-subtle bg-bg-surface p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-heading">
                {editing ? `Edit ${editing.name}` : "Add Tool"}
              </h2>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="text-text-muted hover:text-text-heading cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <FormField label="Tool Name" htmlFor="t-name" required>
                <input
                  id="t-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>

              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Category (EN)" htmlFor="t-cat-en">
                  <input
                    id="t-cat-en"
                    value={catEn}
                    onChange={(e) => setCatEn(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Category (AR)" htmlFor="t-cat-ar">
                  <input
                    id="t-cat-ar"
                    dir="rtl"
                    value={catAr}
                    onChange={(e) => setCatAr(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Level (0–100)" htmlFor="t-lvl">
                  <input
                    id="t-lvl"
                    type="number"
                    min={0}
                    max={100}
                    value={level}
                    onChange={(e) => setLevel(Number(e.target.value))}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Level Label" htmlFor="t-lbl">
                  <select
                    id="t-lbl"
                    value={levelLabel}
                    onChange={(e) => setLevelLabel(e.target.value)}
                    className={adminInputClass}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Primary">Primary</option>
                  </select>
                </FormField>
              </div>

              <FormField label="Icon Key or Uploaded Logo URL" htmlFor="t-icon">
                <input
                  id="t-icon"
                  value={iconUrl}
                  onChange={(e) => setIconUrl(e.target.value)}
                  placeholder="solidworks | vba | autocad | matlab | arduino | https://..."
                  className={adminInputClass}
                />
              </FormField>

              <ImageUploader
                bucket="site-assets"
                folder="tools"
                label="Or upload tool logo"
                onUploaded={({ thumbnailUrl, url }) => setIconUrl(thumbnailUrl || url)}
                onError={(msg) => toast.error(msg)}
              />

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" isLoading={saving}>
                  {saving ? "Saving..." : "Save Tool"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Tool"
        description={`Delete "${deleteTarget?.name}" from your tools list?`}
        isLoading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

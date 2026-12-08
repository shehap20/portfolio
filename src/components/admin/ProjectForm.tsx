"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, GripVertical, Plus, Save, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FormField, adminInputClass } from "@/components/admin/FormField";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useToast } from "@/components/admin/ToastProvider";
import { saveProjectAction } from "@/app/actions/admin";
import type {
  CategoryRow,
  ProjectImageRow,
  ProjectRow,
  ProjectSpecRow,
  ToolRow,
} from "@/types/database";
import { cn } from "@/lib/utils";

interface GalleryDraft {
  url: string;
  alt_en: string;
  alt_ar: string;
}

interface ProjectFormProps {
  project?: ProjectRow | null;
  initialImages?: ProjectImageRow[];
  categories: CategoryRow[];
  tools: ToolRow[];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProjectForm({
  project,
  initialImages = [],
  categories,
  tools,
}: ProjectFormProps) {
  const router = useRouter();
  const toast = useToast();
  const isEdit = Boolean(project?.id);

  const [titleEn, setTitleEn] = React.useState(project?.title_en ?? "");
  const [titleAr, setTitleAr] = React.useState(project?.title_ar ?? "");
  const [slug, setSlug] = React.useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = React.useState(isEdit);
  const [summaryEn, setSummaryEn] = React.useState(project?.summary_en ?? "");
  const [summaryAr, setSummaryAr] = React.useState(project?.summary_ar ?? "");
  const [summaryTab, setSummaryTab] = React.useState<"write" | "preview">("write");
  const [categoryId, setCategoryId] = React.useState<string>(
    project?.category_id ?? categories[0]?.id ?? ""
  );
  const [tagsText, setTagsText] = React.useState((project?.tags ?? []).join(", "));
  const [selectedTools, setSelectedTools] = React.useState<string[]>(
    project?.tools ?? []
  );
  const [specs, setSpecs] = React.useState<ProjectSpecRow[]>(
    project?.specs ?? []
  );
  const [thumbnailUrl, setThumbnailUrl] = React.useState(
    project?.thumbnail_url ?? ""
  );
  const [modelUrl, setModelUrl] = React.useState(project?.model_url ?? "");
  const [images, setImages] = React.useState<GalleryDraft[]>(
    initialImages.map((img) => ({
      url: img.url,
      alt_en: img.alt_en,
      alt_ar: img.alt_ar,
    }))
  );
  const [status, setStatus] = React.useState<"draft" | "published">(
    project?.status ?? "draft"
  );
  const [featured, setFeatured] = React.useState(project?.featured ?? false);
  const [sortOrder, setSortOrder] = React.useState(project?.sort_order ?? 0);

  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [dragIndex, setDragIndex] = React.useState<number | null>(null);

  // Warn on unsaved changes
  React.useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const markDirty = () => setDirty(true);

  const handleTitleEnChange = (val: string) => {
    setTitleEn(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
    markDirty();
  };

  const toggleTool = (toolName: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolName)
        ? prev.filter((t) => t !== toolName)
        : [...prev, toolName]
    );
    markDirty();
  };

  const addSpecRow = () => {
    if (specs.length >= 6) return;
    setSpecs((prev) => [
      ...prev,
      { label_en: "", label_ar: "", value_en: "", value_ar: "" },
    ]);
    markDirty();
  };

  const updateSpec = (
    idx: number,
    field: keyof ProjectSpecRow,
    val: string
  ) => {
    setSpecs((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: val } : row))
    );
    markDirty();
  };

  const removeSpec = (idx: number) => {
    setSpecs((prev) => prev.filter((_, i) => i !== idx));
    markDirty();
  };

  const handleDropImage = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx) return;
    setImages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
    setDragIndex(null);
    markDirty();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const cleanSpecs = specs.filter(
      (s) => s.label_en.trim() && s.value_en.trim()
    );

    const res = await saveProjectAction({
      id: project?.id,
      title_en: titleEn,
      title_ar: titleAr,
      slug,
      summary_en: summaryEn,
      summary_ar: summaryAr,
      category_id: categoryId || null,
      tags,
      tools: selectedTools,
      specs: cleanSpecs,
      thumbnail_url: thumbnailUrl || images[0]?.url || "/projects/wishbone.svg",
      model_url: modelUrl || null,
      featured,
      status,
      sort_order: Number(sortOrder) || 0,
      images: images.map((img, idx) => ({
        ...img,
        sort_order: idx + 1,
      })),
    });

    setSaving(false);

    if (res.ok) {
      setDirty(false);
      toast.success(isEdit ? "Project updated." : "Project created.");
      router.push("/admin/projects");
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-surface text-text-muted hover:text-accent"
            aria-label="Back to projects"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text-heading">
              {isEdit ? `Edit: ${project?.title_en}` : "New Project"}
            </h1>
            <p className="font-mono text-xs text-text-muted">
              Bilingual CAD project details, gallery, and specs.
            </p>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          isLoading={saving}
          leftIcon={<Save className="h-4 w-4" />}
        >
          {saving ? "Saving..." : "Save Project"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Column */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Core Details</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Title (EN)" htmlFor="p-title-en" required>
                  <input
                    id="p-title-en"
                    required
                    value={titleEn}
                    onChange={(e) => handleTitleEnChange(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Title (AR)" htmlFor="p-title-ar" required>
                  <input
                    id="p-title-ar"
                    dir="rtl"
                    required
                    value={titleAr}
                    onChange={(e) => {
                      setTitleAr(e.target.value);
                      markDirty();
                    }}
                    className={adminInputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Slug" htmlFor="p-slug" required>
                  <input
                    id="p-slug"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugify(e.target.value));
                      markDirty();
                    }}
                    className={cn(adminInputClass, "font-mono")}
                  />
                </FormField>
                <FormField label="Category" htmlFor="p-cat">
                  <select
                    id="p-cat"
                    value={categoryId}
                    onChange={(e) => {
                      setCategoryId(e.target.value);
                      markDirty();
                    }}
                    className={adminInputClass}
                  >
                    <option value="">Uncategorized</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name_en}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              {/* Summary Write / Preview */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Summary (EN / AR)
                  </span>
                  <div className="flex gap-1 rounded-sm border border-border-subtle p-0.5">
                    {(["write", "preview"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSummaryTab(tab)}
                        className={cn(
                          "rounded-xs px-2.5 py-1 font-mono text-[11px] uppercase cursor-pointer",
                          summaryTab === tab
                            ? "bg-accent text-white"
                            : "text-text-muted hover:text-text-heading"
                        )}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {summaryTab === "write" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <textarea
                      rows={3}
                      placeholder="Short English summary..."
                      value={summaryEn}
                      onChange={(e) => {
                        setSummaryEn(e.target.value);
                        markDirty();
                      }}
                      className={adminInputClass}
                    />
                    <textarea
                      rows={3}
                      dir="rtl"
                      placeholder="ملخص مختصر بالعربية..."
                      value={summaryAr}
                      onChange={(e) => {
                        setSummaryAr(e.target.value);
                        markDirty();
                      }}
                      className={adminInputClass}
                    />
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-sm border border-border-subtle bg-bg-primary p-3 text-sm text-text-body">
                      {summaryEn || "—"}
                    </div>
                    <div
                      dir="rtl"
                      className="rounded-sm border border-border-subtle bg-bg-primary p-3 text-sm text-text-body"
                    >
                      {summaryAr || "—"}
                    </div>
                  </div>
                )}
              </div>

              <FormField
                label="Tags"
                htmlFor="p-tags"
                hint="Comma-separated (2–3 recommended, e.g. SolidWorks, Suspension, Tubular)"
              >
                <input
                  id="p-tags"
                  value={tagsText}
                  onChange={(e) => {
                    setTagsText(e.target.value);
                    markDirty();
                  }}
                  className={adminInputClass}
                />
              </FormField>
            </CardContent>
          </Card>

          {/* Gallery & Drag Reorder */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Gallery Images</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <ImageUploader
                bucket="project-images"
                folder="gallery"
                multiple
                label="Drop project renders here or click to upload"
                onUploaded={({ url }) => {
                  setImages((prev) => [
                    ...prev,
                    { url, alt_en: titleEn, alt_ar: titleAr },
                  ]);
                  if (!thumbnailUrl) setThumbnailUrl(url);
                  markDirty();
                }}
                onError={(msg) => toast.error(msg)}
              />

              {images.length > 0 && (
                <div className="flex flex-col gap-2">
                  {images.map((img, idx) => (
                    <div
                      key={`${img.url}-${idx}`}
                      draggable
                      onDragStart={() => setDragIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropImage(idx)}
                      className="flex flex-col gap-3 rounded-sm border border-border-subtle bg-bg-primary p-3 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-2">
                        <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-text-muted" />
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm border border-border-subtle">
                          <Image
                            src={img.url}
                            alt={img.alt_en || "Project image"}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="grid flex-1 gap-2 sm:grid-cols-2">
                        <input
                          placeholder="Alt text (EN)"
                          value={img.alt_en}
                          onChange={(e) => {
                            setImages((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, alt_en: e.target.value } : item
                              )
                            );
                            markDirty();
                          }}
                          className={adminInputClass}
                        />
                        <input
                          dir="rtl"
                          placeholder="وصف الصورة (AR)"
                          value={img.alt_ar}
                          onChange={(e) => {
                            setImages((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, alt_ar: e.target.value } : item
                              )
                            );
                            markDirty();
                          }}
                          className={adminInputClass}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setImages((prev) => prev.filter((_, i) => i !== idx));
                          markDirty();
                        }}
                        className="self-end text-text-muted hover:text-accent sm:self-center cursor-pointer"
                        aria-label="Remove image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Key Specs */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Key Specifications (Max 6)</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={specs.length >= 6}
                onClick={addSpecRow}
                leftIcon={<Plus className="h-3.5 w-3.5" />}
              >
                Add Spec
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {specs.length === 0 ? (
                <p className="font-mono text-xs text-text-muted">
                  No specs added yet. Click &ldquo;Add Spec&rdquo; to add key/value rows.
                </p>
              ) : (
                specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="grid gap-2 rounded-sm border border-border-subtle bg-bg-primary p-3 sm:grid-cols-5"
                  >
                    <input
                      placeholder="Label EN"
                      value={spec.label_en}
                      onChange={(e) => updateSpec(idx, "label_en", e.target.value)}
                      className={adminInputClass}
                    />
                    <input
                      dir="rtl"
                      placeholder="Label AR"
                      value={spec.label_ar}
                      onChange={(e) => updateSpec(idx, "label_ar", e.target.value)}
                      className={adminInputClass}
                    />
                    <input
                      placeholder="Value EN"
                      value={spec.value_en}
                      onChange={(e) => updateSpec(idx, "value_en", e.target.value)}
                      className={adminInputClass}
                    />
                    <input
                      dir="rtl"
                      placeholder="Value AR"
                      value={spec.value_ar}
                      onChange={(e) => updateSpec(idx, "value_ar", e.target.value)}
                      className={adminInputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeSpec(idx)}
                      className="inline-flex items-center justify-center rounded-sm border border-border-subtle text-text-muted hover:border-accent/60 hover:text-accent cursor-pointer"
                      aria-label="Remove spec row"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Side Column */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Publishing</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <FormField label="Status" htmlFor="p-status">
                <select
                  id="p-status"
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value as "draft" | "published");
                    markDirty();
                  }}
                  className={adminInputClass}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </FormField>

              <label className="flex items-center gap-2.5 text-sm text-text-heading cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => {
                    setFeatured(e.target.checked);
                    markDirty();
                  }}
                  className="h-4 w-4 accent-[#E11D2E]"
                />
                <span>Featured project</span>
              </label>

              <FormField label="Sort Order" htmlFor="p-order">
                <input
                  id="p-order"
                  type="number"
                  min={0}
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(Number(e.target.value));
                    markDirty();
                  }}
                  className={cn(adminInputClass, "font-mono")}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thumbnail</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {thumbnailUrl && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border-subtle">
                  <Image
                    src={thumbnailUrl}
                    alt="Thumbnail preview"
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              )}
              <ImageUploader
                bucket="project-images"
                folder="thumbnails"
                label="Upload thumbnail"
                onUploaded={({ thumbnailUrl: thumb, url }) => {
                  setThumbnailUrl(thumb || url);
                  markDirty();
                }}
                onError={(msg) => toast.error(msg)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tools Used</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {tools.map((tool) => (
                <label
                  key={tool.id}
                  className="flex items-center gap-2.5 text-sm text-text-body cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedTools.includes(tool.name)}
                    onChange={() => toggleTool(tool.name)}
                    className="h-4 w-4 accent-[#E11D2E]"
                  />
                  <span>{tool.name}</span>
                </label>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">3D Model (.GLB)</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {modelUrl && (
                <p className="truncate font-mono text-[11px] text-accent">
                  {modelUrl}
                </p>
              )}
              <ImageUploader
                bucket="models"
                folder="glb"
                accept=".glb,model/gltf-binary"
                label="Upload optional .GLB model"
                hint="Binary glTF (.glb), max 30MB"
                onUploaded={({ url }) => {
                  setModelUrl(url);
                  markDirty();
                  toast.success("3D model uploaded.");
                }}
                onError={(msg) => toast.error(msg)}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}

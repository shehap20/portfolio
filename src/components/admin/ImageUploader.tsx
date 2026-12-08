"use client";

import * as React from "react";
import { Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  bucket?: "project-images" | "site-assets" | "models" | "cv";
  folder?: string;
  accept?: string;
  label?: string;
  hint?: string;
  multiple?: boolean;
  onUploaded: (result: { url: string; thumbnailUrl?: string }) => void;
  onError?: (message: string) => void;
}

export function ImageUploader({
  bucket = "project-images",
  folder = "uploads",
  accept = "image/jpeg,image/png,image/webp,image/avif",
  label = "Drop file here or click to browse",
  hint = "Auto-optimized to WebP (max 5MB)",
  multiple = false,
  onUploaded,
  onError,
}: ImageUploaderProps) {
  const [dragging, setDragging] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const uploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setProgress(15);

    try {
      const list = Array.from(files);
      for (let i = 0; i < list.length; i++) {
        const fd = new FormData();
        fd.append("file", list[i]);
        fd.append("bucket", bucket);
        fd.append("folder", folder);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Upload failed");
        }

        setProgress(Math.round(((i + 1) / list.length) * 100));
        onUploaded({ url: data.url, thumbnailUrl: data.thumbnailUrl });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      onError?.(msg);
    } finally {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        uploadFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed p-6 text-center transition-colors",
        dragging
          ? "border-accent bg-accent/10"
          : "border-border-subtle bg-bg-primary/60 hover:border-accent/60"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => uploadFiles(e.target.files)}
      />

      {uploading ? (
        <>
          <Loader2 className="h-6 w-6 animate-spin text-accent" />
          <p className="font-mono text-xs text-text-heading">
            Uploading &amp; optimizing... {progress}%
          </p>
          <div className="h-1 w-40 overflow-hidden rounded-full bg-bg-elevated">
            <div
              className="h-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </>
      ) : (
        <>
          <Upload className="h-5 w-5 text-accent" aria-hidden="true" />
          <p className="text-xs font-medium text-text-heading">{label}</p>
          <p className="font-mono text-[11px] text-text-muted">{hint}</p>
        </>
      )}
    </div>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import { Box } from "lucide-react";
import { cn } from "@/lib/utils";
import { BLUR_DATA_URL, isRasterImage } from "@/lib/seo";

export interface GalleryImageItem {
  url: string;
  alt: string;
}

interface ProjectGalleryProps {
  images: GalleryImageItem[];
  title: string;
  glbUrl?: string;
  viewerLabel: string;
  viewerEmpty: string;
}

export function ProjectGallery({
  images,
  title,
  glbUrl,
  viewerLabel,
  viewerEmpty,
}: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [show3D, setShow3D] = React.useState(false);

  const activeImage = images[selectedIndex] ?? images[0];
  const useBlur = activeImage ? isRasterImage(activeImage.url) : false;

  return (
    <div className="flex flex-col gap-3">
      {/* Main Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border-subtle bg-bg-elevated">
        {show3D ? (
          glbUrl ? (
            <div className="flex h-full w-full items-center justify-center p-4">
              {/* @ts-expect-error model-viewer custom element loaded when GLB is provided */}
              <model-viewer
                src={glbUrl}
                alt={title}
                auto-rotate
                camera-controls
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-blueprint-grid-fine p-6 text-center">
              <Box className="h-8 w-8 text-accent" aria-hidden="true" />
              <p className="font-mono text-xs text-text-muted">{viewerEmpty}</p>
            </div>
          )
        ) : (
          <Image
            src={activeImage.url}
            alt={activeImage.alt}
            fill
            priority
            placeholder={useBlur ? "blur" : "empty"}
            blurDataURL={useBlur ? BLUR_DATA_URL : undefined}
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        )}
      </div>

      {/* Thumbnails + 3D Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="group" aria-label={title}>
          {images.map((img, idx) => {
            const isSelected = !show3D && selectedIndex === idx;
            return (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => {
                  setShow3D(false);
                  setSelectedIndex(idx);
                }}
                aria-pressed={isSelected}
                className={cn(
                  "relative h-14 w-20 overflow-hidden rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isSelected
                    ? "border-accent"
                    : "border-border-subtle opacity-70 hover:opacity-100"
                )}
                aria-label={img.alt}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={show3D}
          onClick={() => setShow3D((prev) => !prev)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            show3D
              ? "border-accent bg-accent text-white"
              : "border-border-subtle bg-bg-surface text-text-muted hover:border-accent/50 hover:text-text-heading"
          )}
        >
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{viewerLabel}</span>
        </button>
      </div>
    </div>
  );
}

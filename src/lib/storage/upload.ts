import crypto from "crypto";
import sharp from "sharp";
import { createAdminClient } from "@/lib/supabase/server";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
const MAX_MODEL_BYTES = 30 * 1024 * 1024; // 30MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export interface UploadImageResult {
  url: string;
  thumbnailUrl: string;
  path: string;
  thumbnailPath: string;
}

export interface UploadModelResult {
  url: string;
  path: string;
}

/**
 * Resizes an uploaded image to max 1600px WebP + 600px WebP thumbnail,
 * uploads both to Supabase Storage, and returns their public URLs.
 */
export async function uploadImageWithThumbnail(
  file: File,
  bucket: "project-images" | "site-assets" = "project-images",
  folder = "uploads"
): Promise<UploadImageResult> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Unsupported image type. Allowed: JPEG, PNG, WebP, AVIF.");
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image exceeds maximum allowed size of 5MB.");
  }

  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const id = crypto.randomUUID();
  const mainPath = `${folder}/${id}.webp`;
  const thumbPath = `${folder}/${id}-thumb.webp`;

  const [mainBuffer, thumbBuffer] = await Promise.all([
    sharp(inputBuffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer(),
    sharp(inputBuffer)
      .rotate()
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer(),
  ]);

  const supabase = createAdminClient();

  const [mainUpload, thumbUpload] = await Promise.all([
    supabase.storage.from(bucket).upload(mainPath, mainBuffer, {
      contentType: "image/webp",
      upsert: false,
    }),
    supabase.storage.from(bucket).upload(thumbPath, thumbBuffer, {
      contentType: "image/webp",
      upsert: false,
    }),
  ]);

  if (mainUpload.error) {
    throw new Error(`Storage upload failed: ${mainUpload.error.message}`);
  }
  if (thumbUpload.error) {
    throw new Error(`Thumbnail upload failed: ${thumbUpload.error.message}`);
  }

  const { data: mainPublic } = supabase.storage.from(bucket).getPublicUrl(mainPath);
  const { data: thumbPublic } = supabase.storage.from(bucket).getPublicUrl(thumbPath);

  return {
    url: mainPublic.publicUrl,
    thumbnailUrl: thumbPublic.publicUrl,
    path: mainPath,
    thumbnailPath: thumbPath,
  };
}

/**
 * Validates and uploads a .GLB 3D model (max 30MB) to Supabase Storage.
 */
export async function uploadModelFile(
  file: File,
  folder = "glb"
): Promise<UploadModelResult> {
  const lowerName = file.name.toLowerCase();
  if (!lowerName.endsWith(".glb")) {
    throw new Error("Unsupported 3D model format. Only .glb files are allowed.");
  }

  if (file.size > MAX_MODEL_BYTES) {
    throw new Error("3D model exceeds maximum allowed size of 30MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const id = crypto.randomUUID();
  const path = `${folder}/${id}.glb`;

  const supabase = createAdminClient();
  const { error } = await supabase.storage.from("models").upload(path, buffer, {
    contentType: "model/gltf-binary",
    upsert: false,
  });

  if (error) {
    throw new Error(`Model upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from("models").getPublicUrl(path);

  return {
    url: data.publicUrl,
    path,
  };
}

/**
 * Validates and uploads a CV PDF (max 10MB) to the site-assets bucket.
 */
export async function uploadCvPdf(file: File): Promise<UploadModelResult> {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Unsupported file format. Only PDF files are allowed for CV.");
  }

  if (file.size > MAX_PDF_BYTES) {
    throw new Error("CV PDF exceeds maximum allowed size of 10MB.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const id = crypto.randomUUID();
  const path = `cv/${id}.pdf`;

  const supabase = createAdminClient();
  const { error } = await supabase.storage.from("site-assets").upload(path, buffer, {
    contentType: "application/pdf",
    upsert: false,
  });

  if (error) {
    throw new Error(`CV upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from("site-assets").getPublicUrl(path);

  return {
    url: data.publicUrl,
    path,
  };
}

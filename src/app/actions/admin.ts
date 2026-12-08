"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";

function revalidatePublicSite(slug?: string) {
  revalidatePath("/en");
  revalidatePath("/ar");
  if (slug) {
    revalidatePath(`/en/projects/${slug}`);
    revalidatePath(`/ar/projects/${slug}`);
  }
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  revalidatePath("/admin/tools");
  revalidatePath("/admin/messages");
  revalidatePath("/admin/settings");
}

function extractStoragePath(url: string, bucket: string): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  return url.slice(idx + marker.length);
}

// ==============================================================================
// Projects
// ==============================================================================

const projectSpecSchema = z.object({
  label_en: z.string().trim().min(1),
  label_ar: z.string().trim().default(""),
  value_en: z.string().trim().min(1),
  value_ar: z.string().trim().default(""),
});

const projectImageSchema = z.object({
  url: z.string().trim().min(1),
  alt_en: z.string().trim().default(""),
  alt_ar: z.string().trim().default(""),
  sort_order: z.number().int().min(0),
});

const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title_en: z.string().trim().min(2, "English title is required"),
  title_ar: z.string().trim().min(2, "Arabic title is required"),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens"),
  summary_en: z.string().trim().default(""),
  summary_ar: z.string().trim().default(""),
  category_id: z.string().uuid().nullable(),
  tags: z.array(z.string().trim().min(1)).default([]),
  tools: z.array(z.string().trim().min(1)).default([]),
  specs: z.array(projectSpecSchema).max(6).default([]),
  thumbnail_url: z.string().trim().default(""),
  model_url: z.string().trim().nullable().default(null),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
  sort_order: z.number().int().min(0).default(0),
  images: z.array(projectImageSchema).default([]),
});

export async function saveProjectAction(input: z.infer<typeof projectSchema>) {
  const { adminClient } = await requireAdmin();
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message || "Invalid input" };
  }

  const data = parsed.data;

  // Check unique slug
  let slugQuery = adminClient
    .from("projects")
    .select("id")
    .eq("slug", data.slug);

  if (data.id) {
    slugQuery = slugQuery.neq("id", data.id);
  }
  const { data: existingSlug } = await slugQuery.maybeSingle();
  if (existingSlug) {
    return { ok: false as const, error: "A project with this slug already exists." };
  }

  let projectId = data.id;

  const payload = {
    title_en: data.title_en,
    title_ar: data.title_ar,
    slug: data.slug,
    summary_en: data.summary_en,
    summary_ar: data.summary_ar,
    category_id: data.category_id,
    tags: data.tags,
    tools: data.tools,
    specs: data.specs,
    thumbnail_url: data.thumbnail_url,
    model_url: data.model_url || null,
    featured: data.featured,
    status: data.status,
    sort_order: data.sort_order,
  };

  if (projectId) {
    const { error } = await adminClient
      .from("projects")
      .update(payload)
      .eq("id", projectId);

    if (error) return { ok: false as const, error: error.message };

    // Replace gallery images cleanly
    await adminClient.from("project_images").delete().eq("project_id", projectId);
  } else {
    const { data: inserted, error } = await adminClient
      .from("projects")
      .insert(payload)
      .select("id")
      .single();

    if (error || !inserted) {
      return { ok: false as const, error: error?.message || "Failed to create project" };
    }
    projectId = inserted.id;
  }

  if (data.images.length > 0 && projectId) {
    const { error: imgError } = await adminClient.from("project_images").insert(
      data.images.map((img, idx) => ({
        project_id: projectId!,
        url: img.url,
        alt_en: img.alt_en,
        alt_ar: img.alt_ar,
        sort_order: idx + 1,
      }))
    );
    if (imgError) {
      return { ok: false as const, error: imgError.message };
    }
  }

  revalidatePublicSite(data.slug);
  return { ok: true as const, id: projectId };
}

export async function deleteProjectAction(projectId: string) {
  const { adminClient } = await requireAdmin();

  const { data: project } = await adminClient
    .from("projects")
    .select("slug, thumbnail_url, model_url")
    .eq("id", projectId)
    .maybeSingle();

  const { data: images } = await adminClient
    .from("project_images")
    .select("url")
    .eq("project_id", projectId);

  // Remove associated storage objects (best effort)
  const imagePaths: string[] = [];
  if (project?.thumbnail_url) {
    const p = extractStoragePath(project.thumbnail_url, "project-images");
    if (p) imagePaths.push(p);
  }
  for (const img of images ?? []) {
    const p = extractStoragePath(img.url, "project-images");
    if (p) imagePaths.push(p);
  }
  if (imagePaths.length > 0) {
    await adminClient.storage.from("project-images").remove(imagePaths);
  }
  if (project?.model_url) {
    const mp = extractStoragePath(project.model_url, "models");
    if (mp) await adminClient.storage.from("models").remove([mp]);
  }

  const { error } = await adminClient.from("projects").delete().eq("id", projectId);
  if (error) return { ok: false as const, error: error.message };

  revalidatePublicSite(project?.slug);
  return { ok: true as const };
}

export async function toggleProjectStatusAction(
  projectId: string,
  nextStatus: "draft" | "published"
) {
  const { adminClient } = await requireAdmin();
  const { data, error } = await adminClient
    .from("projects")
    .update({ status: nextStatus })
    .eq("id", projectId)
    .select("slug")
    .single();

  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite(data?.slug);
  return { ok: true as const };
}

export async function toggleProjectFeaturedAction(
  projectId: string,
  featured: boolean
) {
  const { adminClient } = await requireAdmin();
  const { data, error } = await adminClient
    .from("projects")
    .update({ featured })
    .eq("id", projectId)
    .select("slug")
    .single();

  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite(data?.slug);
  return { ok: true as const };
}

// ==============================================================================
// Tools
// ==============================================================================

const toolSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Tool name is required"),
  category_en: z.string().trim().default(""),
  category_ar: z.string().trim().default(""),
  icon_url: z.string().trim().default("solidworks"),
  level: z.number().int().min(0).max(100),
  level_label: z.string().trim().min(1),
  level_label_ar: z.string().trim().default(""),
  sort_order: z.number().int().min(0).default(0),
});

export async function saveToolAction(input: z.infer<typeof toolSchema>) {
  const { adminClient } = await requireAdmin();
  const parsed = toolSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message || "Invalid tool data" };
  }

  const { id, ...rest } = parsed.data;
  if (id) {
    const { error } = await adminClient.from("tools").update(rest).eq("id", id);
    if (error) return { ok: false as const, error: error.message };
  } else {
    const { error } = await adminClient.from("tools").insert(rest);
    if (error) return { ok: false as const, error: error.message };
  }

  revalidatePublicSite();
  return { ok: true as const };
}

export async function deleteToolAction(toolId: string) {
  const { adminClient } = await requireAdmin();
  const { error } = await adminClient.from("tools").delete().eq("id", toolId);
  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite();
  return { ok: true as const };
}

export async function reorderToolsAction(orderedIds: string[]) {
  const { adminClient } = await requireAdmin();
  await Promise.all(
    orderedIds.map((id, idx) =>
      adminClient.from("tools").update({ sort_order: idx + 1 }).eq("id", id)
    )
  );
  revalidatePublicSite();
  return { ok: true as const };
}

// ==============================================================================
// Messages
// ==============================================================================

export async function toggleMessageReadAction(messageId: string, isRead: boolean) {
  const { adminClient } = await requireAdmin();
  const { error } = await adminClient
    .from("messages")
    .update({ is_read: isRead })
    .eq("id", messageId);

  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite();
  return { ok: true as const };
}

export async function deleteMessageAction(messageId: string) {
  const { adminClient } = await requireAdmin();
  const { error } = await adminClient.from("messages").delete().eq("id", messageId);
  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite();
  return { ok: true as const };
}

// ==============================================================================
// Site Settings
// ==============================================================================

const settingsSchema = z.object({
  owner_name_en: z.string().trim().min(1),
  owner_name_ar: z.string().trim().min(1),
  hero_title_en: z.string().trim().min(1),
  hero_title_ar: z.string().trim().min(1),
  hero_tagline_en: z.string().trim().default(""),
  hero_tagline_ar: z.string().trim().default(""),
  about_en: z.string().trim().default(""),
  about_ar: z.string().trim().default(""),
  email: z.string().trim().email(),
  whatsapp: z.string().trim().default(""),
  linkedin: z.string().trim().default(""),
  github: z.string().trim().default(""),
  cv_url: z.string().trim().default(""),
  profile_photo_url: z.string().trim().default("/me.png"),
});

export async function updateSiteSettingsAction(input: z.infer<typeof settingsSchema>) {
  const { adminClient } = await requireAdmin();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message || "Invalid settings" };
  }

  const { error } = await adminClient
    .from("site_settings")
    .upsert({ id: 1, ...parsed.data });

  if (error) return { ok: false as const, error: error.message };
  revalidatePublicSite();
  return { ok: true as const };
}

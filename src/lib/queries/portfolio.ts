import { createPublicClient } from "@/lib/supabase/server";
import type {
  CategoryRow,
  ProjectImageRow,
  ProjectRow,
  SiteSettingsRow,
  ToolRow,
} from "@/types/database";

export interface ProjectWithCategory extends ProjectRow {
  category: Pick<CategoryRow, "id" | "slug" | "name_en" | "name_ar"> | null;
}

export interface ProjectDetail extends ProjectWithCategory {
  images: ProjectImageRow[];
}

export async function getSiteSettings(): Promise<SiteSettingsRow | null> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      console.error("[portfolio] getSiteSettings error:", error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.error("[portfolio] getSiteSettings exception:", err);
    return null;
  }
}

export async function getCategories(): Promise<CategoryRow[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[portfolio] getCategories error:", error.message);
      return [];
    }
    return data ?? [];
  } catch (err) {
    console.error("[portfolio] getCategories exception:", err);
    return [];
  }
}

export async function getPublishedProjects(): Promise<ProjectWithCategory[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const [projectsRes, categoriesRes] = await Promise.all([
      supabase
        .from("projects")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase.from("categories").select("id, slug, name_en, name_ar"),
    ]);

    if (projectsRes.error) {
      console.error("[portfolio] getPublishedProjects error:", projectsRes.error.message);
      return [];
    }

    const catMap = new Map(
      (categoriesRes.data ?? []).map((c) => [c.id, c])
    );

    return (projectsRes.data ?? []).map((p) => ({
      ...p,
      category: p.category_id ? catMap.get(p.category_id) ?? null : null,
    }));
  } catch (err) {
    console.error("[portfolio] getPublishedProjects exception:", err);
    return [];
  }
}

export async function getPublishedProjectSlugs(): Promise<string[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("projects")
      .select("slug")
      .eq("status", "published");

    if (error) return [];
    return (data ?? []).map((r) => r.slug);
  } catch {
    return [];
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetail | null> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return null;

    const { data: project, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !project) {
      if (error) console.error("[portfolio] getProjectBySlug error:", error.message);
      return null;
    }

    const [categoryRes, imagesRes] = await Promise.all([
      project.category_id
        ? supabase
            .from("categories")
            .select("id, slug, name_en, name_ar")
            .eq("id", project.category_id)
            .maybeSingle()
        : Promise.resolve({ data: null, error: null }),
      supabase
        .from("project_images")
        .select("*")
        .eq("project_id", project.id)
        .order("sort_order", { ascending: true }),
    ]);

    return {
      ...project,
      category: categoryRes.data ?? null,
      images: imagesRes.data ?? [],
    };
  } catch (err) {
    console.error("[portfolio] getProjectBySlug exception:", err);
    return null;
  }
}

export async function getTools(): Promise<ToolRow[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("tools")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[portfolio] getTools error:", error.message);
      return [];
    }
    return data ?? [];
  } catch (err) {
    console.error("[portfolio] getTools exception:", err);
    return [];
  }
}

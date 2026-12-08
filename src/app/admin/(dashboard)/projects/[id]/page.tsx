import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { adminClient } = await requireAdmin({ redirectOnFail: true });

  const [projectRes, imagesRes, categoriesRes, toolsRes] = await Promise.all([
    adminClient.from("projects").select("*").eq("id", id).maybeSingle(),
    adminClient
      .from("project_images")
      .select("*")
      .eq("project_id", id)
      .order("sort_order", { ascending: true }),
    adminClient.from("categories").select("*").order("sort_order", { ascending: true }),
    adminClient.from("tools").select("*").order("sort_order", { ascending: true }),
  ]);

  if (!projectRes.data) {
    notFound();
  }

  return (
    <ProjectForm
      project={projectRes.data}
      initialImages={imagesRes.data ?? []}
      categories={categoriesRes.data ?? []}
      tools={toolsRes.data ?? []}
    />
  );
}

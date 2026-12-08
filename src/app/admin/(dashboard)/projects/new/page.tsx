import { requireAdmin } from "@/lib/auth/admin";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });

  const [categoriesRes, toolsRes] = await Promise.all([
    adminClient.from("categories").select("*").order("sort_order", { ascending: true }),
    adminClient.from("tools").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <ProjectForm
      categories={categoriesRes.data ?? []}
      tools={toolsRes.data ?? []}
    />
  );
}

import { requireAdmin } from "@/lib/auth/admin";
import { ProjectsManagerClient } from "@/components/admin/ProjectsManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });

  const [projectsRes, categoriesRes] = await Promise.all([
    adminClient.from("projects").select("*").order("sort_order", { ascending: true }),
    adminClient.from("categories").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <ProjectsManagerClient
      initialProjects={projectsRes.data ?? []}
      categories={categoriesRes.data ?? []}
    />
  );
}

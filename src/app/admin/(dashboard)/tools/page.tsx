import { requireAdmin } from "@/lib/auth/admin";
import { ToolsManagerClient } from "@/components/admin/ToolsManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminToolsPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });
  const { data } = await adminClient
    .from("tools")
    .select("*")
    .order("sort_order", { ascending: true });

  return <ToolsManagerClient initialTools={data ?? []} />;
}

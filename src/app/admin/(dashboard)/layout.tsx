import { requireAdmin } from "@/lib/auth/admin";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });

  const { count } = await adminClient
    .from("messages")
    .select("id", { count: "exact", head: true })
    .eq("is_read", false);

  return (
    <AdminShell unreadCount={count ?? 0}>
      {children}
    </AdminShell>
  );
}

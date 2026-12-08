import { requireAdmin } from "@/lib/auth/admin";
import { SettingsFormClient } from "@/components/admin/SettingsFormClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });
  const { data } = await adminClient
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  return <SettingsFormClient initialSettings={data ?? null} />;
}

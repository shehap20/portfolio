import { requireAdmin } from "@/lib/auth/admin";
import { MessagesInboxClient } from "@/components/admin/MessagesInboxClient";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const { adminClient } = await requireAdmin({ redirectOnFail: true });
  const { data } = await adminClient
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  return <MessagesInboxClient initialMessages={data ?? []} />;
}

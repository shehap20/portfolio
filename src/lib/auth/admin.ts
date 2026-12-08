import { redirect } from "next/navigation";
import { createAdminClient, createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Verifies the current request belongs to an authenticated user in public.admin_users.
 * Throws an error in Server Actions or redirects to /admin/login in Server Components.
 */
export async function requireAdmin(options: { redirectOnFail?: boolean } = {}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    if (options.redirectOnFail) redirect("/admin/login");
    throw new Error("Unauthorized: no active session.");
  }

  const { data: adminRow, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !adminRow) {
    if (options.redirectOnFail) redirect("/admin/login?error=denied");
    throw new Error("Forbidden: user is not an admin.");
  }

  const adminClient = createAdminClient();
  return { supabase, adminClient, user };
}

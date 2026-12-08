"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AdminThemeToggle } from "@/components/admin/AdminThemeToggle";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const deniedParam = searchParams.get("error") === "denied";

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(
    deniedParam ? "Access denied. This account is not authorized as admin." : null
  );
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      // Verify admin_users membership
      const { data: adminRow } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (!adminRow) {
        await supabase.auth.signOut();
        setError("Access denied. This account is not authorized as admin.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Authentication failed. Check your connection and try again.");
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-sm border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-blueprint-grid px-4 py-12">
      <div className="absolute top-4 end-4">
        <AdminThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-accent/50 bg-accent/10 font-mono text-sm font-bold text-accent">
            S.
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-sm font-bold tracking-wider text-text-heading">
              SHEHAP.ENG
            </span>
            <span className="font-mono text-[10px] tracking-widest text-text-muted">
              ADMIN CONSOLE
            </span>
          </div>
        </div>

        <Card corners>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Admin Sign In</span>
            </CardTitle>
            <CardDescription>
              Authorized portfolio administrator access only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-email"
                  className="font-mono text-xs uppercase tracking-wider text-text-muted"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="shehaphussein488@gmail.com"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-password"
                  className="font-mono text-xs uppercase tracking-wider text-text-muted"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-sm border border-accent/50 bg-accent/10 px-3 py-2 font-mono text-xs text-accent"
                >
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                rightIcon={<LogIn className="h-4 w-4" />}
                className="mt-1 w-full"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-bg-primary" />}>
      <LoginForm />
    </React.Suspense>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AdminThemeToggle } from "@/components/admin/AdminThemeToggle";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  unreadCount: number;
  children: React.ReactNode;
}

export function AdminShell({
  unreadCount,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navLinks = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { href: "/admin/projects", label: "Projects", icon: Box },
    { href: "/admin/tools", label: "Tools", icon: Wrench },
    { href: "/admin/messages", label: "Messages", icon: Mail, badge: unreadCount },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex flex-col gap-6">
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-accent/50 bg-accent/10 font-mono text-xs font-bold text-accent">
              S.
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-xs font-bold tracking-wider text-text-heading">
                SHEHAP.ENG
              </span>
              <span className="font-mono text-[10px] tracking-widest text-text-muted">
                ADMIN PANEL
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-text-muted hover:text-text-heading lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1" aria-label="Admin navigation">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "border-s-2 border-accent bg-bg-elevated text-text-heading"
                    : "text-text-muted hover:bg-bg-elevated/60 hover:text-text-heading"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={cn("h-4 w-4", active ? "text-accent" : "text-text-muted")}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Links & Logout */}
      <div className="flex flex-col gap-2 border-t border-border-subtle pt-4">
        <Link
          href="/en"
          target="_blank"
          className="flex items-center gap-2 rounded-sm px-3 py-2 text-xs font-medium text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-heading"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Public Site</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-sm px-3 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent/10 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-e border-border-subtle bg-bg-surface lg:block">
        <div className="sticky top-0 h-screen">{renderSidebarContent()}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 border-e border-border-subtle bg-bg-surface">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border-subtle bg-bg-primary/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-surface text-text-body lg:hidden cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Portfolio Control Center
            </span>
          </div>
          <AdminThemeToggle />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

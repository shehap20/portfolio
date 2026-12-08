"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  labelKey: "home" | "about" | "services" | "projects" | "tools" | "contact" | "styleguide";
  matchExact?: boolean;
}

const navItems: NavItem[] = [
  { href: "/#about", labelKey: "about" },
  { href: "/#projects", labelKey: "projects" },
  { href: "/#tools", labelKey: "tools" },
  { href: "/#contact", labelKey: "contact" },
];

/**
 * Sticky, blurred engineering navigation bar with active red underline indicator,
 * theme toggle, EN/AR language switcher, and accessible mobile menu.
 */
export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (item: NavItem) => {
    if (item.matchExact) {
      return pathname === item.href;
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle/80 bg-bg-primary/80 backdrop-blur-md">
      <Container size="xl">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-accent/50 bg-accent/10 font-mono text-xs font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-white"
            >
              S.
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-sm font-bold tracking-wider text-text-heading">
                {t("brand")}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-text-muted">
                {t("brandSub")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors rounded-sm",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "text-text-heading"
                      : "text-text-muted hover:text-text-heading"
                  )}
                >
                  {t(item.labelKey)}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-surface text-text-body transition-colors hover:border-accent/60 hover:text-text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-border-subtle bg-bg-primary md:hidden">
          <Container size="xl" className="py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-bg-surface text-text-heading border-s-2 border-accent"
                        : "text-text-muted hover:bg-bg-surface hover:text-text-heading"
                    )}
                  >
                    <span>{t(item.labelKey)}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}

"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const nextLocale = locale === "en" ? "ar" : "en";

  const handleSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={t("switchLanguage")}
      title={t("switchLanguage")}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-sm border border-border-subtle bg-bg-surface px-2.5 font-mono text-xs font-medium text-text-body transition-colors",
        "hover:border-accent/60 hover:text-text-heading",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "cursor-pointer",
        className
      )}
    >
      <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span>{nextLocale === "ar" ? "AR" : "EN"}</span>
    </button>
  );
}

import * as React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-bg-surface/60">
      <Container size="xl" className="py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand & Tagline */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-accent/50 bg-accent/10 font-mono text-xs font-bold text-accent"
              >
                S.
              </span>
              <span className="font-mono text-sm font-bold tracking-wider text-text-heading">
                {tNav("brand")}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-text-muted">
              {t("tagline")}
            </p>
            <div className="pt-1">
              <Badge variant="accent" dot>
                {t("status")}
              </Badge>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-text-muted">
              {t("navigation")}
            </span>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-2 text-sm">
              <Link href="/" className="text-text-body hover:text-accent transition-colors">
                {tNav("home")}
              </Link>
              <Link href="/#about" className="text-text-body hover:text-accent transition-colors">
                {tNav("about")}
              </Link>
              <Link href="/#services" className="text-text-body hover:text-accent transition-colors">
                {tNav("services")}
              </Link>
              <Link href="/#projects" className="text-text-body hover:text-accent transition-colors">
                {tNav("projects")}
              </Link>
              <Link href="/#tools" className="text-text-body hover:text-accent transition-colors">
                {tNav("tools")}
              </Link>
              <Link href="/#contact" className="text-text-body hover:text-accent transition-colors">
                {tNav("contact")}
              </Link>
            </nav>
          </div>

          {/* Engineering Links */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-text-muted">
              {t("connect")}
            </span>
            <div className="flex flex-col gap-2 text-sm font-mono">
              <a
                href="mailto:shehaphussein488@gmail.com"
                className="text-text-body hover:text-accent transition-colors"
              >
                shehaphussein488@gmail.com
              </a>
              <a
                href="https://wa.me/201091424332"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors"
              >
                WhatsApp · +20 109 142 4332
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border-subtle/80 pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p className="font-mono">
            © {year} {tNav("brand")} — {t("copyright")}
          </p>
          <p className="font-mono">{t("builtWith")}</p>
        </div>
      </Container>
    </footer>
  );
}

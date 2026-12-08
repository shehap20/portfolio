"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/Card";
import { Button, buttonVariants } from "@/components/ui/Button";

export default function LocaleErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  React.useEffect(() => {
    console.error("[app error]", error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] items-center bg-blueprint-grid py-16">
      <Container size="sm">
        <Card corners className="p-8 text-center sm:p-12">
          <CardContent className="flex flex-col items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              ERR // 500
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-text-heading sm:text-3xl">
              {t("serverErrorTitle")}
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-text-muted">
              {t("serverErrorDesc")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                variant="primary"
                onClick={reset}
                leftIcon={<RotateCcw className="h-4 w-4" />}
              >
                {t("tryAgain")}
              </Button>
              <Link
                href="/"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t("backHome")}</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}

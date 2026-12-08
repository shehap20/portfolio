import { getLocale, getTranslations } from "next-intl/server";
import { Flag, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { AnimatedCounter, Reveal } from "@/components/motion/Reveal";
import type { SiteSettingsRow } from "@/types/database";

interface AboutSectionProps {
  settings: SiteSettingsRow | null;
  projectCount: number;
}

export async function AboutSection({ settings, projectCount }: AboutSectionProps) {
  const t = await getTranslations("about");
  const locale = await getLocale();
  const isAr = locale === "ar";

  const subtitle =
    (settings ? (isAr ? settings.about_ar : settings.about_en) : "") ||
    t("subtitle");

  const stats = [
    {
      value: String(projectCount).padStart(2, "0"),
      label: t("stat1Label"),
    },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
  ];

  return (
    <section
      id="about"
      aria-label={t("title")}
      className="scroll-mt-20 border-b border-border-subtle/70 py-16 sm:py-20"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={subtitle}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              <Card corners>
                <CardContent className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{t("eduLabel")}</span>
                  </div>
                  <h3 className="text-base font-semibold text-text-heading">
                    {t("eduTitle")}
                  </h3>
                  <p className="text-xs text-text-muted">{t("eduMeta")}</p>
                </CardContent>
              </Card>

              <Card corners>
                <CardContent className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <Flag className="h-4 w-4" aria-hidden="true" />
                    <span>{t("teamLabel")}</span>
                  </div>
                  <h3 className="text-base font-semibold text-text-heading">
                    {t("teamTitle")}
                  </h3>
                  <p className="text-xs text-text-muted">{t("teamMeta")}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="lg:col-span-4">
              <CardContent className="grid h-full grid-cols-3 items-center gap-3 text-center">
                {stats.map((stat, idx) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-mono text-2xl font-bold text-accent sm:text-3xl">
                      {idx === 0 ? (
                        <AnimatedCounter value={projectCount} padLength={2} />
                      ) : (
                        stat.value
                      )}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

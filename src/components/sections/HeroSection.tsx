import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";
import { PageTransition } from "@/components/motion/Reveal";
import { BLUR_DATA_URL, isRasterImage } from "@/lib/seo";
import type { SiteSettingsRow } from "@/types/database";

interface HeroSectionProps {
  settings: SiteSettingsRow | null;
}

export async function HeroSection({ settings }: HeroSectionProps) {
  const t = await getTranslations("hero");
  const locale = await getLocale();
  const isAr = locale === "ar";

  const name = settings
    ? isAr
      ? settings.owner_name_ar
      : settings.owner_name_en
    : t("name");

  const title = settings
    ? isAr
      ? settings.hero_title_ar
      : settings.hero_title_en
    : t("title");

  const photoUrl = settings?.profile_photo_url || "/me.png";
  const useBlur = isRasterImage(photoUrl);

  return (
    <section className="relative overflow-hidden border-b border-border-subtle/70 bg-blueprint-grid py-16 sm:py-24 lg:py-28">
      <Container size="lg">
        <PageTransition>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Name, Title, CTAs */}
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <h1 className="text-4xl font-bold tracking-tight text-text-heading sm:text-5xl lg:text-6xl">
              {name}
            </h1>

            <p className="font-mono text-sm tracking-wide text-accent sm:text-base">
              {title}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <span>{t("viewProjects")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t("contactMe")}</span>
              </a>

              {settings?.cv_url && (
                <a
                  href={settings.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "secondary", size: "lg" })}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t("downloadCv")}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Portrait in intentional dark-theme CAD frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -end-3 h-full w-full rounded-xl border border-accent/60 bg-accent/5"
              />
              <div className="relative overflow-hidden rounded-xl border border-accent/40 bg-white shadow-[0_0_45px_-12px_var(--accent-red-glow)]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={photoUrl}
                    alt={t("photoAlt")}
                    fill
                    priority
                    placeholder={useBlur ? "blur" : "empty"}
                    blurDataURL={useBlur ? BLUR_DATA_URL : undefined}
                    sizes="(max-width: 640px) 320px, 350px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
          </div>
        </PageTransition>
      </Container>
    </section>
  );
}

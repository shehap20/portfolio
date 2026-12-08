"use client";

import * as React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { CategoryRow } from "@/types/database";
import type { ProjectWithCategory } from "@/lib/queries/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { BLUR_DATA_URL, isRasterImage } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  projects: ProjectWithCategory[];
  categories: CategoryRow[];
}

export function ProjectsSection({ projects, categories }: ProjectsSectionProps) {
  const t = useTranslations("projects");
  const locale = useLocale();
  const isAr = locale === "ar";
  const [activeSlug, setActiveSlug] = React.useState<string>("all");

  const filteredProjects =
    activeSlug === "all"
      ? projects
      : projects.filter((p) => p.category?.slug === activeSlug);

  const tabSlugs = ["all", ...categories.map((c) => c.slug)];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabSlugs.indexOf(activeSlug);
    if (currentIndex === -1) return;

    const nextKeys = isAr ? ["ArrowLeft"] : ["ArrowRight"];
    const prevKeys = isAr ? ["ArrowRight"] : ["ArrowLeft"];

    let nextIndex: number | null = null;
    if (nextKeys.includes(e.key)) {
      nextIndex = (currentIndex + 1) % tabSlugs.length;
    } else if (prevKeys.includes(e.key)) {
      nextIndex = (currentIndex - 1 + tabSlugs.length) % tabSlugs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabSlugs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetSlug = tabSlugs[nextIndex];
      setActiveSlug(targetSlug);
      const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="projects"
      aria-label={t("title")}
      className="scroll-mt-20 border-b border-border-subtle/70 py-16 sm:py-20"
    >
      <Container size="lg">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              subtitle={t("subtitle")}
            />

            {/* Category Filters */}
            {categories.length > 0 && (
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label={t("title")}
                onKeyDown={handleTabKeyDown}
              >
                <button
                  type="button"
                  role="tab"
                  tabIndex={activeSlug === "all" ? 0 : -1}
                  aria-selected={activeSlug === "all"}
                  onClick={() => setActiveSlug("all")}
                  className={cn(
                    "rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    activeSlug === "all"
                      ? "border-accent bg-accent text-white"
                      : "border-border-subtle bg-bg-surface text-text-muted hover:border-accent/50 hover:text-text-heading"
                  )}
                >
                  {isAr ? "الكل" : "All"}
                </button>

                {categories.map((cat) => {
                  const isSelected = activeSlug === cat.slug;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      tabIndex={isSelected ? 0 : -1}
                      aria-selected={isSelected}
                      onClick={() => setActiveSlug(cat.slug)}
                      className={cn(
                        "rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isSelected
                          ? "border-accent bg-accent text-white"
                          : "border-border-subtle bg-bg-surface text-text-muted hover:border-accent/50 hover:text-text-heading"
                      )}
                    >
                      {isAr ? cat.name_ar : cat.name_en}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        {/* Projects Grid or Empty Fallback */}
        {filteredProjects.length === 0 ? (
          <Card className="mt-10">
            <CardContent className="py-10 text-center font-mono text-xs text-text-muted">
              {t("empty")}
            </CardContent>
          </Card>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const title = isAr ? project.title_ar : project.title_en;
              const thumb = project.thumbnail_url || "/projects/wishbone.svg";
              const useBlur = isRasterImage(thumb);

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <Card interactive className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-elevated">
                      <Image
                        src={thumb}
                        alt={title}
                        fill
                        placeholder={useBlur ? "blur" : "empty"}
                        blurDataURL={useBlur ? BLUR_DATA_URL : undefined}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-text-heading group-hover:text-accent transition-colors">
                          {title}
                        </h3>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent rtl:group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}

        <p className="mt-6 font-mono text-xs text-text-muted">
          * {t("note")}
        </p>
      </Container>
    </section>
  );
}

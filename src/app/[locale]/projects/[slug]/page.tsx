import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getProjectBySlug,
  getPublishedProjectSlugs,
  getSiteSettings,
} from "@/lib/queries/portfolio";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { PageTransition } from "@/components/motion/Reveal";
import { getSiteUrl } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({
      locale,
      slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — SHEHAP.ENG",
    };
  }

  const isAr = locale === "ar";
  const siteUrl = getSiteUrl();
  const title = isAr ? project.title_ar : project.title_en;
  const description = isAr ? project.summary_ar : project.summary_en;
  const canonicalUrl = `${siteUrl}/${locale}/projects/${slug}`;
  const rawThumb = project.thumbnail_url || "/projects/wishbone.svg";
  const ogImage = rawThumb.startsWith("http") ? rawThumb : `${siteUrl}${rawThumb}`;

  return {
    title: `${title} — SHEHAP.ENG`,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/en/projects/${slug}`,
        ar: `${siteUrl}/ar/projects/${slug}`,
        "x-default": `${siteUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      locale: isAr ? "ar_EG" : "en_US",
      title: `${title} — SHEHAP.ENG`,
      description,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — SHEHAP.ENG`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [project, settings] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const t = await getTranslations("projects");
  const isAr = locale === "ar";
  const siteUrl = getSiteUrl();

  const title = isAr ? project.title_ar : project.title_en;
  const summary = isAr ? project.summary_ar : project.summary_en;
  const categoryLabel = project.category
    ? isAr
      ? project.category.name_ar
      : project.category.name_en
    : "CAD";

  const galleryImages =
    project.images.length > 0
      ? project.images.map((img, idx) => ({
          url: img.url,
          alt:
            (isAr ? img.alt_ar : img.alt_en)?.trim() ||
            `${title} — ${idx + 1}`,
        }))
      : [
          {
            url: project.thumbnail_url || "/projects/wishbone.svg",
            alt: title,
          },
        ];

  const contactEmail = settings?.email || "shehaphussein488@gmail.com";
  const primaryImage = galleryImages[0]?.url || "/projects/wishbone.svg";
  const absoluteImage = primaryImage.startsWith("http")
    ? primaryImage
    : `${siteUrl}${primaryImage}`;

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: summary,
    url: `${siteUrl}/${locale}/projects/${slug}`,
    image: absoluteImage,
    keywords: [...project.tags, ...project.tools].join(", "),
    author: {
      "@type": "Person",
      name: "Shehap El-Din Hussein",
      url: `${siteUrl}/${locale}`,
    },
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      {project.model_url && (
        <Script
          type="module"
          src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
          strategy="lazyOnload"
        />
      )}

      <section className="py-12 sm:py-16">
        <Container size="lg">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{t("backToProjects")}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="flex flex-col gap-2">
              <Badge variant="accent" dot className="w-fit">
                {categoryLabel}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight text-text-heading sm:text-4xl">
                {title}
              </h1>
            </div>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                `CAD Model Request: ${project.title_en}`
              )}`}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t("requestModel")}</span>
            </a>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProjectGallery
                images={galleryImages}
                title={title}
                glbUrl={project.model_url ?? undefined}
                viewerLabel={t("viewerLabel")}
                viewerEmpty={t("viewerEmpty")}
              />
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <Card>
                <CardContent className="flex flex-col gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {t("summaryLabel")}
                  </span>
                  <p className="text-sm leading-relaxed text-text-body">
                    {summary}
                  </p>
                  <p className="pt-1 font-mono text-[11px] text-text-muted">
                    * {t("note")}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col gap-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {t("toolsLabel")}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="outline">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card corners>
                <CardContent className="flex flex-col gap-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {t("specsLabel")}
                  </span>
                  <dl className="divide-y divide-border-subtle/70">
                    {(project.specs ?? []).map((spec) => (
                      <div
                        key={spec.label_en}
                        className="flex items-center justify-between gap-4 py-2.5 text-xs"
                      >
                        <dt className="font-mono uppercase tracking-wider text-text-muted">
                          {isAr ? spec.label_ar : spec.label_en}
                        </dt>
                        <dd className="text-end font-medium text-text-heading">
                          {isAr ? spec.value_ar : spec.value_en}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

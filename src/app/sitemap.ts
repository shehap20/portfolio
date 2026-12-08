import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPublishedProjectSlugs } from "@/lib/queries/portfolio";
import { getSiteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const slugs = await getPublishedProjectSlugs();
  const now = new Date();

  const homeEntries: MetadataRoute.Sitemap = routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        en: `${siteUrl}/en`,
        ar: `${siteUrl}/ar`,
      },
    },
  }));

  const projectEntries: MetadataRoute.Sitemap = slugs.flatMap((slug) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en/projects/${slug}`,
          ar: `${siteUrl}/ar/projects/${slug}`,
        },
      },
    }))
  );

  return [...homeEntries, ...projectEntries];
}

import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import {
  getCategories,
  getPublishedProjects,
  getSiteSettings,
  getTools,
} from "@/lib/queries/portfolio";
import { getSiteUrl } from "@/lib/seo";

const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/${locale}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/en`,
        ar: `${siteUrl}/ar`,
        "x-default": `${siteUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      title: t("title"),
      description: t("description"),
      siteName: "SHEHAP.ENG",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [settings, categories, projects, tools] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getPublishedProjects(),
    getTools(),
  ]);

  const siteUrl = getSiteUrl();
  const isAr = locale === "ar";
  const sameAs = [settings?.linkedin, settings?.github].filter(
    (url): url is string => Boolean(url && url.startsWith("http"))
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shehap El-Din Hussein",
    alternateName: "شهاب الدين حسين",
    jobTitle: isAr
      ? settings?.hero_title_ar || "طالب هندسة أوتوترونكس | مصمم SolidWorks"
      : settings?.hero_title_en || "Autotronics Student | SolidWorks Designer",
    url: `${siteUrl}/${locale}`,
    email: `mailto:${settings?.email || "shehaphussein488@gmail.com"}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Higher Institute of Technology (HIT)",
    },
    affiliation: {
      "@type": "Organization",
      name: "HIT Racing Team (Formula Student UK)",
    },
    sameAs,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection settings={settings} />
      <AboutSection settings={settings} projectCount={projects.length} />
      <ServicesSection />
      <ProjectsSection projects={projects} categories={categories} />
      <ToolsSection tools={tools} />
      <ContactSection settings={settings} />
    </>
  );
}

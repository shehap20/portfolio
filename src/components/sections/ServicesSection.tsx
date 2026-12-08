import { getTranslations } from "next-intl/server";
import { Box, Code2, Compass, FileSpreadsheet } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/Reveal";

export async function ServicesSection() {
  const t = await getTranslations("services");

  const capabilities = [
    {
      icon: Box,
      title: t("card1Title"),
      desc: t("card1Desc"),
    },
    {
      icon: Compass,
      title: t("card2Title"),
      desc: t("card2Desc"),
    },
    {
      icon: FileSpreadsheet,
      title: t("card3Title"),
      desc: t("card3Desc"),
    },
    {
      icon: Code2,
      title: t("card4Title"),
      desc: t("card4Desc"),
    },
  ];

  return (
    <section
      id="services"
      aria-label={t("title")}
      className="scroll-mt-20 border-b border-border-subtle/70 bg-bg-surface/30 py-16 sm:py-20"
    >
      <Container size="lg">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </Reveal>

        <RevealStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.title} className="h-full">
                <Card interactive className="h-full p-5">
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-text-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-text-muted">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </Container>
    </section>
  );
}

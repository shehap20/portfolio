import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Box, Calculator, Cpu, DraftingCompass, Terminal } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AnimatedCounter, Reveal, RevealItem, RevealStagger } from "@/components/motion/Reveal";
import type { ToolRow } from "@/types/database";

const iconMap: Record<string, React.ElementType> = {
  solidworks: Box,
  vba: Terminal,
  autocad: DraftingCompass,
  matlab: Calculator,
  arduino: Cpu,
};

interface ToolsSectionProps {
  tools: ToolRow[];
}

export async function ToolsSection({ tools }: ToolsSectionProps) {
  const t = await getTranslations("tools");
  const locale = await getLocale();
  const isAr = locale === "ar";

  return (
    <section
      id="tools"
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

        {tools.length === 0 ? (
          <Card className="mt-10">
            <CardContent className="py-10 text-center font-mono text-xs text-text-muted">
              {t("empty")}
            </CardContent>
          </Card>
        ) : (
          <RevealStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = iconMap[tool.icon_url] ?? Box;
              const isUrl = tool.icon_url.startsWith("http") || tool.icon_url.startsWith("/");
              const isPrimary = tool.level >= 85;

              return (
                <RevealItem key={tool.id} className="h-full">
                  <Card interactive className="h-full p-5">
                    <CardContent className="flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border-subtle bg-bg-elevated text-accent">
                            {isUrl ? (
                              <Image
                                src={tool.icon_url}
                                alt={tool.name}
                                fill
                                sizes="40px"
                                className="object-contain p-1.5"
                              />
                            ) : (
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-text-heading">
                              {tool.name}
                            </h3>
                            <p className="text-xs text-text-muted">
                              {isAr ? tool.category_ar : tool.category_en}
                            </p>
                          </div>
                        </div>
                        <Badge variant={isPrimary ? "accent" : "outline"}>
                          {isAr ? tool.level_label_ar : tool.level_label}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3">
                        <div
                          className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-elevated"
                          role="progressbar"
                          aria-valuenow={tool.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${tool.name} proficiency`}
                        >
                          <div
                            className="h-full rounded-full bg-accent transition-all duration-700"
                            style={{ width: `${tool.level}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-text-muted">
                          <AnimatedCounter value={tool.level} suffix="%" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </RevealItem>
              );
            })}
          </RevealStagger>
        )}
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Box, Cpu, Download, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Design System Styleguide — SHEHAP.ENG",
  robots: {
    index: false,
    follow: false,
  },
};

const colorTokens = [
  { name: "Primary Red", token: "--accent-red", hex: "#E11D2E", swatchClass: "bg-[#E11D2E]" },
  { name: "Charcoal Primary", token: "--bg-primary (dark)", hex: "#0F1012", swatchClass: "bg-[#0F1012]" },
  { name: "Charcoal Surface", token: "--bg-surface (dark)", hex: "#17181B", swatchClass: "bg-[#17181B]" },
  { name: "Mid Grey Border", token: "--border-subtle (dark)", hex: "#2A2C31", swatchClass: "bg-[#2A2C31]" },
  { name: "Mid Grey Muted", token: "--text-muted (dark)", hex: "#8A8F98", swatchClass: "bg-[#8A8F98]" },
  { name: "Light Grey Body", token: "--text-body (dark)", hex: "#D7D9DE", swatchClass: "bg-[#D7D9DE]" },
  { name: "Pure White Heading", token: "--text-heading (dark)", hex: "#FFFFFF", swatchClass: "bg-[#FFFFFF]" },
];

export default async function StyleguidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("styleguide");

  return (
    <div className="py-16 sm:py-20">
      <Container size="lg">
        {/* Page Header */}
        <div className="border-b border-border-subtle pb-10">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </div>

        <div className="mt-14 flex flex-col gap-20">
          {/* 01. Colors */}
          <section aria-labelledby="sg-colors" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("colors.eyebrow")}
              title={t("colors.title")}
              subtitle={t("colors.subtitle")}
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {colorTokens.map((c) => (
                <Card key={c.name} className="p-4">
                  <div
                    className={`mb-3 h-16 w-full rounded-sm border border-border-subtle ${c.swatchClass}`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-text-heading">
                      {c.name}
                    </span>
                    <span className="font-mono text-xs text-accent">{c.hex}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-text-muted">
                    {c.token}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          {/* 02. Typography */}
          <section aria-labelledby="sg-typography" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("typography.eyebrow")}
              title={t("typography.title")}
              subtitle={t("typography.subtitle")}
            />
            <Card>
              <CardContent className="flex flex-col gap-6 divide-y divide-border-subtle">
                <div className="pb-4">
                  <span className="font-mono text-xs text-text-muted">
                    DISPLAY / H1 — 48px Bold
                  </span>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-text-heading sm:text-5xl">
                    Autotronics &amp; SolidWorks CAD
                  </p>
                </div>
                <div className="py-4">
                  <span className="font-mono text-xs text-text-muted">
                    HEADING / H2 — 30px Bold
                  </span>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-text-heading sm:text-3xl">
                    Planetary Gearbox Assembly — Rev 2.4
                  </p>
                </div>
                <div className="py-4">
                  <span className="font-mono text-xs text-text-muted">
                    BODY — 16px Regular
                  </span>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-text-body">
                    Parametric 3D part modeling, interference-checked mechanical assemblies,
                    ISO/GD&amp;T technical drawings, and SolidWorks VBA macros that automate
                    BOM exports and batch sheet generation.
                  </p>
                </div>
                <div className="pt-4">
                  <span className="font-mono text-xs text-text-muted">
                    TECHNICAL MONO — JetBrains Mono 12px
                  </span>
                  <p className="mt-2 font-mono text-xs tracking-wider text-accent">
                    TOLERANCE: ±0.02 MM // MATERIAL: 6061-T6 ALUMINUM // MASS: 1.48 KG
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 03. Buttons */}
          <section aria-labelledby="sg-buttons" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("buttons.eyebrow")}
              title={t("buttons.title")}
              subtitle={t("buttons.subtitle")}
            />
            <Card>
              <CardContent className="flex flex-col gap-8">
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-muted">
                    Variants
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary">Primary Action</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-muted">
                    Sizes &amp; Icons
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm" leftIcon={<Wrench className="h-3.5 w-3.5" />}>
                      Small (sm)
                    </Button>
                    <Button
                      size="md"
                      rightIcon={<ArrowRight className="h-4 w-4 rtl:rotate-180" />}
                    >
                      Medium (md)
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      leftIcon={<Download className="h-4 w-4" />}
                    >
                      Large (lg)
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-muted">
                    States
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button isLoading>Generating DXF...</Button>
                    <Button disabled>Disabled</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 04. Badges */}
          <section aria-labelledby="sg-badges" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("badges.eyebrow")}
              title={t("badges.title")}
              subtitle={t("badges.subtitle")}
            />
            <Card>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Badge variant="default">SolidWorks 2024</Badge>
                <Badge variant="accent" dot>
                  Active Assembly
                </Badge>
                <Badge variant="outline">VBA Automation</Badge>
                <Badge variant="muted">MATLAB / Simulink</Badge>
                <Badge variant="accent">ISO 2768-mK</Badge>
              </CardContent>
            </Card>
          </section>

          {/* 05. Cards */}
          <section aria-labelledby="sg-cards" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("cards.eyebrow")}
              title={t("cards.title")}
              subtitle={t("cards.subtitle")}
            />
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    STANDARD
                  </Badge>
                  <CardTitle className="mt-2">Static Surface Card</CardTitle>
                  <CardDescription>
                    Clean 1px border on #17181B surface for structured specifications.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  Used for education history, tool specifications, and technical notes.
                </CardContent>
              </Card>

              <Card interactive>
                <CardHeader>
                  <Badge variant="accent" dot className="w-fit">
                    INTERACTIVE
                  </Badge>
                  <CardTitle className="mt-2 flex items-center gap-2">
                    <Box className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Hover Red Glow</span>
                  </CardTitle>
                  <CardDescription>
                    Subtle border highlight and radial shadow on hover.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  Used for clickable project cards and service capability blocks.
                </CardContent>
                <CardFooter>
                  <span className="font-mono text-xs text-accent">
                    VIEW ASSEMBLY →
                  </span>
                </CardFooter>
              </Card>

              <Card interactive corners>
                <CardHeader>
                  <Badge variant="default" className="w-fit">
                    CAD FRAME
                  </Badge>
                  <CardTitle className="mt-2 flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Corner Registration</span>
                  </CardTitle>
                  <CardDescription>
                    Drafting-sheet corner ticks paired with interactive glow.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  Reserved for featured assemblies, key stats, and hero spec panels.
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 06. Section Headings */}
          <section aria-labelledby="sg-headings" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("headings.eyebrow")}
              title={t("headings.title")}
              subtitle={t("headings.subtitle")}
            />
            <Card className="flex flex-col gap-10">
              <div className="border-b border-border-subtle pb-8">
                <SectionHeading
                  eyebrow="ALIGN // START"
                  title="Left-Aligned Section Header"
                  subtitle="Default alignment for content-dense engineering sections."
                />
              </div>
              <SectionHeading
                align="center"
                eyebrow="ALIGN // CENTER"
                title="Centered Section Header"
                subtitle="Used for focal showcases and call-to-action bands."
              />
            </Card>
          </section>

          {/* 07. Blueprint Motif */}
          <section aria-labelledby="sg-blueprint" className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t("blueprint.eyebrow")}
              title={t("blueprint.title")}
              subtitle={t("blueprint.subtitle")}
            />
            <div className="relative overflow-hidden rounded-sm border border-border-subtle bg-bg-surface bg-blueprint-grid-fine p-8 sm:p-12">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    DWG NO. HIT-AUTO-042
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-text-heading">
                    Major/Minor Drafting Grid Specimen
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    24px minor pitch · 96px major pitch · adapts automatically to Dark &amp; Light themes.
                  </p>
                </div>
                <Badge variant="outline">SCALE 1:1</Badge>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}

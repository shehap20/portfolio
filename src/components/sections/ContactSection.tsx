"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { submitContactMessage } from "@/app/actions/contact";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteSettingsRow } from "@/types/database";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ContactSectionProps {
  settings: SiteSettingsRow | null;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const t = useTranslations("contact");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState(""); // Honeypot
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPending) return;
    setError(null);
    setFieldErrors({});
    setSubmitted(false);

    const nextFieldErrors: typeof fieldErrors = {};
    if (name.trim().length < 2) nextFieldErrors.name = t("errorRequired");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) nextFieldErrors.email = t("errorEmail");
    if (subject.trim().length < 2) nextFieldErrors.subject = t("errorRequired");
    if (message.trim().length < 5) nextFieldErrors.message = t("errorRequired");

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setError(nextFieldErrors.email && Object.keys(nextFieldErrors).length === 1 ? t("errorEmail") : t("errorRequired"));
      return;
    }

    startTransition(async () => {
      try {
        const res = await submitContactMessage({
          name,
          email,
          subject,
          message,
          website,
        });

        if (res.ok) {
          setSubmitted(true);
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
          setWebsite("");
          setFieldErrors({});
        } else if (res.code === "rate_limit") {
          setError(t("errorRateLimit"));
        } else if (res.code === "validation") {
          setError(t("errorRequired"));
        } else {
          setError(t("errorServer"));
        }
      } catch {
        setError(t("errorServer"));
      }
    });
  };

  const contactEmail = settings?.email || "shehaphussein488@gmail.com";
  const whatsappUrl = settings?.whatsapp || "https://wa.me/201091424332";
  const linkedinUrl = settings?.linkedin || "https://www.linkedin.com";
  const githubUrl = settings?.github || "https://github.com";

  const channels = [
    {
      label: t("emailTitle"),
      value: contactEmail,
      href: `mailto:${contactEmail}`,
      icon: Mail,
    },
    {
      label: t("whatsappTitle"),
      value: "+20 109 142 4332",
      href: whatsappUrl,
      icon: MessageSquare,
    },
    {
      label: t("linkedinTitle"),
      value: "LinkedIn",
      href: linkedinUrl,
      icon: LinkedinIcon,
    },
    {
      label: t("githubTitle"),
      value: "GitHub",
      href: githubUrl,
      icon: GithubIcon,
    },
  ];

  const inputClasses =
    "w-full rounded-sm border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  return (
    <section id="contact" aria-label={t("title")} className="scroll-mt-20 py-16 sm:py-20">
      <Container size="lg">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardContent>
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {/* Honeypot field for bot detection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      {t("nameLabel")}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("namePlaceholder")}
                      className={inputClasses}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                      required
                    />
                    {fieldErrors.name && (
                      <span id="contact-name-error" className="font-mono text-[11px] text-accent">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      {t("emailLabel")}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("emailPlaceholder")}
                      className={inputClasses}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      required
                    />
                    {fieldErrors.email && (
                      <span id="contact-email-error" className="font-mono text-[11px] text-accent">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-subject" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {t("subjectLabel")}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t("subjectPlaceholder")}
                    className={inputClasses}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                    required
                  />
                  {fieldErrors.subject && (
                    <span id="contact-subject-error" className="font-mono text-[11px] text-accent">
                      {fieldErrors.subject}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {t("messageLabel")}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t("messagePlaceholder")}
                    className={inputClasses}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    required
                  />
                  {fieldErrors.message && (
                    <span id="contact-message-error" className="font-mono text-[11px] text-accent">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                {error && (
                  <p role="alert" className="font-mono text-xs text-accent">
                    {error}
                  </p>
                )}

                {submitted && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/10 px-3 py-2 text-xs text-text-heading"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{t("success")}</span>
                  </div>
                )}

                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isPending}
                    isLoading={isPending}
                    rightIcon={<Send className="h-4 w-4 rtl:-scale-x-100" />}
                  >
                    {isPending ? t("sending") : t("submit")}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">
              {t("directTitle")}
            </h3>
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <Card interactive className="p-4">
                    <CardContent className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-bg-elevated text-accent transition-colors group-hover:border-accent/50">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          {ch.label}
                        </p>
                        <p className="truncate text-sm font-medium text-text-heading group-hover:text-accent transition-colors">
                          {ch.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              );
            })}
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

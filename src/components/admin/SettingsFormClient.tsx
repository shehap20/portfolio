"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FileText, Save } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FormField, adminInputClass } from "@/components/admin/FormField";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useToast } from "@/components/admin/ToastProvider";
import { updateSiteSettingsAction } from "@/app/actions/admin";
import type { SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils";

type SettingsTab = "hero" | "about" | "contact" | "files";

export function SettingsFormClient({
  initialSettings,
}: {
  initialSettings: SiteSettingsRow | null;
}) {
  const router = useRouter();
  const toast = useToast();
  const [tab, setTab] = React.useState<SettingsTab>("hero");
  const [saving, setSaving] = React.useState(false);

  const [ownerNameEn, setOwnerNameEn] = React.useState(
    initialSettings?.owner_name_en ?? "Shehap El-Din Hussein"
  );
  const [ownerNameAr, setOwnerNameAr] = React.useState(
    initialSettings?.owner_name_ar ?? "شهاب الدين حسين"
  );
  const [heroTitleEn, setHeroTitleEn] = React.useState(
    initialSettings?.hero_title_en ?? "Autotronics Student | SolidWorks Designer"
  );
  const [heroTitleAr, setHeroTitleAr] = React.useState(
    initialSettings?.hero_title_ar ?? "طالب هندسة أوتوترونكس | مصمم SolidWorks"
  );
  const [heroTaglineEn, setHeroTaglineEn] = React.useState(
    initialSettings?.hero_tagline_en ?? ""
  );
  const [heroTaglineAr, setHeroTaglineAr] = React.useState(
    initialSettings?.hero_tagline_ar ?? ""
  );
  const [aboutEn, setAboutEn] = React.useState(initialSettings?.about_en ?? "");
  const [aboutAr, setAboutAr] = React.useState(initialSettings?.about_ar ?? "");
  const [email, setEmail] = React.useState(
    initialSettings?.email ?? "shehaphussein488@gmail.com"
  );
  const [whatsapp, setWhatsapp] = React.useState(
    initialSettings?.whatsapp ?? "https://wa.me/201091424332"
  );
  const [linkedin, setLinkedin] = React.useState(initialSettings?.linkedin ?? "");
  const [github, setGithub] = React.useState(initialSettings?.github ?? "");
  const [cvUrl, setCvUrl] = React.useState(initialSettings?.cv_url ?? "");
  const [profilePhotoUrl, setProfilePhotoUrl] = React.useState(
    initialSettings?.profile_photo_url ?? "/me.png"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const res = await updateSiteSettingsAction({
      owner_name_en: ownerNameEn,
      owner_name_ar: ownerNameAr,
      hero_title_en: heroTitleEn,
      hero_title_ar: heroTitleAr,
      hero_tagline_en: heroTaglineEn,
      hero_tagline_ar: heroTaglineAr,
      about_en: aboutEn,
      about_ar: aboutAr,
      email,
      whatsapp,
      linkedin,
      github,
      cv_url: cvUrl,
      profile_photo_url: profilePhotoUrl,
    });

    setSaving(false);
    if (res.ok) {
      toast.success("Site settings saved and public pages revalidated.");
      router.refresh();
    } else {
      toast.error(res.error);
    }
  };

  const tabs: { key: SettingsTab; label: string }[] = [
    { key: "hero", label: "Hero" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact & Social" },
    { key: "files", label: "Files (Photo & CV)" },
  ];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-heading">
            Site Settings
          </h1>
          <p className="font-mono text-xs text-text-muted">
            Manage bilingual hero, about, social links, profile photo, and CV.
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          isLoading={saving}
          leftIcon={<Save className="h-4 w-4" />}
        >
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-3" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
              tab === t.key
                ? "border-accent bg-accent text-white"
                : "border-border-subtle bg-bg-surface text-text-muted hover:text-text-heading"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card>
        <CardContent className="flex flex-col gap-5">
          {tab === "hero" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Owner Name (EN)" htmlFor="s-name-en" required>
                  <input
                    id="s-name-en"
                    required
                    value={ownerNameEn}
                    onChange={(e) => setOwnerNameEn(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Owner Name (AR)" htmlFor="s-name-ar" required>
                  <input
                    id="s-name-ar"
                    dir="rtl"
                    required
                    value={ownerNameAr}
                    onChange={(e) => setOwnerNameAr(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Hero Title (EN)" htmlFor="s-title-en" required>
                  <input
                    id="s-title-en"
                    required
                    value={heroTitleEn}
                    onChange={(e) => setHeroTitleEn(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Hero Title (AR)" htmlFor="s-title-ar" required>
                  <input
                    id="s-title-ar"
                    dir="rtl"
                    required
                    value={heroTitleAr}
                    onChange={(e) => setHeroTitleAr(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Hero Tagline (EN)" htmlFor="s-tag-en">
                  <input
                    id="s-tag-en"
                    value={heroTaglineEn}
                    onChange={(e) => setHeroTaglineEn(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
                <FormField label="Hero Tagline (AR)" htmlFor="s-tag-ar">
                  <input
                    id="s-tag-ar"
                    dir="rtl"
                    value={heroTaglineAr}
                    onChange={(e) => setHeroTaglineAr(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
              </div>
            </>
          )}

          {tab === "about" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="About Summary (EN)" htmlFor="s-about-en">
                <textarea
                  id="s-about-en"
                  rows={4}
                  value={aboutEn}
                  onChange={(e) => setAboutEn(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
              <FormField label="About Summary (AR)" htmlFor="s-about-ar">
                <textarea
                  id="s-about-ar"
                  dir="rtl"
                  rows={4}
                  value={aboutAr}
                  onChange={(e) => setAboutAr(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
            </div>
          )}

          {tab === "contact" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Email" htmlFor="s-email" required>
                <input
                  id="s-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
              <FormField label="WhatsApp URL" htmlFor="s-wa">
                <input
                  id="s-wa"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
              <FormField label="LinkedIn URL" htmlFor="s-li">
                <input
                  id="s-li"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
              <FormField label="GitHub URL" htmlFor="s-gh">
                <input
                  id="s-gh"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
            </div>
          )}

          {tab === "files" && (
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Profile Photo */}
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  Profile Photo (Hero)
                </span>
                {profilePhotoUrl && (
                  <div className="relative h-48 w-40 overflow-hidden rounded-sm border border-border-subtle bg-white">
                    <Image
                      src={profilePhotoUrl}
                      alt="Profile preview"
                      fill
                      sizes="160px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <ImageUploader
                  bucket="site-assets"
                  folder="profile"
                  label="Upload new profile photo"
                  onUploaded={({ url }) => {
                    setProfilePhotoUrl(url);
                    toast.success("Profile photo uploaded. Click Save Settings to apply.");
                  }}
                  onError={(msg) => toast.error(msg)}
                />
              </div>

              {/* CV PDF */}
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  CV / Resume (PDF)
                </span>
                {cvUrl ? (
                  <div className="flex items-center justify-between gap-3 rounded-sm border border-border-subtle bg-bg-primary p-3">
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 truncate font-mono text-xs text-accent hover:underline"
                    >
                      <FileText className="h-4 w-4 shrink-0" />
                      <span className="truncate">{cvUrl}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setCvUrl("")}
                      className="font-mono text-xs text-text-muted hover:text-accent cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <p className="font-mono text-xs text-text-muted">
                    No CV uploaded. &ldquo;Download CV&rdquo; button is hidden on the hero until uploaded.
                  </p>
                )}

                <ImageUploader
                  bucket="cv"
                  folder="cv"
                  accept="application/pdf,.pdf"
                  label="Upload CV (PDF)"
                  hint="PDF document, max 10MB"
                  onUploaded={({ url }) => {
                    setCvUrl(url);
                    toast.success("CV uploaded. Click Save Settings to publish.");
                  }}
                  onError={(msg) => toast.error(msg)}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  );
}

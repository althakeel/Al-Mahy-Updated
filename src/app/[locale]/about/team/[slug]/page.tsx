import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReactNode } from "react";
import { Locale } from "@/lib/translations";
import { getAllTeamSlugs, getTeamMemberBySlug } from "@/lib/teamMembers";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import CTA from "@/components/CTA";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllTeamSlugs();
  return ["en", "ar"].flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return { title: "Team Member | Almahy" };

  const isArabic = locale === "ar";
  return {
    title: `${isArabic ? member.nameAr : member.nameEn} | Almahy Legal Services`,
    description: isArabic ? member.casesDetailAr : member.casesDetailEn,
  };
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center border border-brand-border text-brand-ink transition hover:border-brand-accent hover:text-brand-accent"
    >
      {children}
    </a>
  );
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const lang: Locale = locale === "ar" ? "ar" : "en";
  const isArabic = lang === "ar";
  const member = getTeamMemberBySlug(slug);

  if (!member) notFound();

  const name = isArabic ? member.nameAr : member.nameEn;
  const position = isArabic ? member.positionAr : member.positionEn;
  const casesHandled = isArabic ? member.casesHandledDisplayAr : member.casesHandledDisplayEn;
  const casesInProgress = isArabic ? member.casesInProgressAr : member.casesInProgressEn;
  const casesDetail = isArabic ? member.casesDetailAr : member.casesDetailEn;
  const practiceAreas = isArabic ? member.practiceAreasAr : member.practiceAreasEn;
  const highlights = isArabic ? member.highlightsAr : member.highlightsEn;
  const overview = isArabic ? member.overviewAr : member.overviewEn;
  const credentials = isArabic ? member.credentialsAr : member.credentialsEn;
  const phoneHref = member.phone.replace(/[^\d+]/g, "");
  const whatsappHref = `https://wa.me/${phoneHref.replace(/^\+/, "")}?text=${encodeURIComponent(
    isArabic ? `مرحباً، أرغب في التواصل مع ${member.nameAr}.` : `Hello, I would like to connect with ${member.nameEn}.`,
  )}`;

  return (
    <div dir={isArabic ? "rtl" : "ltr"} lang={lang} className="bg-white">
      <section className="border-b border-brand-border bg-brand-paper py-16 md:py-20">
        <Container>
          <nav className="mb-8 text-sm text-brand-ink-muted">
            <Link href={`/${lang}`} className="transition hover:text-brand-accent">
              {isArabic ? "الرئيسية" : "Home"}
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/${lang}/about`} className="transition hover:text-brand-accent">
              {isArabic ? "من نحن" : "About us"}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-brand-ink">{name}</span>
          </nav>

          <SectionHeader
            eyebrow={isArabic ? "فريقنا" : "Our Team"}
            title={name}
            description={position}
          />
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
          <aside className="h-fit border border-brand-border bg-brand-paper">
            <img src={member.photo} alt={name} className="aspect-[3/4] w-full object-cover object-top" />
            <div className="border-t border-brand-border px-5 py-5">
              <div className="space-y-3 text-sm">
                <a
                  href={`tel:${phoneHref}`}
                  className="flex items-center gap-2 text-brand-ink-muted transition hover:text-brand-accent"
                >
                  <span>{member.phone}</span>
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-brand-ink-muted transition hover:text-brand-accent"
                >
                  <span>{member.email}</span>
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <SocialIcon href={`mailto:${member.email}`} label="Email">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16v10H4z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
                  </svg>
                </SocialIcon>
                <SocialIcon href={`tel:${phoneHref}`} label="Phone">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.5 4h2l1.5 5-2 1.2a11 11 0 0 0 5.3 5.3L14.5 14l5 1.5v2A2.5 2.5 0 0 1 17 20C10.4 20 4 13.6 4 7a2.5 2.5 0 0 1 2.5-3Z"
                    />
                  </svg>
                </SocialIcon>
                <SocialIcon href={whatsappHref} label="WhatsApp">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.09.61 4.07 1.76 5.77L2 22l4.45-1.17a9.9 9.9 0 0 0 5.59 1.71h.01c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.87 14.13c-.25.7-1.45 1.34-2 1.42-.5.08-1.16.12-1.87-.12-.43-.15-1-.48-1.73-.94-3.04-2.01-5.02-4.98-5.17-5.21-.15-.23-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.63.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.48.13.66-.08.18-.2.76-.89.97-1.2.2-.3.41-.25.69-.15.28.1 1.77.83 2.07.98.3.15.5.23.57.35.08.13.08.75-.17 1.45Z" />
                  </svg>
                </SocialIcon>
                {member.linkedin ? (
                  <SocialIcon href={member.linkedin} label="LinkedIn">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      <path d="M6.94 6.5A1.94 1.94 0 1 1 5 4.56 1.94 1.94 0 0 1 6.94 6.5ZM5.2 8.47H8.7V19.5H5.2ZM10.44 8.47H13.86V9.9h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47V19.5h-3.5v-5.34c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V19.5h-3.5Z" />
                    </svg>
                  </SocialIcon>
                ) : null}
              </div>
            </div>
          </aside>

          <div className="space-y-12">
            <section className="border-t border-brand-border pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                {isArabic ? "سجل القضايا" : "Case Record"}
              </p>
              <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm text-brand-ink-muted">
                    {isArabic ? "القضايا التي تولاها" : "Cases Handled"}
                  </p>
                  <p className="mt-1 font-display text-5xl font-medium text-brand-accent">{casesHandled}</p>
                </div>
                <div className="border border-brand-border bg-brand-paper px-5 py-4 sm:flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">
                    {isArabic ? "قضايا قيد الإجراء" : "Cases In Process"}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted">{casesInProgress}</p>
                </div>
              </div>
              <p className="mt-6 text-base leading-relaxed text-brand-ink-muted">{casesDetail}</p>
            </section>

            <section className="border-t border-brand-border pt-8">
              <h2 className="font-display text-2xl font-medium text-brand-ink">
                {isArabic ? "مجالات العمل" : "Practice Areas"}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {practiceAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-brand-border px-4 py-2 text-sm text-brand-ink-muted"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </section>

            <section className="border-t border-brand-border pt-8">
              <h2 className="font-display text-2xl font-medium text-brand-ink">
                {isArabic ? "المسؤوليات الرئيسية" : "Key Responsibilities"}
              </h2>
              <ul className="mt-4 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-brand-ink-muted">
                    <span className="mt-2 h-px w-4 shrink-0 bg-brand-accent" aria-hidden="true" />
                    <span className="text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {credentials?.length ? (
              <section className="border-t border-brand-border pt-8">
                <h2 className="font-display text-2xl font-medium text-brand-ink">
                  {isArabic ? "التعليم والشهادات" : "Education & Certifications"}
                </h2>
                <div className="mt-5 space-y-4">
                  {credentials.map((item) => (
                    <div key={`${item.institution}-${item.certificate}`} className="border border-brand-border p-5">
                      <p className="font-display text-lg font-medium text-brand-ink">{item.institution}</p>
                      <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted">{item.certificate}</p>
                      {item.date ? (
                        <p className="mt-2 text-sm font-medium text-brand-accent">{item.date}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="border-t border-brand-border pt-8">
              <h2 className="font-display text-2xl font-medium text-brand-ink">
                {isArabic ? "نبذة مهنية" : "Professional Overview"}
              </h2>
              <div className="mt-4 space-y-4">
                {overview.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-brand-ink-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <Button href={`/${lang}/about`} variant="secondary">
              {isArabic ? "العودة إلى الفريق" : "Back to team"}
            </Button>
          </div>
        </div>
      </Container>

      <CTA locale={lang} />
    </div>
  );
}




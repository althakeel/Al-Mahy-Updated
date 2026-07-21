import type { ReactNode } from "react";
import { Locale } from "@/lib/translations";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import CTA from "@/components/CTA";

interface Capability {
  title: string;
  description?: string;
}

interface ServiceLandingLayoutProps {
  locale: Locale;
  title: ReactNode;
  description?: ReactNode;
  imageSrc: string;
  imageAlt?: string;
  introTitle?: ReactNode;
  introBody?: ReactNode;
  capabilities?: Capability[];
  capabilitiesTitle?: ReactNode;
  ctaHref?: string;
  ctaLabel?: string;
  children?: ReactNode;
}

export default function ServiceLandingLayout({
  locale,
  title,
  description,
  imageSrc,
  imageAlt = "",
  introTitle,
  introBody,
  capabilities = [],
  capabilitiesTitle,
  ctaHref,
  ctaLabel,
  children,
}: ServiceLandingLayoutProps) {
  const isRTL = locale === "ar";

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      <PageHero
        brand="Almahy"
        title={title}
        description={description}
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        isRTL={isRTL}
        compact
        ctaHref={ctaHref}
        ctaLabel={ctaLabel}
      />

      {introTitle || introBody ? (
        <section className="bg-white py-16 md:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
              <div>{introTitle ? <SectionHeader title={introTitle} /> : null}</div>
              {introBody ? (
                <div className="text-base leading-relaxed text-brand-ink-muted md:text-lg">
                  {typeof introBody === "string" ? <p>{introBody}</p> : introBody}
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {capabilities.length > 0 ? (
        <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
          <Container>
            {capabilitiesTitle ? (
              <SectionHeader title={capabilitiesTitle} className="mb-12" />
            ) : null}
            <ul className="grid gap-0 sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <li
                  key={`${capability.title}-${index}`}
                  className="border-t border-brand-border py-6 pe-6"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-2 h-px w-6 shrink-0 bg-brand-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-medium text-brand-ink md:text-xl">
                        {capability.title}
                      </h3>
                      {capability.description ? (
                        <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted md:text-base">
                          {capability.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {children}

      <CTA locale={locale} />
    </div>
  );
}

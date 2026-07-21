'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Locale } from '@/lib/translations';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';

type ServiceIcon = 'scales' | 'building' | 'seal' | 'calculator' | 'passport' | 'report';

interface PracticeService {
  slug: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

interface ServicesPracticeGridProps {
  locale: Locale;
  services: PracticeService[];
  eyebrow: string;
  title: string;
  description: string;
  learnMore: string;
}

function ServiceIconGraphic({ icon }: { icon: ServiceIcon }) {
  const paths: Record<ServiceIcon, ReactNode> = {
    scales: (
      <>
        <path d="M12 3v18" />
        <path d="M7 7h10" />
        <path d="M7 7l-3.5 7a3.5 3.5 0 107 0L7 7z" />
        <path d="M17 7l-3.5 7a3.5 3.5 0 107 0L17 7z" />
        <path d="M9 21h6" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V7l8-4 8 4v14" />
        <path d="M9 21V11h6v10" />
        <path d="M9 14h6M9 17h6" />
        <path d="M7 10h.01M17 10h.01" />
      </>
    ),
    seal: (
      <>
        <circle cx="12" cy="11" r="5" />
        <path d="M12 6.5V4M12 17.5V20" />
        <path d="M7.5 8.2L5.8 6.5M16.5 8.2l1.7-1.7M7.5 13.8L5.8 15.5M16.5 13.8l1.7 1.7" />
        <path d="M9.2 18.5l-1 2.5L12 19.5l3.8 1.5-1-2.5" />
      </>
    ),
    calculator: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8" />
        <path d="M8 11h2M12 11h2M16 11h1" />
        <path d="M8 14h2M12 14h2M16 14h1" />
        <path d="M8 17h2M12 17h2M16 17h1" />
      </>
    ),
    passport: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="1.5" />
        <circle cx="12" cy="10" r="2.75" />
        <path d="M9.5 10a4 4 0 004 0" />
        <path d="M9 15.5h6M10 18h4" />
      </>
    ),
    report: (
      <>
        <path d="M8 3h6l4 4v14H8V3z" />
        <path d="M14 3v4h4" />
        <path d="M10 12h6M10 15h6M10 18h4" />
        <path d="M10 9.5l1.2 1.2L13.5 8" />
      </>
    ),
  };

  return (
    <svg
      className="h-8 w-8"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[icon]}
    </svg>
  );
}

export default function ServicesPracticeGrid({
  locale,
  services,
  eyebrow,
  title,
  description,
  learnMore,
}: ServicesPracticeGridProps) {
  return (
    <section className="bg-[#f7f4ee] py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-12"
          />
        </ScrollReveal>

        <div className="depth-scene grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.slug} delay={index * 90} variant="up">
              <Link
                href={`/${locale}/${service.slug}`}
                className="depth-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8e1d6] bg-white p-7 shadow-[0_12px_35px_rgba(40,31,16,0.06)] transition-all duration-500 hover:border-[#C9A84C]/50 md:p-8"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-start scale-x-0 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A84C]/35 bg-[#C9A84C]/10 text-[#9a7928] transition-all duration-500 group-hover:scale-105 group-hover:border-[#C9A84C]/70 group-hover:bg-[#C9A84C]/18 group-hover:text-[#C9A84C]">
                  <ServiceIconGraphic icon={service.icon} />
                </span>

                <h3 className="mb-3 font-display text-xl font-semibold tracking-tight text-[#14110f] transition-colors duration-300 group-hover:text-[#9a7928] md:text-2xl">
                  {service.title}
                </h3>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-[#5c574f] md:text-base">
                  {service.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#9a7928] transition-all duration-300 group-hover:gap-3 group-hover:text-[#C9A84C]">
                  {learnMore}
                  <svg
                    className="h-4 w-4 rtl:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

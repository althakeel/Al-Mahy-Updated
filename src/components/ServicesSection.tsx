'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Locale } from '@/lib/translations';
import ScrollReveal from '@/components/ScrollReveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface ServicesSectionProps {
  locale: Locale;
}

type ServiceIcon = 'scales' | 'building' | 'seal' | 'calculator' | 'passport' | 'report';

const servicesData = {
  en: {
    eyebrow: 'Our Services',
    title: 'Almahy Legal Services',
    learnMore: 'Learn More',
    services: [
      {
        title: 'LEGAL SERVICES',
        description:
          'Expert legal consultation, contract drafting, dispute resolution, and strategic advice for individuals and businesses across the UAE.',
        url: '/legal-services',
        icon: 'scales' as ServiceIcon,
      },
      {
        title: 'CORPORATE SERVICES',
        description:
          'Company formation, licensing, governance, compliance, and ongoing corporate support for startups, SMEs, and established firms.',
        url: '/corporate-services',
        icon: 'building' as ServiceIcon,
      },
      {
        title: 'NOTARY PUBLIC SERVICES',
        description:
          'Power of attorney, document notarization, attestations, and certifications prepared to meet UAE legal requirements.',
        url: '/notary-public-services',
        icon: 'seal' as ServiceIcon,
      },
      {
        title: 'ACCOUNTING SERVICES',
        description:
          'Bookkeeping, VAT, corporate tax, payroll, and financial reporting to keep your business accurate and compliant.',
        url: '/accounting-services',
        icon: 'calculator' as ServiceIcon,
      },
      {
        title: 'SECOND PASSPORT',
        description:
          'Guidance on residency and citizenship-by-investment programs, from eligibility review through application support.',
        url: '/second-passport',
        icon: 'passport' as ServiceIcon,
      },
      {
        title: 'EXPERT REPORTS',
        description:
          'Professional expert reports and legal documentation for disputes, arbitration, insurance claims, and court proceedings.',
        url: '/expert-reports',
        icon: 'report' as ServiceIcon,
      },
    ],
  },
  ar: {
    eyebrow: 'خدماتنا',
    title: 'خدمات المحي القانونية',
    learnMore: 'اعرف المزيد',
    services: [
      {
        title: 'الخدمات القانونية',
        description:
          'استشارات قانونية وصياغة عقود وحل نزاعات ودعم استراتيجي للأفراد والشركات في جميع أنحاء الإمارات.',
        url: '/legal-services',
        icon: 'scales' as ServiceIcon,
      },
      {
        title: 'خدمات الشركات',
        description:
          'تأسيس الشركات والترخيص والحوكمة والامتثال والدعم المؤسسي المستمر للشركات الناشئة والمؤسسات.',
        url: '/corporate-services',
        icon: 'building' as ServiceIcon,
      },
      {
        title: 'خدمات الكاتب العدل',
        description:
          'توكيلات وتوثيق مستندات وتصديقات وإقرارات بما يتوافق مع المتطلبات القانونية في الإمارات.',
        url: '/notary-public-services',
        icon: 'seal' as ServiceIcon,
      },
      {
        title: 'خدمات المحاسبة',
        description:
          'مسك دفاتر وضريبة القيمة المضافة والضريبة على الشركات وكشوف الرواتب والتقارير المالية بدقة وامتثال.',
        url: '/accounting-services',
        icon: 'calculator' as ServiceIcon,
      },
      {
        title: 'الجواز الثاني',
        description:
          'إرشاد حول برامج الإقامة والجنسية بالاستثمار، من تقييم الأهلية حتى متابعة الطلبات.',
        url: '/second-passport',
        icon: 'passport' as ServiceIcon,
      },
      {
        title: 'تقارير الخبرة',
        description:
          'إعداد تقارير خبرة ومستندات قانونية لدعم النزاعات والتحكيم والمطالبات والإجراءات القضائية.',
        url: '/expert-reports',
        icon: 'report' as ServiceIcon,
      },
    ],
  },
};

const serviceIconPaths: Record<ServiceIcon, ReactNode> = {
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

function ServiceIconGraphic({
  icon,
  className = 'h-8 w-8',
  strokeWidth = 1.5,
}: {
  icon: ServiceIcon;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {serviceIconPaths[icon]}
    </svg>
  );
}

const backgroundSymbols: Array<{
  icon: ServiceIcon;
  className: string;
  size: string;
  delay: string;
  duration: string;
}> = [
  {
    icon: 'scales',
    className: 'start-[4%] top-[12%] hidden sm:block',
    size: 'h-16 w-16 md:h-20 md:w-20',
    delay: '0s',
    duration: '11s',
  },
  {
    icon: 'building',
    className: 'end-[6%] top-[8%] hidden md:block',
    size: 'h-14 w-14 md:h-[4.5rem] md:w-[4.5rem]',
    delay: '1.2s',
    duration: '13s',
  },
  {
    icon: 'seal',
    className: 'start-[10%] bottom-[18%] hidden lg:block',
    size: 'h-12 w-12',
    delay: '2.4s',
    duration: '12s',
  },
  {
    icon: 'calculator',
    className: 'end-[8%] bottom-[14%] hidden sm:block',
    size: 'h-14 w-14 md:h-16 md:w-16',
    delay: '0.8s',
    duration: '14s',
  },
  {
    icon: 'passport',
    className: 'start-[42%] top-[6%] hidden xl:block',
    size: 'h-11 w-11',
    delay: '1.8s',
    duration: '10s',
  },
  {
    icon: 'report',
    className: 'end-[38%] bottom-[8%] hidden xl:block',
    size: 'h-12 w-12',
    delay: '2.8s',
    duration: '15s',
  },
];

function ServicesBackgroundSymbols({ animate }: { animate: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,168,76,0.16), transparent 70%)',
        }}
      />

      {/* Soft gold orbs for depth */}
      <span className="absolute -start-16 top-24 h-56 w-56 rounded-full bg-[#C9A84C]/[0.07] blur-3xl" />
      <span className="absolute -end-20 bottom-10 h-64 w-64 rounded-full bg-[#C9A84C]/[0.06] blur-3xl" />

      {backgroundSymbols.map((symbol) => (
        <span
          key={symbol.icon}
          className={`services-bg-symbol absolute text-[#C9A84C]/[0.34] ${symbol.className} ${
            animate ? 'services-bg-symbol-animate' : ''
          }`}
          style={
            animate
              ? {
                  animationDelay: symbol.delay,
                  animationDuration: symbol.duration,
                }
              : undefined
          }
        >
          <ServiceIconGraphic
            icon={symbol.icon}
            className={`${symbol.size} drop-shadow-[0_0_22px_rgba(201,168,76,0.28)]`}
            strokeWidth={1.15}
          />
        </span>
      ))}

      {/* Tiny orbiting dots for motion without clutter */}
      {animate ? (
        <>
          <span className="services-bg-dot absolute start-[22%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#C9A84C]/40" />
          <span className="services-bg-dot absolute end-[24%] top-[42%] h-1 w-1 rounded-full bg-[#C9A84C]/35 [animation-delay:1.5s]" />
          <span className="services-bg-dot absolute start-[55%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-[#C9A84C]/30 [animation-delay:2.8s]" />
        </>
      ) : null}
    </div>
  );
}

export default function ServicesSection({ locale }: ServicesSectionProps) {
  const content = servicesData[locale];
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0A] py-24 md:py-32">
      <ServicesBackgroundSymbols animate={!reduceMotion} />

      <div className="relative z-10 mx-auto max-w-content px-4 md:px-8">
        <ScrollReveal className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A84C]">
            {content.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
            {content.title}
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-0" aria-hidden="true">
            <span className="h-px w-10 bg-white/35" />
            <span className="h-[3px] w-10 bg-[#C9A84C]" />
            <span className="h-px w-10 bg-white/35" />
          </div>
        </ScrollReveal>

        <div className="depth-scene grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {content.services.map((service, index) => (
            <ScrollReveal key={service.url} delay={index * 90} variant="up">
              <Link
                href={`/${locale}${service.url}`}
                className="depth-card depth-card-dark group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-7 transition-all duration-500 hover:border-[#C9A84C]/45 hover:bg-[#191919] md:p-8"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-start scale-x-0 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-[#C9A84C]/30 bg-[#C9A84C]/10 text-[#C9A84C] transition-all duration-500 group-hover:scale-105 group-hover:border-[#C9A84C]/60 group-hover:bg-[#C9A84C]/18 group-hover:text-[#e0c36a]">
                  <ServiceIconGraphic icon={service.icon} />
                </span>

                <h3 className="mb-3 font-display text-lg font-semibold tracking-wide text-white md:text-xl">
                  {service.title}
                </h3>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-white/65 md:text-[15px]">
                  {service.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#C9A84C] transition-all duration-300 group-hover:gap-3">
                  {content.learnMore}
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
      </div>
    </section>
  );
}

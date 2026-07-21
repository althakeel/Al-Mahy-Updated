import { translations, Locale } from "@/lib/translations";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/CTA";
import ServicesPracticeGrid from "@/components/ServicesPracticeGrid";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const t = translations[lang];
  const isRTL = lang === "ar";

  const services =
    lang === "ar"
      ? [
          {
            slug: "legal-services",
            title: "الخدمات القانونية",
            description:
              "دعم قانوني شامل للأفراد والشركات، يشمل الاستشارات والصياغة والمراجعة والتوجيه القانوني الاستراتيجي عبر أبرز المجالات.",
            icon: "scales" as const,
          },
          {
            slug: "corporate-services",
            title: "الخدمات المؤسسية",
            description:
              "تأسيس الأعمال وإعادة الهيكلة والحوكمة والامتثال، بحلول مصممة للشركات الناشئة والمتوسطة والكبيرة في الإمارات.",
            icon: "building" as const,
          },
          {
            slug: "notary-public-services",
            title: "خدمات الكاتب العدل",
            description:
              "دعم إجراءات التوثيق وتجهيز المستندات القانونية وضمان توافق المعاملات مع المتطلبات الرسمية المعتمدة.",
            icon: "seal" as const,
          },
          {
            slug: "accounting-services",
            title: "الخدمات المحاسبية",
            description:
              "تقدم شركة الخليج ستار للمحاسبة خدمات محاسبية من خلال محاسبين محترفين مؤهلين بخبرة واسعة لضمان كفاءة النظام المالي والمحاسبي.",
            icon: "calculator" as const,
          },
          {
            slug: "second-passport",
            title: "الجواز الثاني",
            description:
              "استشارات متخصصة لبرامج الجنسية والجواز الثاني، تشمل تقييم الأهلية وتجهيز الملفات ومتابعة الإجراءات.",
            icon: "passport" as const,
          },
          {
            slug: "expert-reports",
            title: "تقارير الخبرة",
            description:
              "إعداد تقارير خبرة واضحة ومنظمة ووثائق فنية قانونية لدعم النزاعات والمطالبات والإجراءات القضائية.",
            icon: "report" as const,
          },
        ]
      : [
          {
            slug: "legal-services",
            title: "Legal Services",
            description:
              "Expert legal services in Dubai for individuals and businesses, including legal consultation, contract drafting, dispute resolution, litigation support, and strategic legal advice.",
            icon: "scales" as const,
          },
          {
            slug: "corporate-services",
            title: "Corporate Services",
            description:
              "Comprehensive corporate services for startups, SMEs, and established businesses, including company formation, business setup, governance, compliance, licensing, restructuring, and ongoing corporate legal support throughout the UAE.",
            icon: "building" as const,
          },
          {
            slug: "notary-public-services",
            title: "Notary Public Services",
            description:
              "Professional notary public services, including power of attorney preparation, document notarization, legal declarations, attestations, and certification to ensure your documents meet all legal and government requirements.",
            icon: "seal" as const,
          },
          {
            slug: "accounting-services",
            title: "Accounting Services",
            description:
              "Reliable accounting services designed to help businesses maintain financial accuracy, regulatory compliance, VAT and corporate tax obligations, bookkeeping, payroll, and financial reporting across the UAE.",
            icon: "calculator" as const,
          },
          {
            slug: "second-passport",
            title: "Second Passport",
            description:
              "Professional guidance on second citizenship and residency-by-investment programs, including eligibility assessment, document preparation, application management, and end-to-end support for international mobility.",
            icon: "passport" as const,
          },
          {
            slug: "expert-reports",
            title: "Expert Reports",
            description:
              "Preparation of professional expert reports and legal documentation to support commercial disputes, court proceedings, arbitration, insurance claims, and technical matters with clear, evidence-based analysis.",
            icon: "report" as const,
          },
        ];

  return (
    <div dir={isRTL ? "rtl" : "ltr"} lang={lang} className="bg-white">
      <PageHero
        brand="Almahy"
        title={t.servicesPageTitle}
        description={t.servicesIntro}
        imageSrc="https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1800&h=900&fit=crop"
        imageAlt={t.servicesPageTitle}
        videoSrc="/assets/videos/law-video.mp4"
        ctaHref={`/${lang}/contact`}
        ctaLabel={isRTL ? "تواصل معنا" : "Speak with our team"}
        isRTL={isRTL}
        compact
      />

      <ServicesPracticeGrid
        locale={lang}
        services={services}
        eyebrow={isRTL ? "خدماتنا" : "Our services"}
        title={isRTL ? "مجالات الخدمة" : "Practice areas"}
        description={
          isRTL
            ? "استكشف خدماتنا القانونية والمؤسسية والمالية المصممة لدعم الأفراد والشركات في الإمارات."
            : "Explore our legal, corporate, and financial services designed to support individuals and businesses across the UAE."
        }
        learnMore={isRTL ? "اعرف المزيد" : "Learn More"}
      />

      <CTA locale={lang} />
    </div>
  );
}

import { Locale } from "@/lib/translations";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default async function ProfessionalServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const isArabic = lang === "ar";

  const content = {
    en: {
      heroTitle: "Professional Services",
      heroSubtitle:
        "Strategic Management & Business Consulting for Growth",
      mainTitle: "Professional Consulting Solutions",
      mainDesc:
        "At Almahy Legal Services Accounting, we offer management consulting to various entities to help organizations improve their performance, primarily by analyzing problems, developing plans and solutions to improve existing organizations, and preparing organizational structures, tasks, responsibilities, and corporate strategies.",
      services: [
        {
          title: "Management Consulting",
          desc: "Comprehensive management advisory services to enhance organizational performance and operational efficiency.",
        },
        {
          title: "Business Strategy",
          desc: "Strategic planning and development services to achieve your business goals and long-term objectives.",
        },
        {
          title: "Organizational Design",
          desc: "Design and implement effective organizational structures, roles, responsibilities, and reporting lines.",
        },
        {
          title: "Process Improvement",
          desc: "Analyze and optimize business processes to increase efficiency, reduce costs, and improve quality.",
        },
        {
          title: "Performance Analysis",
          desc: "Detailed performance evaluation and KPI tracking to measure and enhance business success.",
        },
        {
          title: "Risk Management",
          desc: "Identify, assess, and mitigate business risks to protect your organization and ensure continuity.",
        },
        {
          title: "Advisory Reports",
          desc: "Prepare comprehensive advisory reports and recommendations for companies and legal entities.",
        },
        {
          title: "Corporate Governance",
          desc: "Implement best practices in corporate governance, compliance frameworks, and ethical standards.",
        },
      ],
      whyChoose: [
        {
          title: "Expert Consultants",
          desc: "Experienced professionals with deep industry knowledge and proven track records across sectors.",
        },
        {
          title: "Tailored Solutions",
          desc: "Customized strategies and solutions designed specifically for your unique business needs.",
        },
        {
          title: "Results-Driven",
          desc: "Focus on measurable outcomes and tangible improvements to drive business growth.",
        },
        {
          title: "Best Practices",
          desc: "Implementation of international standards and industry-leading methodologies for excellence.",
        },
      ],
    },
    ar: {
      heroTitle: "الخدمات المهنية",
      heroSubtitle: "الإدارة الاستراتيجية واستشارات الأعمال للنمو",
      mainTitle: "حلول استشارية احترافية",
      mainDesc:
        "في الخليج ستار للمحاسبة، نقدم استشارات إدارية لمختلف الجهات لمساعدة المنظمات على تحسين أدائها، في المقام الأول من خلال تحليل المشاكل، وتطوير الخطط والحلول لتحسين المنظمات القائمة، وإعداد الهياكل التنظيمية والمهام والمسؤوليات والاستراتيجيات المؤسسية.",
      services: [
        {
          title: "استشارات إدارية",
          desc: "خدمات استشارية إدارية شاملة لتعزيز الأداء التنظيمي والكفاءة التشغيلية.",
        },
        {
          title: "استراتيجية الأعمال",
          desc: "خدمات التخطيط والتطوير الاستراتيجي لتحقيق أهداف عملك طويلة الأجل.",
        },
        {
          title: "التصميم التنظيمي",
          desc: "تصميم وتنفيذ الهياكل التنظيمية الفعالة والأدوار والمسؤوليات وخطوط التقرير.",
        },
        {
          title: "تحسين العمليات",
          desc: "تحليل وتحسين العمليات التجارية لزيادة الكفاءة وخفض التكاليف وتحسين الجودة.",
        },
        {
          title: "تحليل الأداء",
          desc: "تقييم أداء مفصل وتتبع مؤشرات الأداء الرئيسية لقياس وتعزيز نجاح الأعمال.",
        },
        {
          title: "إدارة المخاطر",
          desc: "تحديد وتقييم وتخفيف مخاطر الأعمال لحماية مؤسستك وضمان الاستمرارية.",
        },
        {
          title: "التقارير الاستشارية",
          desc: "إعداد تقارير استشارية شاملة وتوصيات للشركات والكيانات القانونية.",
        },
        {
          title: "حوكمة الشركات",
          desc: "تنفيذ أفضل الممارسات في حوكمة الشركات وأطر الامتثال والمعايير الأخلاقية.",
        },
      ],
      whyChoose: [
        {
          title: "مستشارون خبراء",
          desc: "محترفون ذوو خبرة مع معرفة صناعية عميقة وسجلات حافلة مثبتة عبر القطاعات.",
        },
        {
          title: "حلول مخصصة",
          desc: "استراتيجيات وحلول مخصصة مصممة خصيصًا لاحتياجات عملك الفريدة.",
        },
        {
          title: "موجه نحو النتائج",
          desc: "التركيز على النتائج القابلة للقياس والتحسينات الملموسة لدفع نمو الأعمال.",
        },
        {
          title: "أفضل الممارسات",
          desc: "تنفيذ المعايير الدولية والمنهجيات الرائدة في الصناعة للتميز.",
        },
      ],
    },
  };

  const pageContent = content[lang];
  const capabilities = pageContent.services.map((service) => ({
    title: service.title,
    description: service.desc,
  }));

  return (
    <ServiceLandingLayout
      locale={lang}
      title={pageContent.heroTitle}
      description={pageContent.heroSubtitle}
      imageSrc="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1800&h=900&fit=crop"
      imageAlt={pageContent.heroTitle}
      introTitle={pageContent.mainTitle}
      introBody={pageContent.mainDesc}
      capabilities={capabilities}
      capabilitiesTitle={
        isArabic ? "خدماتنا الاستشارية" : "Our consulting services"
      }
    >
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            title={
              isArabic
                ? "لماذا تختار الخليج ستار للمحاسبة؟"
                : "Why Choose Almahy Legal Services Accounting?"
            }
            className="mb-12"
          />
          <ul className="grid gap-0 sm:grid-cols-2">
            {pageContent.whyChoose.map((item) => (
              <li
                key={item.title}
                className="border-t border-brand-border py-6 pe-6"
              >
                <h3 className="font-display text-xl font-medium text-brand-ink md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted md:text-base">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </ServiceLandingLayout>
  );
}

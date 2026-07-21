import { Locale } from "@/lib/translations";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default async function AccountingServicesPage({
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
      heroTitle: "Accounting Services",
      heroSubtitle:
        "Professional accounting, bookkeeping, VAT, corporate tax, payroll, and financial compliance services for businesses across the UAE",
      mainTitle: "Professional Accounting Solutions",
      mainDesc:
        "Our accounting professionals help businesses maintain accurate financial records, meet UAE tax and regulatory requirements, and make informed financial decisions. We provide reliable accounting, bookkeeping, payroll, VAT, corporate tax, and financial reporting services tailored to businesses of all sizes.",
      services: [
        {
          title: "Bookkeeping Services",
          desc: "Record daily transactions, reconcile accounts, and maintain organized financial records that support compliance and reporting.",
        },
        {
          title: "Financial Accounting & Reporting",
          desc: "Maintain accurate financial records, prepare financial statements, and deliver timely reports to support informed business decisions.",
        },
        {
          title: "Financial Statement Preparation",
          desc: "Prepare professionally structured balance sheets, income statements, cash flow statements, and other statutory financial reports.",
        },
        {
          title: "VAT & Corporate Tax",
          desc: "Prepare VAT and corporate tax returns, ensure regulatory compliance, and provide practical tax planning for UAE businesses.",
        },
        {
          title: "Payroll Management",
          desc: "Process employee salaries accurately while managing payroll records, statutory deductions, and compliance requirements.",
        },
        {
          title: "Cost Control & Analysis",
          desc: "Track business costs, analyze financial performance, and identify opportunities to improve profitability and operational efficiency.",
        },
        {
          title: "Financial Advisory & Management Reporting",
          desc: "Provide management reports, budgeting support, and financial insights that help business owners make confident strategic decisions.",
        },
        {
          title: "Accounting System Setup",
          desc: "Implement and configure accounting systems tailored to your business operations for efficient financial management.",
        },
      ],
      whyUs: [
        {
          title: "UAE Compliance Experts",
          desc: "Our accountants ensure your business complies with UAE VAT, Corporate Tax, and financial reporting requirements while minimizing compliance risks.",
        },
        {
          title: "End-to-End Business Support",
          desc: "From bookkeeping and payroll to tax filing and financial reporting, we provide complete accounting solutions under one roof.",
        },
        {
          title: "Accurate & Timely Reporting",
          desc: "Receive reliable financial records and timely reports that help you make confident business decisions and maintain operational transparency.",
        },
        {
          title: "Trusted Compliance Partner",
          desc: "Helping businesses meet UAE financial regulations while reducing operational and tax risks.",
        },
      ],
    },
    ar: {
      heroTitle: "خدمات المحاسبة",
      heroSubtitle: "حلول مالية شاملة لنجاح أعمالك",
      mainTitle: "حلول محاسبية احترافية",
      mainDesc:
        "توفر شركة الخليج ستار للمحاسبة خدمات محاسبية من خلال محاسبين محترفين مؤهلين يتمتعون بخبرة واسعة في مختلف أنشطة الشركات. يعتمد نجاح أي مؤسسة على فعالية نظامها المحاسبي والمالي، والمحاسب المحترف المختص هو حجر الزاوية في هذا النظام.",
      services: [
        {
          title: "المحاسبة المالية",
          desc: "مسك دفاتر مالية كاملة وإعداد القوائم وإعداد تقارير شاملة لاتخاذ قرارات مستنيرة.",
        },
        {
          title: "محاسبة التكاليف",
          desc: "تتبع وتحليل وتحسين التكاليف التفصيلية لتحسين الربحية والكفاءة التشغيلية.",
        },
        {
          title: "المحاسبة الضريبية",
          desc: "خدمات تخطيط وإعداد وامتثال ضريبية متخصصة لتقليل الالتزامات وضمان الالتزام التنظيمي.",
        },
        {
          title: "إدارة الرواتب",
          desc: "معالجة كشوف المرتبات بكفاءة وإدارة سجلات الموظفين وإدارة الرواتب الشاملة.",
        },
        {
          title: "إعداد المحاسبة",
          desc: "تنفيذ وتكوين نظام محاسبي مخصص مصمم خصيصًا لاحتياجات عملك.",
        },
        {
          title: "المحاسبة الإدارية",
          desc: "رؤى مالية استراتيجية ومقاييس أداء للإدارة الفعالة للأعمال والنمو.",
        },
        {
          title: "خدمات مسك الدفاتر",
          desc: "تسجيل المعاملات اليومية الدقيق والمطابقة والوثائق المالية المنظمة.",
        },
        {
          title: "القوائم المالية",
          desc: "إعداد احترافي للميزانية العمومية وبيانات الدخل وبيانات التدفق النقدي.",
        },
      ],
      whyUs: [
        {
          title: "خبراء معتمدون",
          desc: "فريق من المحاسبين القانونيين المؤهلين ذوي الخبرة المثبتة",
        },
        {
          title: "حلول شاملة",
          desc: "خدمات محاسبية شاملة مصممة حسب احتياجاتك",
        },
        {
          title: "مدعوم بالتكنولوجيا",
          desc: "برامج محاسبية حديثة وحلول قائمة على السحابة",
        },
        {
          title: "ضمان الامتثال",
          desc: "امتثال تنظيمي كامل ودعم التدقيق",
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
      imageSrc="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1800&h=900&fit=crop"
      imageAlt={pageContent.heroTitle}
      introTitle={pageContent.mainTitle}
      introBody={pageContent.mainDesc}
      capabilities={capabilities}
      capabilitiesTitle={
        isArabic ? "خدماتنا المحاسبية" : "Our accounting services"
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
            {pageContent.whyUs.map((item) => (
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

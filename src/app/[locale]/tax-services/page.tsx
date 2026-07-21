import { Locale } from "@/lib/translations";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default async function TaxServicesPage({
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
      heroTitle: "Tax Services",
      heroSubtitle:
        "Comprehensive Tax Solutions for Your Business Success",
      mainTitle: "Professional Tax Solutions",
      mainDesc:
        "Almahy Legal Services Accounting is a tax agency accredited by the Federal Tax Authority in the United Arab Emirates. Our tax experts provide integrated assistance in various tax disciplines, offering solutions and comprehensive strategies to solve complex tax-related issues.",
      services: [
        {
          title: "Tax Consultants",
          desc: "Expert tax consultation services to guide you through complex tax regulations and compliance requirements.",
        },
        {
          title: "Tax Agent",
          desc: "Authorized tax agent representation, we communicate with tax offices and handle all submission requirements.",
        },
        {
          title: "Tax Audit Support",
          desc: "Comprehensive audit support for all types of tax audits to ensure compliance and prevent delays.",
        },
        {
          title: "Tax Registration",
          desc: "Complete assistance with tax registration and de-registration processes with all relevant authorities.",
        },
        {
          title: "VAT Returns Filing",
          desc: "Accurate and timely VAT return preparation and filing in accordance with tax laws and regulations.",
        },
        {
          title: "VAT Refunds",
          desc: "Process VAT refund applications for businesses operating in free zones with proper documentation.",
        },
        {
          title: "Reconciliation Requests",
          desc: "Submit reconciliation requests with strong documentation for review and resolution with tax authorities.",
        },
        {
          title: "Excise Tax Services",
          desc: "Registration, compliance reporting, and management of excise tax liabilities with expert support.",
        },
      ],
      whyChoose: [
        {
          title: "Certified Experts",
          desc: "Team of tax experts certified by the Federal Tax Authority with proven track records.",
        },
        {
          title: "Comprehensive Solutions",
          desc: "End-to-end tax services tailored to your specific business needs and requirements.",
        },
        {
          title: "Technology Driven",
          desc: "Modern tax software and cloud-based solutions for efficient tax management.",
        },
        {
          title: "Compliance Assured",
          desc: "Full regulatory compliance and FTA audit support to keep you protected.",
        },
      ],
    },
    ar: {
      heroTitle: "الخدمات الضريبية",
      heroSubtitle: "حلول ضريبية شاملة لنجاح أعمالك",
      mainTitle: "حلول ضريبية احترافية",
      mainDesc:
        "الخليج ستار للمحاسبة وكالة ضريبية معتمدة من قبل الهيئة الاتحادية للضرائب في دولة الإمارات العربية المتحدة. يقدم خبراؤنا الضريبيون المساعدة المتكاملة في مختلف التخصصات الضريبية، ونقدم حلولاً واستراتيجيات شاملة لحل القضايا المعقدة المتعلقة بالضرائب.",
      services: [
        {
          title: "مستشارو الضرائب",
          desc: "خدمات استشارات ضريبية متخصصة لإرشادك عبر اللوائح الضريبية المعقدة ومتطلبات الامتثال.",
        },
        {
          title: "وكيل ضرائب",
          desc: "تمثيل وكيل ضرائب معتمد، نتواصل مع مكاتب الضرائب ونتعامل مع جميع متطلبات التقديم.",
        },
        {
          title: "دعم التدقيق الضريبي",
          desc: "دعم تدقيق شامل لجميع أنواع التدقيقات الضريبية لضمان الامتثال ومنع التأخير.",
        },
        {
          title: "التسجيل الضريبي",
          desc: "مساعدة كاملة في عمليات التسجيل وإلغاء التسجيل الضريبي مع جميع الجهات ذات الصلة.",
        },
        {
          title: "تقديم إقرارات ضريبة القيمة المضافة",
          desc: "إعداد وتقديم إقرار ضريبة القيمة المضافة بدقة وفي الوقت المناسب وفقًا لقوانين الضرائب واللوائح.",
        },
        {
          title: "استرداد ضريبة القيمة المضافة",
          desc: "معالجة طلبات استرداد ضريبة القيمة المضافة للشركات العاملة في المناطق الحرة بالوثائق المناسبة.",
        },
        {
          title: "طلبات التسوية",
          desc: "تقديم طلبات التسوية بوثائق قوية للمراجعة والحل مع السلطات الضريبية.",
        },
        {
          title: "خدمات الضريبة الانتقائية",
          desc: "التسجيل وإعداد التقارير الامتثالية وإدارة التزامات الضريبة الانتقائية مع دعم الخبراء.",
        },
      ],
      whyChoose: [
        {
          title: "خبراء معتمدون",
          desc: "فريق من خبراء الضرائب معتمد من الهيئة الاتحادية للضرائب مع سجلات حافلة مثبتة.",
        },
        {
          title: "حلول شاملة",
          desc: "خدمات ضريبية شاملة مصممة خصيصًا لاحتياجات ومتطلبات عملك المحددة.",
        },
        {
          title: "مدعوم بالتكنولوجيا",
          desc: "برامج ضريبية حديثة وحلول قائمة على السحابة لإدارة ضريبية فعالة.",
        },
        {
          title: "ضمان الامتثال",
          desc: "امتثال تنظيمي كامل ودعم تدقيق الهيئة الاتحادية للضرائب لحمايتك.",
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
      imageSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1800&h=900&fit=crop"
      imageAlt={pageContent.heroTitle}
      introTitle={pageContent.mainTitle}
      introBody={pageContent.mainDesc}
      capabilities={capabilities}
      capabilitiesTitle={isArabic ? "خدماتنا الضريبية" : "Our tax services"}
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

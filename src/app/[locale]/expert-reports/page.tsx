import { Locale } from "@/lib/translations";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default async function ExpertReportsPage({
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
      heroTitle: "Expert Financial & Legal Reports",
      heroDesc:
        "Professional, evidence-based reports for legal cases, arbitration, and corporate disputes.",
      servicesTitle: "Our Expert Services",
      servicesDesc:
        "We specialize in the preparation of Expert Financial Reports and Expert Legal Reports designed to support legal cases, arbitration proceedings, corporate disputes, and regulatory matters. Our reports are prepared with professional accuracy, detailed financial analysis, and clear documentation to ensure they meet the standards required by courts, law firms, and regulatory authorities.",
      deliverTitle: "What We Deliver",
      deliverList: [
        "Expert Financial Reports for Court and Arbitration",
        "Expert Legal Reports for Dispute Resolution",
        "Forensic Accounting and Financial Investigation",
        "Litigation Support and Financial Expert Analysis",
        "Business Valuation Reports",
        "Financial Damage and Loss Assessment",
        "Independent Financial Review for Legal Cases",
        "Corporate Financial Dispute Analysis",
      ],
      trustedTitle: "Trusted by Legal & Corporate Clients",
      trustedDesc1:
        "We assist law firms, corporations, government entities, and private clients by providing credible financial analysis and expert reporting. Our objective approach ensures that every report delivers clear financial insight, transparency, and professional integrity.",
      trustedDesc2:
        "Whether you require an Expert Financial Report for litigation, a forensic accounting analysis, or an independent expert legal opinion, our team provides reliable reporting to support your case and decision-making process.",
      whyTitle: "Why Choose Us?",
      whyList: [
        "Professionally structured, evidence-based, and clear reports",
        "Prepared by experienced financial and legal experts",
        "Objective, independent, and reliable findings",
        "Compliant with court and regulatory standards",
        "Trusted by law firms, corporations, and government entities",
      ],
    },
    ar: {
      heroTitle: "تقارير مالية وقانونية خبرة",
      heroDesc:
        "تقارير مهنية قائمة على الأدلة لدعم القضايا القانونية والتحكيم والنزاعات التجارية.",
      servicesTitle: "خدماتنا المتخصصة",
      servicesDesc:
        "نحن متخصصون في إعداد تقارير مالية خبرة وتقارير قانونية خبرة لدعم القضايا القانونية، والتحكيم، والنزاعات التجارية، والمسائل التنظيمية. يتم إعداد تقاريرنا بدقة مهنية وتحليل مالي مفصل وتوثيق واضح لضمان مطابقتها للمعايير المطلوبة من المحاكم ومكاتب المحاماة والجهات التنظيمية.",
      deliverTitle: "ماذا نقدم",
      deliverList: [
        "تقارير مالية خبرة للمحاكم والتحكيم",
        "تقارير قانونية خبرة لحل النزاعات",
        "محاسبة جنائية وتحقيق مالي",
        "دعم القضايا وتحليل خبير مالي",
        "تقارير تقييم الأعمال",
        "تقييم الأضرار والخسائر المالية",
        "مراجعة مالية مستقلة للقضايا القانونية",
        "تحليل النزاعات المالية للشركات",
      ],
      trustedTitle: "موثوق به من قبل العملاء القانونيين والتجاريين",
      trustedDesc1:
        "نساعد مكاتب المحاماة والشركات والجهات الحكومية والعملاء الأفراد من خلال تقديم تحليل مالي موثوق وتقارير خبرة. يضمن نهجنا الموضوعي أن يقدم كل تقرير رؤية مالية واضحة وشفافية ونزاهة مهنية.",
      trustedDesc2:
        "سواء كنت بحاجة إلى تقرير مالي خبير للتقاضي، أو تحليل محاسبي جنائي، أو رأي قانوني خبير مستقل، فإن فريقنا يقدم تقارير موثوقة لدعم قضيتك وقراراتك.",
      whyTitle: "لماذا تختارنا؟",
      whyList: [
        "تقارير منظمة ومبنية على الأدلة وواضحة",
        "إعداد من قبل خبراء ماليين وقانونيين ذوي خبرة",
        "نتائج موضوعية ومستقلة وموثوقة",
        "مطابقة لمعايير المحاكم والجهات التنظيمية",
        "موثوق به من قبل مكاتب المحاماة والشركات والجهات الحكومية",
      ],
    },
  };

  const c = content[lang];
  const capabilities = c.deliverList.map((item) => ({ title: item }));

  return (
    <ServiceLandingLayout
      locale={lang}
      title={c.heroTitle}
      description={c.heroDesc}
      imageSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1800&h=900&fit=crop"
      imageAlt={c.heroTitle}
      introTitle={c.servicesTitle}
      introBody={c.servicesDesc}
      capabilities={capabilities}
      capabilitiesTitle={c.deliverTitle}
    >
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeader
            title={c.trustedTitle}
            description={c.trustedDesc1}
            className="mb-8"
          />
          <p className="text-base leading-relaxed text-brand-ink-muted md:text-lg">
            {c.trustedDesc2}
          </p>
        </Container>
      </section>

      <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
        <Container>
          <SectionHeader title={c.whyTitle} className="mb-12" />
          <ul className="divide-y divide-brand-border border-y border-brand-border">
            {c.whyList.map((item) => (
              <li key={item} className="py-4 pe-6 text-base text-brand-ink-muted md:text-lg">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </ServiceLandingLayout>
  );
}

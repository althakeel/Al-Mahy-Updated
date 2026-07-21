import { Locale } from "@/lib/translations";
import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default async function NotaryPublicServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const isArabic = lang === "ar";

  const sections = [
    {
      title: "Legal Documentation Services",
      paragraphs: [
        "We prepare, review, authenticate, and process legal documents for individuals, businesses, and government requirements across the UAE. Our team ensures every document meets the legal standards required for official use.",
        "From contracts and declarations to corporate and personal documentation, we provide end-to-end support to help clients complete local and international legal procedures efficiently.",
      ],
    },
    {
      title: "Attestations",
      paragraphs: [
        "We provide document attestation services for personal, educational, commercial, and corporate documents required for use in the UAE and abroad. Our team manages the complete attestation process with the relevant government authorities.",
      ],
    },
    {
      title: "Authentication of Power of Attorney",
      paragraphs: [
        "We prepare, notarize, and authenticate general and special powers of attorney for individuals and businesses in accordance with UAE legal requirements. Our team ensures every document is legally valid and accepted by the relevant authorities.",
        "Whether for property transactions, business operations, court representation, or personal matters, we provide end-to-end guidance to complete the authentication process efficiently and securely.",
      ],
    },
    {
      title: "Corporate and Business-Related Attestations",
      paragraphs: [
        "We provide attestation services for corporate documents required by government authorities, banks, courts, and international organizations. Our team assists businesses with document authentication to support local and cross-border commercial activities.",
        "From company incorporation documents and board resolutions to commercial agreements and shareholder records, we manage the complete attestation process to ensure legal recognition and compliance.",
      ],
    },
    {
      title: "Legal Declarations",
      paragraphs: [
        "We prepare and authenticate legal declarations for individuals and businesses in accordance with UAE legal requirements. Our team assists with declarations required for government authorities, courts, financial institutions, immigration matters, and commercial transactions.",
        "Each declaration is carefully drafted to ensure legal validity, accuracy, and acceptance by the relevant authorities while protecting our clients' legal interests.",
      ],
    },
    {
      title: "Legal Notice",
      paragraphs: [
        "We prepare and serve professionally drafted legal notices for individuals and businesses across the UAE. Our team assists with notices related to payment demands, breach of contract, tenancy disputes, employment matters, commercial claims, and other legal issues.",
        "Every legal notice is prepared in accordance with UAE law to clearly communicate your legal position, encourage amicable resolution where possible, and support future legal proceedings if required.",
      ],
    },
  ];

  const wills = [
    {
      title: "Sharia-Compliant Will",
      desc: "Our lawyers draft wills in accordance with Islamic inheritance principles while advising on permissible distributions, charitable bequests, and family protection planning.",
    },
    {
      title: "Guardianship & Family Protection",
      desc: "Protect your children's future by appointing legal guardians and documenting family care arrangements, giving you confidence that your wishes will be respected.",
    },
    {
      title: "Probate & Estate Administration",
      desc: "We assist executors and beneficiaries with probate procedures, estate administration, asset distribution, and court requirements to ensure a smooth transfer of the estate.",
    },
  ];

  const capabilities = sections.map((section) => ({
    title: section.title,
    description: section.paragraphs.join(" "),
  }));

  return (
    <ServiceLandingLayout
      locale={lang}
      title={
        isArabic
          ? "العدالة وخدمات التوثيق القانوني في الإمارات"
          : "Legal Documentation & Attestation Services"
      }
      description={
        isArabic
          ? "خدمات توثيق وتصديق قانونية احترافية تمنح مستنداتك قوة قانونية أمام المحاكم والجهات الحكومية والجهات الدولية، مع أعلى درجات الدقة والاعتمادية."
          : "We provide professional legal documentation, attestation, notarization, and authentication services to ensure your documents are legally recognized in the UAE and internationally."
      }
      imageSrc="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&h=900&fit=crop"
      imageAlt={
        isArabic ? "خدمات التوثيق القانوني" : "Legal notarization services"
      }
      introTitle={isArabic ? "خدمات التوثيق" : "Documentation services"}
      introBody={
        isArabic
          ? "نقدّم دعمًا متكاملًا لإعداد المستندات القانونية وتصديقها وتوثيقها وفق متطلبات الجهات الرسمية في الإمارات."
          : "We provide end-to-end support for preparing, authenticating, and notarizing legal documents in accordance with UAE official requirements."
      }
      capabilities={capabilities}
      capabilitiesTitle={
        isArabic ? "ما نقدمه في التوثيق" : "How we can help with notarization"
      }
    >
      <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
        <Container>
          <SectionHeader
            title={isArabic ? "صياغة الوصايا" : "Will drafting"}
            description={
              isArabic
                ? "نُعد وصايا متوافقة مع القانون الإماراتي وفق أهدافك العائلية وترتيبات التوريث."
                : "We prepare legally compliant wills tailored to your family, assets, and succession objectives under UAE law, ensuring your final wishes are clearly documented and enforceable."
            }
            className="mb-12"
          />
          <ul className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {wills.map((item) => (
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

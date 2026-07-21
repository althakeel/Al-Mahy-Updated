import Image from "next/image";
import { translations, Locale } from "@/lib/translations";
import { teamMembers } from "@/lib/teamMembers";
import AboutTeamShowcase from "@/components/AboutTeamShowcase";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import CTA from "@/components/CTA";
import ScrollReveal from "@/components/ScrollReveal";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isValidLoc = locale === "en" || locale === "ar";
  const lang = isValidLoc ? (locale as Locale) : "en";
  const t = translations[lang];
  const isRTL = lang === "ar";

  const copy = {
    heroEyebrow:
      lang === "en" ? "Driven by Precision, Built on Trust" : "مدفوعون بالدقة، مبنيون على الثقة",
    heroTitle: lang === "en" ? "About us" : "من نحن",
    heroDesc:
      lang === "en"
        ? "Trusted legal advisors for businesses and individuals across the UAE."
        : "مستشارون قانونيون موثوقون للشركات والأفراد في جميع أنحاء الإمارات.",
    statsEyebrow: lang === "en" ? "By the numbers" : "بالأرقام",
    aboutEyebrow:
      lang === "en" ? "About Almahy Legal Services" : "مرحباً بكم في شركة المحاماة",
    aboutTitle:
      lang === "en"
        ? "Trusted Legal Advisors for Businesses and Individuals Across the UAE"
        : "مستشارون قانونيون موثوقون للشركات والأفراد في جميع أنحاء الإمارات",
    valuesTitle: lang === "en" ? "Our Core Values" : "قيمنا الأساسية",
    values: [
      lang === "en" ? "Committed to delivering the finest" : "ملتزمون بتقديم الأفضل",
      lang === "en" ? "Honest and transparent services" : "خدمات صادقة وشفافة",
      lang === "en"
        ? "High marks of trust, business trust & integrity"
        : "ثقة عالية ونزاهة",
      lang === "en" ? "Service" : "خدمة",
    ],
    teamEyebrow: lang === "en" ? "Professional Experts" : "خبراء محترفون",
    teamTitle: lang === "en" ? "Our Team" : "فريقنا",
    teamDesc:
      lang === "en"
        ? "Meet our dedicated staff who drive our success."
        : "تعرف على فريق العمل المتميز لدينا.",
  };

  const aboutStats = [
    { value: "15+", label: lang === "en" ? "Years Experience" : "سنوات خبرة" },
    { value: "5000+", label: lang === "en" ? "Clients" : "عملاء" },
    { value: "50+", label: lang === "en" ? "Professionals" : "محترفون" },
    { value: lang === "en" ? "All" : "الكل", label: lang === "en" ? "Emirates Covered" : "جميع الإمارات" },
  ];

  const whyChooseCards = [
    {
      title: lang === "en" ? "Experienced Legal Professionals" : t.why1Title,
      desc:
        lang === "en"
          ? "Our team of qualified lawyers and legal consultants provides practical guidance across corporate, litigation, notary, and advisory services."
          : t.why1Desc,
    },
    {
      title: lang === "en" ? "Trusted Legal Solutions" : t.why2Title,
      desc:
        lang === "en"
          ? "We deliver accurate, timely, and compliant legal support tailored to the needs of individuals, investors, and businesses in the UAE."
          : t.why2Desc,
    },
    {
      title: lang === "en" ? "Comprehensive Services" : t.why3Title,
      desc:
        lang === "en"
          ? "From company formation and contracts to dispute resolution and court representation, we provide end-to-end legal solutions under one roof."
          : t.why3Desc,
    },
    {
      title: lang === "en" ? "Client-Centered Approach" : t.why4Title,
      desc:
        lang === "en"
          ? "Every client receives personalized attention, transparent communication, and strategic legal advice focused on achieving the best possible outcome."
          : t.why4Desc,
    },
  ];

  return (
    <div dir={isRTL ? "rtl" : "ltr"} lang={lang} className="bg-white">
      <PageHero
        brand="Almahy"
        title={copy.heroTitle}
        description={copy.heroDesc}
        imageSrc="/assets/banner/who-we-are-lawyers-banner.png"
        imageAlt={copy.heroTitle}
        imagePosition="center"
        imageClassName="brightness-[1.35] saturate-[1.1] contrast-[1.01]"
        overlayClassName={
          isRTL
            ? "bg-gradient-to-l from-black/50 via-black/10 to-transparent"
            : "bg-gradient-to-r from-black/50 via-black/10 to-transparent"
        }
        animateImage
        ctaHref={`/${lang}/contact`}
        ctaLabel={lang === "en" ? "Book a consultation" : "احجز استشارة"}
        secondaryCtaHref="tel:+971504096028"
        secondaryCtaLabel={lang === "en" ? "Call us" : "اتصل بنا"}
        isRTL={isRTL}
        compact
      />

      {/* Stats */}
      <section className="border-b border-brand-border bg-brand-paper py-16 md:py-20">
        <Container>
          <ScrollReveal variant="up">
            <SectionHeader
              eyebrow={copy.statsEyebrow}
              title={lang === "en" ? "A firm built on results" : "مكتب مبني على النتائج"}
              align="center"
              className="mb-12"
            />
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-x-8 md:grid-cols-4 lg:gap-x-12">
            {aboutStats.map((stat, index) => (
              <ScrollReveal
                key={stat.label}
                variant="up"
                delay={index * 90}
                className="border-t border-brand-border py-8 md:py-10"
              >
                <p className="font-display text-4xl font-medium tracking-tight text-brand-accent md:text-5xl">
                  {stat.value}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed text-brand-ink-muted md:text-base ${
                    isRTL ? "normal-case" : "uppercase tracking-[0.12em]"
                  }`}
                >
                  {stat.label}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Firm story */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal
              variant={isRTL ? "right" : "left"}
              className="lg:col-span-5"
            >
              <SectionHeader eyebrow={copy.aboutEyebrow} title={copy.aboutTitle} />
            </ScrollReveal>
            <ScrollReveal
              variant={isRTL ? "left" : "right"}
              delay={120}
              className="lg:col-span-7"
            >
              <p className="text-base leading-relaxed text-brand-ink-muted md:text-lg">{t.aboutDesc1}</p>
              <p className="mt-6 text-base leading-relaxed text-brand-ink-muted md:text-lg">{t.aboutDesc2}</p>

              <div className="mt-10 border-t border-brand-border pt-10">
                <h3 className="font-display text-2xl font-medium text-brand-ink md:text-3xl">
                  {copy.valuesTitle}
                </h3>
                <ul className="mt-6 space-y-4">
                  {copy.values.map((value, index) => (
                    <ScrollReveal
                      key={value}
                      as="li"
                      variant="up"
                      delay={180 + index * 70}
                      className="flex items-start gap-3 text-brand-ink-muted"
                    >
                      <span className="mt-2 h-px w-4 shrink-0 bg-brand-accent" aria-hidden="true" />
                      <span className="text-base leading-relaxed">{value}</span>
                    </ScrollReveal>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="scale" delay={100} className="mt-16 md:mt-20">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-paper">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
                alt={lang === "en" ? "Team meeting" : "اجتماع الفريق"}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Team — placed directly after About Almahy Legal Services */}
      <AboutTeamShowcase
        locale={lang}
        eyebrow={copy.teamEyebrow}
        title={copy.teamTitle}
        description={copy.teamDesc}
        members={teamMembers.map((member) => ({
          slug: member.slug,
          name: lang === "ar" ? member.nameAr : member.nameEn,
          position: lang === "ar" ? member.positionAr : member.positionEn,
          photo: member.photo,
        }))}
      />

      {/* Mission & Vision */}
      <section className="border-y border-brand-border bg-brand-paper py-16 md:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <ScrollReveal variant={isRTL ? "right" : "left"}>
              <SectionHeader eyebrow={lang === "en" ? "Mission" : "رسالتنا"} title={t.missionTitle} />
              <p className="mt-6 text-base leading-relaxed text-brand-ink-muted md:text-lg">{t.missionDesc}</p>
            </ScrollReveal>
            <ScrollReveal variant={isRTL ? "left" : "right"} delay={120}>
              <SectionHeader eyebrow={lang === "en" ? "Vision" : "رؤيتنا"} title={t.visionTitle} />
              <p className="mt-6 text-base leading-relaxed text-brand-ink-muted md:text-lg">{t.visionDesc}</p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="scale" delay={100} className="mt-16">
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-brand-paper">
              <Image
                src="/assets/banner/mission-vision-banner.png"
                alt={lang === "en" ? "Mission and vision" : "الرسالة والرؤية"}
                fill
                className="object-cover brightness-[1.12] saturate-[1.08]"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-16 md:py-24">
        <Container>
          <ScrollReveal variant="up">
            <SectionHeader
              eyebrow={lang === "en" ? "Why Almahy" : "لماذا المحامي"}
              title={t.whyChooseTitle}
              className="mb-12"
            />
          </ScrollReveal>
          <ul className="grid gap-0 sm:grid-cols-2">
            {whyChooseCards.map((card, index) => (
              <ScrollReveal
                key={card.title}
                as="li"
                variant="up"
                delay={index * 90}
                className="border-t border-brand-border py-6 pe-6"
              >
                <h3 className="font-display text-xl font-medium text-brand-ink md:text-2xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted md:text-base">{card.desc}</p>
              </ScrollReveal>
            ))}
          </ul>
        </Container>
      </section>

      <CTA locale={lang} />
    </div>
  );
}

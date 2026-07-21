"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { translations, Locale } from "@/lib/translations";

import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import ServicesSection from "@/components/ServicesSection";
import GoogleReviews from "@/components/GoogleReviews";
import Stats from "@/components/Stats";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import AboutSectionWithVideo from "@/components/AboutSectionWithVideo";
import HeroLegalSearchPanel from "@/components/HeroLegalSearchPanel";
import HeroBackgroundSlider, { HeroSlideIndicators } from "@/components/HeroBackgroundSlider";
import { getHeroSlides } from "@/lib/hero-slides";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const params = useParams();
  const locale = params?.locale as string;

  const lang: Locale = locale === "ar" ? "ar" : "en";
  const isRTL = lang === "ar";
  const t = translations[lang];
  const reduceMotionPref = useReducedMotion();

  const heroSlides = getHeroSlides(lang);

  const [slideIdx, setSlideIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const reduceMotion = usePrefersReducedMotion() || Boolean(reduceMotionPref);

  useEffect(() => {
    if (reduceMotion) return;

    let fadeOutTimer: NodeJS.Timeout | undefined;
    let slideTimer: NodeJS.Timeout | undefined;
    if (fade) {
      fadeOutTimer = setTimeout(() => setFade(false), 4500);
    } else {
      slideTimer = setTimeout(() => {
        setSlideIdx((prev) => (prev + 1) % heroSlides.length);
        setFade(true);
      }, 600);
    }
    return () => {
      if (fadeOutTimer) clearTimeout(fadeOutTimer);
      if (slideTimer) clearTimeout(slideTimer);
    };
  }, [fade, slideIdx, heroSlides.length, reduceMotion]);

  const currentSlide = heroSlides[slideIdx % heroSlides.length];
  const currentHeadline = currentSlide.headline.join("\n");

  const [yearsCount, setYearsCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => setYearsCount(38));
      return () => window.cancelAnimationFrame(frame);
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setYearsCount(i);
      if (i >= 38) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  const goToSlide = (index: number) => {
    setSlideIdx(index % heroSlides.length);
    setFade(true);
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"} lang={lang} className="w-full bg-[#0A0A0A]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[760px] w-full items-center overflow-hidden pt-28 pb-14 md:min-h-[720px] md:pt-32 lg:min-h-[780px]">
        <HeroBackgroundSlider slides={heroSlides} activeIndex={slideIdx} isRTL={isRTL} />
        <div
          className={`absolute inset-0 ${
            isRTL ? "bg-gradient-to-l" : "bg-gradient-to-r"
          } from-[#0A0A0A]/72 via-[#0A0A0A]/32 to-[#0A0A0A]/8`}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent" />

        <div className="relative z-10 w-full">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 md:px-8 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:gap-16">
            <motion.div
              className={`flex flex-col items-start gap-5 ${
                isRTL ? "text-right xl:items-end" : "text-left"
              }`}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease }}
            >
              <motion.span
                className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A84C]"
                initial={reduceMotion ? false : { opacity: 0, x: isRTL ? 16 : -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease }}
              >
                <span className="h-px w-6 bg-[#C9A84C]" aria-hidden="true" />
                {isRTL ? "دَع المحكمة لنا" : "Leave Court To Us"}
              </motion.span>

              <h1
                className={`min-h-[100px] whitespace-pre-line font-display text-3xl font-medium leading-[1.05] text-white drop-shadow-2xl transition-opacity duration-700 md:min-h-[130px] md:text-5xl lg:min-h-[150px] ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              >
                {currentHeadline}
              </h1>

              <motion.div
                className="flex w-full flex-row items-start"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease }}
              >
                <div className="me-4 mt-1 h-14 w-1 shrink-0 bg-[#C9A84C]" />
                <p className="text-base font-normal leading-8 text-white/85 md:text-lg">
                  {isRTL
                    ? "نحن منارة خبرتك القانونية، حيث تتحول القضايا الصعبة إلى انتصارات. واجه التحديات القانونية بثقة بينما نتولى نحن التعقيدات."
                    : "Almahy for Legal Services provides trusted legal consultation, corporate services, notary services, and comprehensive legal solutions for individuals and businesses across the UAE."}
                </p>
              </motion.div>

              <div className="mt-3 w-full max-w-2xl xl:hidden">
                <HeroLegalSearchPanel locale={lang} />
              </div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease }}
                whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href={`/${lang}/services`}
                  className="group inline-flex w-fit items-center justify-center gap-3 border border-[#C9A84C] bg-[#C9A84C] px-6 py-3 text-base font-semibold tracking-wide text-[#0A0A0A] transition-colors duration-300 hover:bg-[#b8973f] md:px-8 md:py-4 md:text-lg"
                >
                  <span className="text-xl font-extrabold transition-transform duration-300 group-hover:scale-110">
                    +
                  </span>
                  <span>{isRTL ? "اعرف المزيد" : "Learn More"}</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="hidden min-w-0 flex-col items-start gap-10 xl:flex"
              initial={reduceMotion ? false : { opacity: 0, x: isRTL ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
            >
              <div className={isRTL ? "text-right" : "text-left"}>
                <p dir="ltr" className="font-display text-[5.5rem] font-medium leading-none text-white drop-shadow-lg xl:text-[6.5rem]">
                  {yearsCount}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#C9A84C]">
                  {isRTL ? "عامًا من التميز القانوني" : "Years of Legal Excellence"}
                </p>
                <p className="mt-1 text-sm text-white/70">
                  {isRTL ? "موثوقون في دبي وجميع الإمارات" : "Trusted across Dubai & the UAE"}
                </p>
              </div>

              <HeroLegalSearchPanel locale={lang} className="w-full max-w-[430px]" align="start" />
            </motion.div>
          </div>
        </div>

        <HeroSlideIndicators
          count={heroSlides.length}
          activeIndex={slideIdx}
          onSelect={goToSlide}
          isRTL={isRTL}
        />
      </section>

      <ClientLogosMarquee locale={lang} />

      <AboutSectionWithVideo
        t={{
          aboutTestimonial: t.aboutTestimonial,
          aboutUsLabel: t.aboutUsLabel,
          aboutHeadline: t.aboutHeadline,
          aboutDescription: t.aboutDescription,
        }}
        isRTL={isRTL}
      />

      <ServicesSection locale={lang} />

      <Stats locale={lang} />

      <GoogleReviews locale={lang} />

      <FAQ locale={lang} />

      <CTA locale={lang} />
    </div>
  );
}

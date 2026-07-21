'use client';

import { Locale } from '@/lib/translations';
import { useEffect, useState, useRef } from 'react';
import ScrollReveal from '@/components/ScrollReveal';

interface StatProps {
  number: string;
  label: string;
  index: number;
  isArabic?: boolean;
}

function StatItem({ number, label, index, isArabic = false }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  const targetNumber = parseFloat(number.replace(/[^0-9.]/g, ''));
  const hasPlus = number.includes('+');
  const hasPercent = number.includes('%');
  const hasB = number.includes('B');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const frame = window.requestAnimationFrame(() => setCount(targetNumber));
      return () => window.cancelAnimationFrame(frame);
    }

    const duration = 1800;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(targetNumber * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, targetNumber]);

  const displayValue = () => {
    const numeric = hasB ? count.toFixed(2) : Math.round(count).toLocaleString('en-US');
    let value = hasB ? `${numeric}B` : numeric;
    if (hasPlus) value += '+';
    if (hasPercent) value += '%';
    return value;
  };

  return (
    <div
      ref={itemRef}
      className={`depth-card group relative overflow-hidden rounded-2xl border border-[#e8e1d6] bg-white p-6 shadow-[0_12px_35px_rgba(40,31,16,0.07)] transition-all duration-500 hover:border-[#C9A84C]/60 md:p-8 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-start scale-x-0 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent transition-transform duration-700 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div dir="ltr" className="font-display text-4xl font-semibold tracking-tight text-[#9a7928] transition-colors duration-300 group-hover:text-[#C9A84C] md:text-5xl lg:text-[3.4rem]">
        {displayValue()}
      </div>

      <div className="mt-4 h-px w-10 bg-[#C9A84C]/50 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C9A84C]" aria-hidden="true" />

      <p
        className={`mt-4 text-sm leading-relaxed text-[#5c574f] transition-colors duration-300 group-hover:text-[#14110f] md:text-[15px] ${
          isArabic ? 'normal-case' : 'uppercase tracking-[0.14em]'
        }`}
      >
        {label}
      </p>
    </div>
  );
}

export default function Stats({ locale }: { locale: Locale }) {
  const content = {
    en: {
      badge: 'OUR ACHIEVEMENTS',
      title: 'Our Proven Track Record',
      stats: [
        { number: '15+', label: 'Years of Experience' },
        { number: '5500', label: 'Cases Won' },
        { number: '99%', label: 'Satisfied Clients' },
        { number: '50+', label: 'Professional Team Members' },
        { number: '50,000+', label: 'Legal Documents Processed' },
        { number: '25+', label: 'Countries Served' },
      ],
    },
    ar: {
      badge: 'إنجازاتنا',
      title: 'نعيش ونعمل عالمياً',
      stats: [
        { number: '15+', label: 'سنوات من الخبرة' },
        { number: '5500', label: 'قضية فازت بها' },
        { number: '99%', label: 'عملاء راضون' },
        { number: '50+', label: 'أعضاء الفريق المحترف' },
        { number: '50,000+', label: 'الوثائق القانونية المعالجة' },
        { number: '25+', label: 'الدول المخدومة' },
      ],
    },
  };

  const pageContent = content[locale];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f7f4ee] py-24 md:py-32"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      lang={locale}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(201,168,76,0.22), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-content px-4 md:px-8">
        <ScrollReveal className="mb-14 text-center md:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A84C]">
            {pageContent.badge}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14110f] md:text-4xl lg:text-5xl">
            {pageContent.title}
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-0" aria-hidden="true">
            <span className="h-px w-10 bg-[#14110f]/20" />
            <span className="h-[3px] w-10 bg-[#C9A84C]" />
            <span className="h-px w-10 bg-[#14110f]/20" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-5">
          {pageContent.stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              number={stat.number}
              label={stat.label}
              index={index}
              isArabic={locale === 'ar'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

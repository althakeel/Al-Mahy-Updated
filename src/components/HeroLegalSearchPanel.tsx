'use client';

import SiteSearch from '@/components/SiteSearch';
import { Locale } from '@/lib/translations';

interface HeroLegalSearchPanelProps {
  locale: Locale;
  className?: string;
  align?: 'start' | 'end';
}

const copy = {
  en: { label: 'AI Legal Search' },
  ar: { label: 'بحث قانوني ذكي' },
};

export default function HeroLegalSearchPanel({ locale, className = '' }: HeroLegalSearchPanelProps) {
  const t = copy[locale];
  const isRTL = locale === 'ar';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  return (
    <div className={`w-full ${className}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <p className={`mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#C9A84C] ${textAlign}`}>
        {t.label}
      </p>
      <SiteSearch
        locale={locale}
        variant="hero"
        heroTone="light"
        showPopular
        showRecent
        maxPopular={3}
        maxRecent={4}
        className="[&_input]:border-white/80 [&_input]:bg-white [&_input]:text-[#14110f] [&_input]:placeholder:text-[#68635d] [&_input]:focus:border-[#C9A84C] [&_input]:focus:ring-[#C9A84C]/25"
      />
    </div>
  );
}

'use client';

import Link from "next/link";
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { translations, Locale } from '@/lib/translations';
import ScrollReveal from '@/components/ScrollReveal';

const contactLinks = [
  {
    label: "info@almahy.com",
    href: "mailto:info@almahy.com",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6.8c0-.993.0-1.49.194-1.86a1.6 1.6 0 0 1 .696-.696C5.26 4 5.757 4 6.75 4h10.5c.993 0 1.49 0 1.86.244.3.194.502.479.605.802.076.238.076.508.076 1.346v7.416c0 .993 0 1.49-.244 1.86a1.6 1.6 0 0 1-.696.696c-.31.2-.68.244-1.24.257v0l-11.7.019c-.993 0-1.49 0-1.86-.244a1.6 1.6 0 0 1-.696-.696C4 15.23 4 14.734 4 13.74Z" />
        <path d="m5 6 7 5 7-5" />
      </svg>
    ),
  },
  {
    label: "legal@almahy.com",
    href: "mailto:legal@almahy.com",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6.8c0-.993.0-1.49.194-1.86a1.6 1.6 0 0 1 .696-.696C5.26 4 5.757 4 6.75 4h10.5c.993 0 1.49 0 1.86.244.3.194.502.479.605.802.076.238.076.508.076 1.346v7.416c0 .993 0 1.49-.244 1.86a1.6 1.6 0 0 1-.696.696c-.31.2-.68.244-1.24.257v0l-11.7.019c-.993 0-1.49 0-1.86-.244a1.6 1.6 0 0 1-.696-.696C4 15.23 4 14.734 4 13.74Z" />
        <path d="m5 6 7 5 7-5" />
      </svg>
    ),
  },
  {
    label: "+971 4264 8831",
    href: "tel:+97142648831",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6.5 3h3l1 4-2 .8a10 10 0 0 0 4.2 4.2l.8-2 4 1v3a2 2 0 0 1-2.3 2 16 16 0 0 1-7.7-3.6 16 16 0 0 1-3.6-7.7A2 2 0 0 1 6.5 3Z" />
      </svg>
    ),
  },
  {
    label: "+971 5040 96028",
    href: "tel:+971504096028",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6.5 3h3l1 4-2 .8a10 10 0 0 0 4.2 4.2l.8-2 4 1v3a2 2 0 0 1-2.3 2 16 16 0 0 1-7.7-3.6 16 16 0 0 1-3.6-7.7A2 2 0 0 1 6.5 3Z" />
      </svg>
    ),
  },
  
];

export default function Footer({ locale }: { locale: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const isValidLoc = locale === 'en' || locale === 'ar';
  const lang = isValidLoc ? (locale as Locale) : 'en';
  const t = translations[lang];

  const switchLanguage = (newLocale: Locale) => {
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
  };

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [newsletterFeedback, setNewsletterFeedback] = useState('');

  const newsletterCopy = {
    sending: lang === 'ar' ? 'جارٍ الاشتراك...' : 'Subscribing...',
    success: lang === 'ar' ? 'شكراً لاشتراكك!' : 'Thank you for subscribing!',
    error: lang === 'ar' ? 'تعذّر الاشتراك. حاول مرة أخرى.' : "Couldn't subscribe. Please try again.",
    invalid: lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email.',
  };

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterStatus('error');
      setNewsletterFeedback(newsletterCopy.invalid);
      return;
    }

    setNewsletterStatus('sending');
    setNewsletterFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.success) {
        setNewsletterStatus('success');
        setNewsletterFeedback(newsletterCopy.success);
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
        setNewsletterFeedback(json?.message || newsletterCopy.error);
      }
    } catch {
      setNewsletterStatus('error');
      setNewsletterFeedback(newsletterCopy.error);
    }
  };

  const serviceLinks = [
    { href: `/${lang}/services`, label: t.ourServices },
    { href: `/${lang}/legal-services`, label: lang === 'ar' ? 'الخدمات القانونية' : 'Legal Services' },
    { href: `/${lang}/corporate-services`, label: lang === 'ar' ? 'الخدمات المؤسسية' : 'Corporate Services' },
    { href: `/${lang}/pricing-table`, label: t.pricing },
  ];

  const firmLinks = [
    { href: `/${lang}/about`, label: t.whoAreWe },
    { href: `/${lang}/blogs`, label: t.blogs },
    { href: `/${lang}/contact`, label: t.contactUs },
    { href: `/${lang}/second-passport`, label: lang === 'ar' ? 'جواز السفر الثاني' : 'Second Passport' },
  ];

  return (
    <footer className="bg-[#0A0A0A] text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <ScrollReveal as="div" variant="up" className="mx-auto max-w-content px-4 py-14 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <ScrollReveal variant="up" delay={0} className="space-y-4">
            <Link href={`/${lang}`} className="inline-block">
              <span className="font-display text-xl tracking-tight text-white">Almahy Legal Services</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/65">
              {lang === 'ar'
                ? 'خدمات قانونية ومؤسسية واستشارية شاملة للأفراد والشركات والمستثمرين في دولة الإمارات.'
                : 'Comprehensive legal, corporate, and advisory services for individuals, businesses, and investors across the UAE.'}
            </p>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={80} className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
              {lang === 'ar' ? 'الخدمات' : 'Services'}
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={160} className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
              {lang === 'ar' ? 'الشركة' : 'Firm'}
            </h3>
            <ul className="space-y-2.5">
              {firmLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={240} className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                {t.footerOurAddress}
              </h3>
              <div className="space-y-1 text-sm leading-relaxed text-white/75">
                <p>2nd Floor, Al Saqr Business Tower</p>
                <p>Sheikh Zayed Rd, DIFC</p>
                <p>Dubai, United Arab Emirates</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                {t.footerConnectWithUs}
              </h3>
              <ul className="space-y-2">
                {contactLinks.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith('tel:') || item.href.startsWith('mailto:') ? (
                      <a
                        href={item.href}
                        className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-brand-accent"
                      >
                        <span className="text-[#C9A84C]">{item.icon}</span>
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-brand-accent"
                      >
                        <span className="text-[#C9A84C]">{item.icon}</span>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                {t.footerNewsletter}
              </h3>
              <p className="text-sm text-white/65">{t.footerNewsletterDesc}</p>
              <form onSubmit={handleNewsletterSubmit} className="flex items-stretch border border-white/15">
                <input
                  type="email"
                  name="newsletter"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.footerEmailPlaceholder}
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'sending'}
                  className="flex shrink-0 items-center justify-center bg-brand-accent px-4 text-[#0A0A0A] transition-colors hover:bg-brand-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label="Subscribe"
                >
                  {newsletterStatus === 'sending' ? (
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="m4 10 7 3 9-7-16 4-1 7 4-4" />
                    </svg>
                  )}
                </button>
              </form>
              {newsletterFeedback ? (
                <p className={`text-sm ${newsletterStatus === 'success' ? 'text-emerald-400' : 'text-[#DE3B34]'}`}>
                  {newsletterFeedback}
                </p>
              ) : null}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="fade" delay={120} className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footerText}</p>
          <div className="flex flex-wrap items-center gap-4 text-white/60">
            <Link href={`/${lang}/privacy`} className="transition-colors hover:text-brand-accent">
              {t.footerPrivacy}
            </Link>
            <Link href={`/${lang}/terms`} className="transition-colors hover:text-brand-accent">
              {t.footerTerms}
            </Link>
            <div className="flex items-center gap-2 border-white/15 ltr:border-l ltr:pl-4 rtl:border-r rtl:pr-4">
              <button
                onClick={() => switchLanguage('en')}
                className={`text-xs font-medium tracking-wide transition-colors ${
                  lang === 'en' ? 'text-brand-accent' : 'text-white/50 hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-white/20">|</span>
              <button
                onClick={() => switchLanguage('ar')}
                className={`text-xs font-medium tracking-wide transition-colors ${
                  lang === 'ar' ? 'text-brand-accent' : 'text-white/50 hover:text-white'
                }`}
              >
                AR
              </button>
            </div>
          </div>
        </ScrollReveal>
      </ScrollReveal>
    </footer>
  );
}

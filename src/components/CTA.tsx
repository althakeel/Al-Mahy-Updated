'use client';

import Link from 'next/link';
import {
  motion,
  useReducedMotion,
} from 'framer-motion';
import { Locale, translations } from '@/lib/translations';

interface CTAProps {
  locale?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTA({ locale = 'en' }: CTAProps) {
  const isValidLoc = locale === 'en' || locale === 'ar';
  const lang = isValidLoc ? (locale as Locale) : 'en';
  const t = translations[lang];
  const reduceMotion = useReducedMotion();

  const whatsappUrl =
    lang === 'ar'
      ? 'https://wa.me/971504096028?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%B5%D9%88%D9%84%20%D8%B9%D9%84%D9%89%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D9%82%D8%A7%D9%86%D9%88%D9%86%D9%8A%D8%A9'
      : 'https://wa.me/971504096028?text=Hello%2C%20I%20would%20like%20to%20get%20legal%20services';

  const features = [
    lang === 'ar' ? 'دعم 24/7' : '24/7 Support',
    lang === 'ar' ? 'فريق خبراء' : 'Expert Team',
    lang === 'ar' ? 'خدمة سريعة' : 'Fast Service',
    lang === 'ar' ? 'سرية' : 'Confidential',
  ];

  return (
    <section className="relative w-full overflow-hidden border-t border-white/10 bg-[#0A0A0A] py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute -start-24 top-10 h-72 w-72 rounded-full bg-[#C9A84C]/[0.12] blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, 28, 0], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -end-16 bottom-0 h-80 w-80 rounded-full bg-white/[0.05] blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, -24, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative mx-auto max-w-content px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="space-y-6"
            initial={reduceMotion ? false : { opacity: 0, x: lang === 'ar' ? 40 : -40 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease }}
          >
            <motion.p
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A84C]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.05, ease }}
            >
              {t.gulfStar}
            </motion.p>

            <motion.h2
              className="font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl lg:text-5xl"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
            >
              {t.servicesCTA}
            </motion.h2>

            <motion.p
              className="max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.18, ease }}
            >
              {t.servicesCTADesc}
            </motion.p>

            <ul className="grid grid-cols-2 gap-4 pt-2">
              {features.map((item, index) => (
                <motion.li
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/65"
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.22 + index * 0.07, ease }}
                  whileHover={reduceMotion ? undefined : { x: lang === 'ar' ? -4 : 4, color: '#ffffff' }}
                >
                  <span className="h-px w-4 bg-[#C9A84C]" aria-hidden="true" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: lang === 'ar' ? -40 : 40, rotateY: -8 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
            style={{ perspective: 1200 }}
          >
            <motion.div
              className="depth-card depth-card-dark relative overflow-hidden border border-white/15 bg-[#111111] p-5 sm:p-8 md:p-10 lg:p-12"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -8,
                      boxShadow: '0 28px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(201,168,76,0.25)',
                    }
              }
              transition={{ duration: 0.35 }}
            >
              <motion.span
                className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-[#C9A84C]/15 blur-2xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.35, 0.65, 0.35] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />

              <p className="relative mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {lang === 'ar' ? 'تواصل معنا' : 'Get in touch'}
              </p>

              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="relative break-all font-display text-2xl font-medium text-white transition-opacity hover:opacity-80 sm:text-3xl md:text-4xl"
              >
                +971 5040 96028
              </Link>

              <p className="relative mt-3 text-sm uppercase tracking-[0.15em] text-white/55">
                {lang === 'ar' ? 'تواصل معنا على واتساب' : 'Contact Us on WhatsApp'}
              </p>

              <div className="relative mt-8">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#C9A84C] bg-[#C9A84C] px-6 py-3 text-sm font-medium tracking-wide text-[#0A0A0A]"
                  whileHover={reduceMotion ? undefined : { scale: 1.04, backgroundColor: '#b8973f' }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          boxShadow: [
                            '0 0 0 0 rgba(201,168,76,0.35)',
                            '0 0 0 10px rgba(201,168,76,0)',
                            '0 0 0 0 rgba(201,168,76,0.35)',
                          ],
                        }
                  }
                  transition={{
                    boxShadow: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                    scale: { duration: 0.2 },
                  }}
                >
                  {lang === 'ar' ? 'الدردشة على واتساب' : 'Chat on WhatsApp'}
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { Locale } from '@/lib/translations';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ScrollReveal';

interface FAQProps {
  locale: Locale;
}

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: Record<Locale, FAQItem[]> = {
  en: [
    {
      question: "Why should I choose Almahy for Legal Services? ",
      answer: "We combine 38 years of legal expertise with practical solutions, personalized advice, and dedicated client support."
    },
    {
      question: "How can I schedule a consultation with your legal team? ",
      answer: "You can book a consultation by phone, email, WhatsApp, or through our website."
    },
    {
      question: "Do you assist both individuals and businesses? ",
      answer: "We provide legal services for individuals, startups, SMEs, and large corporations."
    },
    {
      question: "Can I receive legal advice without visiting your office? ",
      answer: "We offer legal consultations online, by phone, and through video meetings."
    },
    {
      question: "How quickly can I speak with a legal expert? ",
      answer: "We aim to arrange consultations as quickly as possible, often on the same business day."
    },
    {
      question: "Do you serve clients outside the UAE",
      answer: "We assist international clients with legal matters in the UAE through remote consultations."
    },
    {
      question: "What should I prepare before my first legal consultation? ",
      answer: "Bring any relevant documents and a summary of your legal matter for an effective consultation."
    },
    {
      question: "Are your legal consultations confidential? ",
      answer: "All consultations are handled with complete confidentiality and professional discretion."
    },
     {
      question: "How do you determine the legal strategy for a new case? ",
      answer: "We carefully review your case, assess the legal position, and develop a strategy tailored to your object"
    },
    {
      question: "Can your team communicate in multiple languages?",
      answer: "Our team assists clients in multiple languages to ensure clear and effective communication."
    },

  ],
  ar: [
    {
      question: "كم تكلف خدمات المحاسبة أو الضرائب؟",
      answer: "تختلف الأسعار حسب حجم الشركة واحتياجاتك. اتصل بنا للحصول على عرض سعر مخصص."
    },
    {
      question: "هل تقدمون باقات شهرية أو سنوية؟",
      answer: "نعم، نقدم باقات شهرية وسنوية حسب متطلبات عملك."
    },
    {
      question: "هل أنتم مسجلون لدى الهيئة الاتحادية للضرائب؟",
      answer: "نعم، نحن وكلاء ضرائب معتمدون لدى الهيئة الاتحادية للضرائب."
    },
    {
      question: "هل ستمثلوننا أمام الهيئة في حالة التدقيق؟",
      answer: "نعم، نقدم التمثيل الكامل أمام الهيئة الاتحادية للضرائب."
    },
    {
      question: "هل تقبلون البيانات إلكترونياً؟",
      answer: "نعم، نقبل البيانات الإلكترونية ونعمل مع جميع الأنظمة المحاسبية الرئيسية."
    },
    {
      question: "هل تساعدون في تنظيم الملفات القديمة أو المتأخرة؟",
      answer: "نعم، يمكننا مساعدتك في تنظيم وأرشفة سجلاتك."
    },
  ]
};

export default function FAQ({ locale }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = faqData[locale];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#f7f4ee] py-24 md:py-32">
      <div className="mx-auto max-w-content px-4 md:px-8">
        <ScrollReveal>
          <SectionHeader
            title={locale === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
            description={
              locale === 'en'
                ? "Find answers to common questions about our legal consultation, corporate services, notary services, and legal solutions in Dubai and across the UAE."
                : 'اطّلع على إجابات لأكثر الأسئلة شيوعًا حول خدماتنا القانونية، بما في ذلك الاستشارات القانونية، والخدمات المؤسسية، وخدمات الكاتب العدل، والحلول القانونية في دبي وجميع أنحاء دولة الإمارات العربية المتحدة.'
            }
            align="center"
            tone="light"
            className="mb-12 md:mb-16"
          />
        </ScrollReveal>

        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 60} variant="up">
            <div
              className={`depth-lift overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                openIndex === index
                  ? 'border-[#C9A84C]/60 shadow-[0_12px_32px_rgba(201,168,76,0.12)]'
                  : 'border-[#e8e1d6] shadow-[0_6px_20px_rgba(20,17,15,0.04)]'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="group flex w-full items-start justify-between gap-6 px-6 py-5 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A84C] md:px-7 md:py-6"
                aria-expanded={openIndex === index}
              >
                <span className="font-display text-lg font-medium leading-snug text-[#14110f] transition-colors duration-300 group-hover:text-[#9a7928] md:text-xl">
                  {faq.question}
                </span>
                <span
                  className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center text-[#C9A84C] transition-transform duration-300"
                  aria-hidden="true"
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                }`}
              >
                <p className="px-6 pb-6 text-base leading-relaxed text-[#5c574f] md:px-7 md:pb-7">
                  {faq.answer}
                </p>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

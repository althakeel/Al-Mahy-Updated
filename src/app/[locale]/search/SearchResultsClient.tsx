'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import SearchResultItem from '@/components/SearchResultItem';
import SiteSearch from '@/components/SiteSearch';
import { POPULAR_SEARCHES, SearchResult } from '@/lib/search-index';
import { Locale } from '@/lib/translations';

interface WebSource {
  title: string;
  url: string;
}

interface SearchResultsClientProps {
  locale: Locale;
  initialQuery: string;
  initialResults: SearchResult[];
}

const copy = {
  en: {
    title: 'Search',
    resultsFor: 'Results for',
    noQuery: 'Search legal services, ask a legal question, or find articles from our site and trusted external sources',
    noResults: 'No matching results found. See the AI legal guidance above, or try different keywords.',
    popular: 'Popular searches',
    type: { page: 'Page', service: 'Service', blog: 'Article', external: 'External' },
    aiTitle: 'AI Legal Guidance',
    aiLoading: 'Getting legal guidance for your question...',
    aiUnavailable: 'AI guidance is temporarily unavailable. Browse the results below or contact us for help.',
    relatedPages: 'From Almahy website',
    externalSources: 'From Google & the Web',
    webSources: 'Web sources used by AI',
    getConsultation: 'Get a Free Consultation',
    close: 'Close',
  },
  ar: {
    title: 'بحث',
    resultsFor: 'نتائج البحث عن',
    noQuery: 'ابحث في خدماتنا، اطرح سؤالاً قانونياً، أو اعثر على مقالات من موقعنا ومصادر خارجية موثوقة',
    noResults: 'لم نعثر على نتائج مطابقة. راجع الإرشاد القانوني أعلاه، أو جرّب كلمات بحث أخرى.',
    popular: 'عمليات بحث شائعة',
    type: { page: 'صفحة', service: 'خدمة', blog: 'مقال', external: 'خارجي' },
    aiTitle: 'إرشاد قانوني بالذكاء الاصطناعي',
    aiLoading: 'جاري إعداد الإرشاد القانوني لسؤالك...',
    aiUnavailable: 'الإرشاد بالذكاء الاصطناعي غير متاح مؤقتًا. تصفح النتائج أدناه أو تواصل معنا.',
    relatedPages: 'من موقع المحي',
    externalSources: 'من Google والويب',
    webSources: 'مصادر الويب المستخدمة بالذكاء الاصطناعي',
    getConsultation: 'احصل على استشارة مجانية',
    close: 'إغلاق',
  },
};

export default function SearchResultsClient({
  locale,
  initialQuery,
  initialResults,
}: SearchResultsClientProps) {
  const router = useRouter();
  const t = copy[locale];
  const isRTL = locale === 'ar';
  const [results, setResults] = useState(initialResults);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiDisclaimer, setAiDisclaimer] = useState<string | null>(null);
  const [webSources, setWebSources] = useState<WebSource[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiFailed, setAiFailed] = useState(false);

  const internalResults = useMemo(
    () => results.filter((r) => !r.isExternal && r.type !== 'external'),
    [results]
  );
  const externalResults = useMemo(
    () => results.filter((r) => r.isExternal || r.type === 'external'),
    [results]
  );

  useEffect(() => {
    setResults(initialResults);
  }, [initialResults]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!initialQuery.trim()) {
      setAiAnswer(null);
      setAiDisclaimer(null);
      setWebSources([]);
      setAiFailed(false);
      return;
    }

    const controller = new AbortController();

    const fetchAi = async () => {
      setAiLoading(true);
      setAiFailed(false);
      setAiAnswer(null);
      setAiDisclaimer(null);
      setWebSources([]);

      try {
        const response = await fetch('/api/search/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: initialQuery, locale }),
          signal: controller.signal,
        });
        const data = (await response.json()) as {
          success?: boolean;
          answer?: string;
          disclaimer?: string;
          webSources?: WebSource[];
        };

        if (data.success && data.answer) {
          setAiAnswer(data.answer);
          setAiDisclaimer(data.disclaimer ?? null);
          setWebSources(data.webSources ?? []);
        } else {
          setAiFailed(true);
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setAiFailed(true);
        }
      } finally {
        setAiLoading(false);
      }
    };

    void fetchAi();
    return () => controller.abort();
  }, [initialQuery, locale]);

  const handleClose = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
      return;
    }
    router.push(`/${locale}`);
  };

  const handlePopularClick = (term: string) => {
    router.push(`/${locale}/search?q=${encodeURIComponent(term)}`);
  };

  const getTypeLabel = (type: SearchResult['type']) =>
    t.type[type as keyof typeof t.type] ?? type;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/45 px-4 py-8 backdrop-blur-[2px] md:items-center md:py-10"
      dir={isRTL ? 'rtl' : 'ltr'}
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden border border-[#C9A84C]/35 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.28)]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
      >
        <div className="flex items-center justify-between border-b border-[#e8e1d6] bg-[#fcfaf6] px-5 py-4 md:px-7">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#9a7928] md:text-3xl">
            {t.title}
          </h1>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A84C]/40 text-[#9a7928] transition hover:bg-[#C9A84C]/10"
            aria-label={t.close}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[min(78vh,820px)] overflow-y-auto px-5 py-5 md:px-7 md:py-6">
          <div className="mb-6">
            <SiteSearch
              locale={locale}
              variant="page"
              className="[&_input]:border-[#e8e1d6] [&_input]:bg-white [&_input]:text-[#14110f] [&_input]:placeholder:text-[#8a857e] [&_input]:focus:border-[#C9A84C] [&_input]:focus:ring-[#C9A84C]/20"
            />
          </div>

          {!initialQuery ? (
            <div>
              <p className="mb-4 text-sm leading-relaxed text-[#5c574f]">{t.noQuery}</p>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">
                {t.popular}
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES[locale].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handlePopularClick(term)}
                    className="rounded-full border border-[#e8e1d6] bg-[#fcfaf6] px-4 py-2 text-sm font-medium text-[#9a7928] transition hover:border-[#C9A84C] hover:bg-[#C9A84C]/10"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <p className="mb-6 text-sm text-[#5c574f]">
                {t.resultsFor}{' '}
                <span className="font-semibold text-[#9a7928]">&ldquo;{initialQuery}&rdquo;</span>
              </p>

              {(aiLoading || aiAnswer || aiFailed) ? (
                <div className="mb-8 border border-[#C9A84C]/30 bg-[#fcfaf6] p-5 md:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A84C]/15 text-[#C9A84C]">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </span>
                    <h2 className="text-lg font-semibold text-[#9a7928]">{t.aiTitle}</h2>
                  </div>

                  {aiLoading ? (
                    <p className="animate-pulse text-sm text-[#8a857e]">{t.aiLoading}</p>
                  ) : aiAnswer ? (
                    <>
                      <div className="space-y-3 whitespace-pre-line text-sm leading-relaxed text-[#3f3a35]">
                        {aiAnswer}
                      </div>

                      {webSources.length > 0 ? (
                        <div className="mt-5">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C9A84C]">
                            {t.webSources}
                          </p>
                          <ul className="space-y-2">
                            {webSources.map((source) => (
                              <li key={source.url}>
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-start gap-2 border border-[#e8e1d6] bg-white px-4 py-3 text-sm text-[#5c574f] transition hover:border-[#C9A84C] hover:text-[#9a7928]"
                                >
                                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                  <span>
                                    <span className="font-semibold text-[#14110f]">{source.title}</span>
                                    <span className="mt-0.5 block truncate text-xs text-[#8a857e]">{source.url}</span>
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {aiDisclaimer ? (
                        <p className="mt-4 border border-[#e8e1d6] bg-white px-4 py-3 text-xs text-[#8a857e]">
                          {aiDisclaimer}
                        </p>
                      ) : null}
                      <Link
                        href={`/${locale}/contact`}
                        className="mt-4 inline-flex items-center gap-2 border border-[#C9A84C] bg-[#C9A84C] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition hover:bg-[#b8973f]"
                      >
                        {t.getConsultation}
                      </Link>
                    </>
                  ) : aiFailed ? (
                    <p className="text-sm text-[#5c574f]">{t.aiUnavailable}</p>
                  ) : null}
                </div>
              ) : null}

              {internalResults.length > 0 ? (
                <div className="mb-8">
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">
                    {t.relatedPages} ({internalResults.length})
                  </h3>
                  <ul className="space-y-3">
                    {internalResults.map((result) => (
                      <li key={result.id}>
                        <SearchResultItem
                          result={result}
                          locale={locale}
                          typeLabel={getTypeLabel(result.type)}
                          tone="light"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {externalResults.length > 0 ? (
                <div className="mb-2">
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A84C]">
                    {t.externalSources} ({externalResults.length})
                  </h3>
                  <ul className="space-y-3">
                    {externalResults.map((result) => (
                      <li key={result.id}>
                        <SearchResultItem
                          result={result}
                          locale={locale}
                          typeLabel={getTypeLabel(result.type)}
                          tone="light"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {internalResults.length === 0 && externalResults.length === 0 && !aiLoading && !aiAnswer ? (
                <p className="text-sm text-[#5c574f]">{t.noResults}</p>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

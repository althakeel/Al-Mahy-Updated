'use client';

import { CSSProperties, useEffect, useRef, useState } from 'react';

type CaseItem = {
  title: string;
  description: string;
};

type PaymentItem = {
  collection: string;
  finalPayment: string;
  advancePayment: string;
};

type PackagePlan = {
  rightTitle: string;
  rightSubtitle: string;
  headerGradient: string;
  paymentItems: PaymentItem[];
  note: string;
};

type ColumnHeader = {
  title: string;
  price?: string;
  contract?: string;
};

type PricingPackagesCarouselProps = {
  caseTypeLabel: string;
  colCollection: string;
  colFinal: string;
  colAdvance: string;
  caseItems: CaseItem[];
  packages: PackagePlan[];
  isArabic: boolean;
  maxWidthClassName?: string;
  noteRowIndex?: number | false;
  inclusionMode?: boolean;
  packageColumns?: [ColumnHeader, ColumnHeader, ColumnHeader];
  compactCaseColumn?: boolean;
};

export default function PricingPackagesCarousel({
  caseTypeLabel,
  colCollection,
  colFinal,
  colAdvance,
  caseItems,
  packages,
  isArabic,
  maxWidthClassName,
  noteRowIndex = 1,
  inclusionMode = false,
  packageColumns,
  compactCaseColumn = false,
}: PricingPackagesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stageHeight, setStageHeight] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktopCarousel, setIsDesktopCarousel] = useState(false);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dragStartXRef = useRef<number | null>(null);
  const whatsappPhone = (process.env.NEXT_PUBLIC_WHATSAPP_CHAT_NUMBER || '971504096028').replace(/[^\d]/g, '');

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktopCarousel(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + packages.length) % packages.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % packages.length);
  };

  const prevIndex = (currentIndex - 1 + packages.length) % packages.length;
  const nextIndex = (currentIndex + 1) % packages.length;

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (packages.length <= 1 || !isDesktopCarousel) return;
    event.preventDefault();
    dragStartXRef.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const finishDrag = (clientX: number) => {
    if (dragStartXRef.current === null) return;

    const deltaX = clientX - dragStartXRef.current;
    const swipeThreshold = 50;

    if (deltaX <= -swipeThreshold) {
      goNext();
    } else if (deltaX >= swipeThreshold) {
      goPrev();
    }

    dragStartXRef.current = null;
    setIsDragging(false);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    finishDrag(event.clientX);
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const handlePointerCancel = () => {
    dragStartXRef.current = null;
    setIsDragging(false);
  };

  const handleWhatsAppEnquiry = (
    event: React.MouseEvent<HTMLButtonElement>,
    caseTitle: string,
    caseDescription: string,
    packageTitle: string,
  ) => {
    event.stopPropagation();
    const cleanDescription = caseDescription
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .join('\n');

    const message = isArabic
      ? `مرحباً، أرغب في الاستفسار عن هذه الخدمة.\n\nالباقة: ${packageTitle}\nالخدمة: ${caseTitle}\nالتفاصيل:\n${cleanDescription}`
      : `Hello, I would like to enquire about this service.\n\nPackage: ${packageTitle}\nService: ${caseTitle}\nDetails:\n${cleanDescription}`;
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    const scopedWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
    const dataLayer = Array.isArray(scopedWindow.dataLayer) ? scopedWindow.dataLayer : [];
    dataLayer.push({
      event: 'whatsapp_click',
      whatsapp_url: url,
      link_text: isArabic ? 'استفسار واتساب' : 'WhatsApp enquiry',
      page_path: window.location.pathname,
      source: 'pricing_packages_carousel',
    });
    if (!Array.isArray(scopedWindow.dataLayer)) {
      Object.defineProperty(scopedWindow, 'dataLayer', {
        value: dataLayer,
        configurable: true,
        writable: true,
      });
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    if (!isDesktopCarousel) {
      const frame = window.requestAnimationFrame(() => setStageHeight(0));
      return () => window.cancelAnimationFrame(frame);
    }

    const updateStageHeight = () => {
      const activeCard = cardRefs.current[currentIndex];
      if (activeCard) {
        setStageHeight(activeCard.offsetHeight);
      }
    };

    updateStageHeight();
    const delayedMeasure = window.setTimeout(updateStageHeight, 320);
    window.addEventListener('resize', updateStageHeight);

    return () => {
      window.clearTimeout(delayedMeasure);
      window.removeEventListener('resize', updateStageHeight);
    };
  }, [currentIndex, packages.length, isDesktopCarousel]);

  const getRelativePosition = (index: number) => {
    let diff = index - currentIndex;
    const total = packages.length;

    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    return diff;
  };

  const getSlideStyle = (relativePosition: number): CSSProperties => {
    if (relativePosition === 0) {
      return {
        transform: 'translateX(0%) scale(1) rotateY(0deg)',
        opacity: 1,
        zIndex: 30,
        pointerEvents: 'auto',
      };
    }

    if (relativePosition === -1) {
      return {
        transform: 'translateX(-52%) scale(0.86) rotateY(30deg)',
        opacity: 0.5,
        zIndex: 20,
        pointerEvents: 'auto',
      };
    }

    if (relativePosition === 1) {
      return {
        transform: 'translateX(52%) scale(0.86) rotateY(-30deg)',
        opacity: 0.5,
        zIndex: 20,
        pointerEvents: 'auto',
      };
    }

    return {
      transform: relativePosition < 0 ? 'translateX(-84%) scale(0.72) rotateY(40deg)' : 'translateX(84%) scale(0.72) rotateY(-40deg)',
      opacity: 0,
      zIndex: 10,
      pointerEvents: 'none',
    };
  };

  const renderDescription = (description: string) => {
    const lines = description.split('\n').map((line) => line.trim()).filter((line) => line.length > 0);

    return (
      <div className="mt-1 text-[12px] leading-6 text-brand-ink-muted sm:text-[13px] sm:leading-7">
        {lines.map((line, lineIndex) => {
          if (line.startsWith('•')) {
            return (
              <div key={`${line}-${lineIndex}`} className="ms-4 list-item list-disc sm:ms-5">
                {line.replace(/^•\s*/, '')}
              </div>
            );
          }

          return <div key={`${line}-${lineIndex}`}>{line}</div>;
        })}
      </div>
    );
  };

  const renderInclusionIcon = (included: boolean) => (
    <span
      className={`inline-flex h-7 w-7 items-center justify-center ${
        included ? 'bg-brand-accent text-brand-ink' : 'border border-brand-border text-brand-ink-muted'
      }`}
      aria-label={included ? (isArabic ? 'مشمول' : 'Included') : isArabic ? 'غير مشمول' : 'Not included'}
    >
      {included ? (
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m5 10.5 3 3 7-7" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l8 8M14 6l-8 8" />
        </svg>
      )}
    </span>
  );

  const renderPaymentValue = (value: string) => {
    const normalized = value.trim().toLowerCase();
    const isIncluded = normalized === 'included' || normalized === 'مشمول';

    if (inclusionMode) {
      return renderInclusionIcon(isIncluded);
    }

    if (!isIncluded) {
      return <span className="block max-w-full whitespace-normal break-words text-[11px] leading-4">{value || '—'}</span>;
    }

    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-brand-accent" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 3.3 3.3 7.7-7.7" />
      </svg>
    );
  };

  const getPaymentForRow = (index: number, paymentItems: PaymentItem[]) => {
    if (noteRowIndex === false) {
      return paymentItems[index] ?? { collection: '', finalPayment: '', advancePayment: '' };
    }

    if (index === noteRowIndex) {
      return null;
    }

    const paymentIndex = index < noteRowIndex ? index : index - 1;
    return paymentItems[paymentIndex] ?? { collection: '', finalPayment: '', advancePayment: '' };
  };

  const renderColumnHeader = (column: ColumnHeader) => (
    <div className="flex h-full min-h-12 flex-col items-center justify-center px-1 py-2 sm:min-h-14">
      <div className="break-words">{column.title}</div>
      {column.price ? <div className="mt-1 text-[10px] font-bold normal-case tracking-normal text-brand-ink">{column.price}</div> : null}
      {column.contract ? <div className="text-[9px] font-medium normal-case tracking-normal text-brand-ink-muted">{column.contract}</div> : null}
    </div>
  );

  const resolvedColumns: [ColumnHeader, ColumnHeader, ColumnHeader] = packageColumns ?? [
    { title: colCollection },
    { title: colFinal },
    { title: colAdvance },
  ];

  const renderPaymentBlock = (payment: PaymentItem) => (
    <>
      <div className="grid grid-cols-1 gap-2 border-t border-brand-border bg-brand-paper/40 p-3 sm:hidden">
        {[
          { label: resolvedColumns[0].title, value: payment.collection },
          { label: resolvedColumns[1].title, value: payment.finalPayment },
          { label: resolvedColumns[2].title, value: payment.advancePayment },
        ].map((entry) => (
          <div key={entry.label} className="flex items-center justify-between gap-3 rounded-lg border border-brand-border bg-white px-3 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-brand-ink-muted">{entry.label}</span>
            <span className="text-right text-[11px] font-semibold text-brand-ink">{renderPaymentValue(entry.value)}</span>
          </div>
        ))}
      </div>

      <div className="hidden grid-cols-3 border-l border-brand-border border-t border-brand-border text-center text-[12px] font-semibold text-brand-ink even:bg-brand-paper/50 sm:grid">
        <div className="flex min-h-12 min-w-0 items-center justify-center border-r border-brand-border px-2 py-2">{renderPaymentValue(payment.collection)}</div>
        <div className="flex min-h-12 min-w-0 items-center justify-center border-r border-brand-border px-2 py-2">{renderPaymentValue(payment.finalPayment)}</div>
        <div className="flex min-h-12 min-w-0 items-center justify-center px-2 py-2">{renderPaymentValue(payment.advancePayment)}</div>
      </div>
    </>
  );

  const renderPackageCard = (pkg: PackagePlan, packageIndex: number) => {
    const tableRows = caseItems.map((item, index) => ({
      item,
      index,
      payment: getPaymentForRow(index, pkg.paymentItems),
    }));

    return (
      <section
        key={`${pkg.rightTitle}-${packageIndex}`}
        className="depth-card relative w-full min-w-0 overflow-hidden border border-brand-border bg-white text-brand-ink shadow-sm"
      >
        <div className="border-b border-brand-border bg-brand-dark px-3 py-4 text-center text-white sm:px-5 sm:py-5">
          <p className="font-display text-lg font-medium uppercase tracking-[0.04em] sm:text-xl sm:tracking-[0.06em] md:text-2xl">{pkg.rightTitle}</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80 sm:text-xs sm:tracking-[0.16em]">{pkg.rightSubtitle}</p>
        </div>

        <div
          className={`grid min-w-0 gap-0 ${
            compactCaseColumn ? 'lg:grid-cols-[1.25fr_1.75fr]' : 'lg:grid-cols-[1.65fr_1.35fr]'
          }`}
        >
          <div className="border-b border-brand-border bg-brand-paper px-3 py-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink lg:border-b-0 lg:border-r sm:px-5 sm:py-4 sm:text-sm sm:tracking-[0.12em]">
            {caseTypeLabel}
          </div>
          <div className="hidden grid-cols-3 border-l border-brand-border text-center text-[11px] font-bold uppercase tracking-[0.08em] text-brand-ink sm:grid">
            <div className="border-r border-brand-border bg-brand-paper">{renderColumnHeader(resolvedColumns[0])}</div>
            <div className="border-r border-brand-border bg-brand-paper">{renderColumnHeader(resolvedColumns[1])}</div>
            <div className="bg-brand-paper">{renderColumnHeader(resolvedColumns[2])}</div>
          </div>

          {tableRows.map(({ item, index, payment }) => (
            <div key={item.title} className="contents">
              <div className="group/case min-w-0 border-t border-brand-border px-3 py-3 odd:bg-brand-paper/50 sm:px-4">
                <div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
                  <h3 className="min-w-0 break-words font-display text-base font-medium leading-6 text-brand-ink md:text-lg">{item.title}:</h3>
                  {!inclusionMode ? (
                    <button
                      type="button"
                      onClick={(event) => handleWhatsAppEnquiry(event, item.title, item.description, pkg.rightTitle)}
                      onPointerDown={(event) => event.stopPropagation()}
                      aria-label={isArabic ? `استفسار واتساب عن ${item.title}` : `WhatsApp enquiry about ${item.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.01em] text-brand-accent transition hover:text-brand-accent-hover sm:text-[11px] sm:tracking-[0.02em] md:opacity-0 md:group-hover/case:opacity-100"
                    >
                      <span>{isArabic ? 'اطلب استشارة' : 'Request Consultation'}</span>
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3.5 10 8l-5 4.5" />
                      </svg>
                    </button>
                  ) : null}
                </div>
                {!inclusionMode ? (
                  <div className={packageColumns ? 'mt-1' : 'md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-300 md:group-hover/case:mt-1 md:group-hover/case:max-h-[40rem] md:group-hover/case:opacity-100'}>
                    {renderDescription(item.description)}
                  </div>
                ) : null}
              </div>
              {noteRowIndex !== false && index === noteRowIndex ? (
                <div className="flex min-h-16 items-center justify-center border-t border-brand-border bg-brand-paper px-4 py-3 text-center text-[11px] font-medium leading-5 text-brand-ink-muted lg:border-l">
                  {pkg.note}
                </div>
              ) : payment ? (
                renderPaymentBlock(payment)
              ) : null}
            </div>
          ))}
        </div>
        {noteRowIndex === false && pkg.note ? (
          <div className="border-t border-brand-border bg-brand-paper px-4 py-4 text-center text-[12px] leading-6 text-brand-ink-muted sm:px-5">
            {pkg.note}
          </div>
        ) : null}
      </section>
    );
  };

  const resolvedMaxWidthClassName = maxWidthClassName || 'max-w-[1160px]';
  const navControls =
    packages.length > 1 ? (
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2 text-brand-ink-muted">
          <button
            type="button"
            onClick={goPrev}
            onPointerDown={(event) => event.stopPropagation()}
            aria-label={isArabic ? 'الشريحة السابقة' : 'Previous slide'}
            className="border border-brand-border bg-white p-2 text-brand-ink transition hover:border-brand-accent hover:text-brand-accent"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 4.5 7 10l5.5 5.5" />
            </svg>
          </button>
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.06em] sm:inline">
            {isArabic ? `السابق: ${packages[prevIndex]?.rightTitle}` : `Prev: ${packages[prevIndex]?.rightTitle}`}
          </span>
        </div>

        <div className="min-w-0 flex-1 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-ink lg:hidden">
          {currentIndex + 1} / {packages.length}
        </div>

        <div className="flex items-center gap-2 text-brand-ink-muted">
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.06em] sm:inline">
            {isArabic ? `التالي: ${packages[nextIndex]?.rightTitle}` : `Next: ${packages[nextIndex]?.rightTitle}`}
          </span>
          <button
            type="button"
            onClick={goNext}
            onPointerDown={(event) => event.stopPropagation()}
            aria-label={isArabic ? 'الشريحة التالية' : 'Next slide'}
            className="border border-brand-border bg-white p-2 text-brand-ink transition hover:border-brand-accent hover:text-brand-accent"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m7.5 4.5 5.5 5.5-5.5 5.5" />
            </svg>
          </button>
        </div>
      </div>
    ) : null;

  if (packages.length === 1) {
    return (
      <div className={`mx-auto w-full min-w-0 ${resolvedMaxWidthClassName}`}>
        {renderPackageCard(packages[0], 0)}
      </div>
    );
  }

  if (!isDesktopCarousel) {
    return (
      <div className={`mx-auto w-full min-w-0 space-y-4 ${resolvedMaxWidthClassName}`}>
        {navControls}
        <div className="w-full min-w-0">{renderPackageCard(packages[currentIndex], currentIndex)}</div>
      </div>
    );
  }

  return (
    <div className={`mx-auto w-full min-w-0 space-y-5 overflow-x-clip ${resolvedMaxWidthClassName}`}>
      {navControls}

      <div
        className={`relative select-none px-2 pb-10 md:px-14 md:pb-12 [perspective:2400px] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{
          height: stageHeight || 320,
          transition: 'height 320ms cubic-bezier(0.2,0.8,0.2,1)',
          touchAction: 'pan-y',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {packages.map((pkg, index) => {
          const relativePosition = getRelativePosition(index);

          return (
            <div
              key={`${pkg.rightTitle}-${index}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              onClick={() => {
                if (relativePosition === -1) {
                  goPrev();
                } else if (relativePosition === 1) {
                  goNext();
                } else if (index !== currentIndex) {
                  setCurrentIndex(index);
                }
              }}
              className="absolute inset-x-0 top-0 origin-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform"
              style={getSlideStyle(relativePosition)}
            >
              {renderPackageCard(pkg, index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

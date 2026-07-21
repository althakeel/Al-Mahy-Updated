'use client';

import ScrollReveal from '@/components/ScrollReveal';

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
  paymentItems: PaymentItem[];
};

interface AccountingPackagesMatrixProps {
  caseTypeLabel: string;
  colCollection: string;
  colFinal: string;
  colAdvance: string;
  caseItems: CaseItem[];
  packages: PackagePlan[];
  isArabic: boolean;
}

export default function AccountingPackagesMatrix({
  caseTypeLabel,
  colCollection,
  colFinal,
  colAdvance,
  caseItems,
  packages,
  isArabic,
}: AccountingPackagesMatrixProps) {
  const additionalService = caseItems.find((item) => item.title === 'Additional Services' || item.title === 'خدمات إضافية');
  const mainServices = caseItems.filter((item) => item !== additionalService);
  const regularEmployee = isArabic ? 'موظف منتظم' : 'Regular Employee';
  const temporaryEmployee = isArabic ? 'موظف مؤقت' : 'Temporary Employee';
  const tiers = [colCollection, colFinal, colAdvance];
  const auditingNote = isArabic
    ? 'موظف منتظم 6 أيام أسبوعياً. موظف مؤقت حتى 3 أيام أسبوعياً حسب متطلبات العميل.'
    : 'Regular employee 6 days per week. Temporary employee up to 3 days per week as per client requirements.';

  const rows = [
    ...mainServices.map((item, index) => ({
      title: item.title,
      description: item.description,
      paymentIndex: index === 0 ? 0 : index === 1 ? null : index - 1,
    })),
    {
      title: regularEmployee,
      description: isArabic ? 'موظف منتظم 6 أيام أسبوعياً.' : 'Regular employee 6 days per week.',
      paymentIndex: 5,
    },
    {
      title: temporaryEmployee,
      description: isArabic
        ? 'موظف مؤقت حتى 3 أيام أسبوعياً حسب متطلبات العميل.'
        : 'Temporary employee up to 3 days per week as per client requirements.',
      paymentIndex: 5,
    },
  ];

  const renderValue = (value: string) => {
    const included = value.trim().toLowerCase() === 'included' || value.trim() === 'مشمول';

    if (included) {
      return (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 3.3 3.3 7.7-7.7" />
          </svg>
          <span className="sr-only">{isArabic ? 'مشمول' : 'Included'}</span>
        </span>
      );
    }

    return value ? (
      <span className="block whitespace-normal break-words text-[10px] font-semibold leading-4 text-brand-ink">{value}</span>
    ) : (
      <span className="text-brand-ink-muted/50">—</span>
    );
  };

  const getValue = (pkg: PackagePlan, paymentIndex: number | null, tierIndex: number) => {
    if (paymentIndex === null) return '';
    const payment = pkg.paymentItems[paymentIndex];
    if (!payment) return '';
    return [payment.collection, payment.finalPayment, payment.advancePayment][tierIndex] ?? '';
  };

  const renderDescription = (description: string, alwaysVisible = false) => (
    <div
      className={
        alwaysVisible
          ? 'mt-2 space-y-1'
          : 'mt-1 max-h-0 space-y-1 overflow-hidden opacity-0 transition-all duration-300 group-hover/service:max-h-[34rem] group-hover/service:opacity-100'
      }
    >
      {description
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, index) => (
          <div
            key={`${line}-${index}`}
            className={`text-[11px] leading-5 text-brand-ink-muted ${line.startsWith('•') ? 'ms-4 list-item list-disc' : ''}`}
          >
            {line.replace(/^•\s*/, '')}
          </div>
        ))}
    </div>
  );

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1280px]">
      {/* Mobile / tablet: stacked package cards */}
      <div className="space-y-5 lg:hidden">
        {packages.map((pkg, packageIndex) => (
          <ScrollReveal key={pkg.rightTitle} delay={packageIndex * 100} variant="up">
          <section className="overflow-hidden border border-brand-border bg-white shadow-sm">
            <div className="border-b border-brand-border bg-brand-dark px-4 py-4 text-center text-white">
              <h3 className="font-display text-lg font-medium uppercase tracking-[0.04em]">{pkg.rightTitle}</h3>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/75">{pkg.rightSubtitle}</p>
            </div>

            <div className="divide-y divide-brand-border">
              {rows.map((row) => (
                <div key={`${pkg.rightTitle}-${row.title}`} className="px-4 py-4">
                  <h4 className="font-display text-sm font-medium text-brand-ink">{row.title}</h4>
                  {renderDescription(row.description, true)}

                  {row.paymentIndex === null ? (
                    <p className="mt-3 rounded-lg bg-brand-paper px-3 py-3 text-center text-[11px] font-semibold leading-5 text-brand-ink-muted">
                      {auditingNote}
                    </p>
                  ) : (
                    <div className="mt-3 grid grid-cols-1 gap-2">
                      {tiers.map((tier, tierIndex) => (
                        <div
                          key={`${row.title}-${tier}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-brand-border bg-brand-paper/50 px-3 py-2.5"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-brand-ink-muted">{tier}</span>
                          <span className="text-right">{renderValue(getValue(pkg, row.paymentIndex, tierIndex))}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
          </ScrollReveal>
        ))}
      </div>

      {/* Desktop matrix */}
      <div className="hidden overflow-hidden rounded-t-2xl border border-brand-border bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <div className="min-w-[1100px]">
            <div className="grid grid-cols-[160px_repeat(9,minmax(90px,1fr))] border-b border-brand-border bg-brand-dark text-white">
              <div className="row-span-2 flex items-center border-e border-white/20 px-4 py-4 text-xs font-semibold uppercase tracking-[0.08em]">
                {caseTypeLabel}
              </div>
              {packages.map((pkg) => (
                <div key={pkg.rightTitle} className="col-span-3 border-e border-white/20 px-4 py-4 last:border-e-0">
                  <p className="font-display text-base font-medium uppercase tracking-[0.04em]">{pkg.rightTitle}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/75">{pkg.rightSubtitle}</p>
                </div>
              ))}

              {packages.flatMap((pkg) =>
                tiers.map((tier, tierIndex) => (
                  <div
                    key={`${pkg.rightTitle}-${tier}`}
                    className={`border-t border-e border-white/20 px-2 py-3 text-center text-[11px] font-bold uppercase tracking-[0.06em] ${
                      tierIndex === 2 ? 'border-e-white/35' : ''
                    }`}
                  >
                    {tier}
                  </div>
                )),
              )}
            </div>

            {rows.map((row, rowIndex) => (
              <div
                key={row.title}
                className={`group/service grid grid-cols-[160px_repeat(9,minmax(90px,1fr))] border-b border-brand-border last:border-b-0 ${
                  rowIndex % 2 ? 'bg-brand-paper/45' : 'bg-white'
                }`}
              >
                <div className="border-e border-brand-border px-4 py-3">
                  <h3 className="font-display text-sm font-medium text-brand-ink">{row.title}</h3>
                  {renderDescription(row.description)}
                </div>

                {row.paymentIndex === null ? (
                  <div className="col-span-9 flex min-h-14 items-center justify-center px-5 py-3 text-center text-[11px] font-semibold leading-5 text-brand-ink-muted">
                    {auditingNote}
                  </div>
                ) : (
                  packages.flatMap((pkg) =>
                    tiers.map((tier, tierIndex) => (
                      <div
                        key={`${row.title}-${pkg.rightTitle}-${tier}`}
                        className={`flex min-h-14 items-center justify-center border-e border-brand-border px-2 py-3 text-center ${
                          tierIndex === 2 ? 'border-e-brand-accent/35' : ''
                        }`}
                      >
                        {renderValue(getValue(pkg, row.paymentIndex, tierIndex))}
                      </div>
                    )),
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="border-t border-brand-border bg-brand-paper px-5 py-3 text-center text-xs text-brand-ink-muted">
          {isArabic ? 'مرّر فوق اسم الخدمة لعرض جميع التفاصيل.' : 'Hover over a service name to view all details.'}
        </p>
      </div>
    </div>
  );
}

import { useTranslations } from 'next-intl';

// One line icon per feature, drawn on a 24px grid.
const FEATURES: { id: string; icon: string }[] = [
  { id: 'experience', icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3' },
  { id: 'quality', icon: 'M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5' },
  { id: 'team', icon: 'M4 5h16v4H4zM4 15h16v4H4zM8 9v6M16 9v6' },
  { id: 'pricing', icon: 'M12 2v4M12 18v4M2 12h4M18 12h4M12 8a4 4 0 100 8 4 4 0 000-8z' },
  { id: 'warranty', icon: 'M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5' },
  { id: 'support', icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2' },
];

export default function WhyChooseUs() {
  const t = useTranslations('whyUs');

  return (
    <section className="on-dark section-padding bg-plaster-100">
      <div className="container-custom">
        <div className="sec-head is-center">
          <h2 className="h2">{t('title')}</h2>
          <p className="lead">{t('subtitle')}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ id, icon }) => (
            <div key={id} className="flex gap-5 bg-plaster-200/70 p-6 md:p-7">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cta text-cta-ink">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <div>
                <h3 className="h3 mb-2">{t(`${id}.title`)}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-600">{t(`${id}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

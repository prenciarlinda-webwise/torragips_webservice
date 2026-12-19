'use client';

import { useId, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { whatsappHref } from '@/components/features/StickyMobileCTA';
import { useQuoteModal } from '@/components/modals/QuoteModalContext';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { trackEvent } from '@/lib/analytics';

type Props = {
  // Sent as-is when the visitor taps the button without choosing anything.
  fallbackMessage: string;
};

const CHEVRON = (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FIELD =
  'w-full appearance-none border border-ink-300 bg-plaster-50 px-4 py-3.5 text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-ink-900';

// Three quick choices that open WhatsApp with the request already written.
// The full contact form stays one tap away for visitors who prefer it.
// Laid out as one row on desktop (a bar under the hero) and stacked on phones.
export default function QuoteCard({ fallbackMessage }: Props) {
  const locale = useLocale();
  const sq = locale === 'sq';
  const tNav = useTranslations('nav.servicesItems');
  const { open } = useQuoteModal();
  const uid = useId();

  const [service, setService] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');

  const services = [
    { value: 'gypsum', label: tNav('gypsum') },
    { value: 'plastering', label: tNav('plastering') },
    { value: 'painting', label: tNav('painting') },
  ];
  const cities = [
    { value: 'tirane', label: sq ? 'Tiranë' : 'Tirana' },
    { value: 'durres', label: 'Durrës' },
    { value: 'other', label: sq ? 'Qytet tjetër' : 'Another city' },
  ];

  const serviceLabel = services.find((s) => s.value === service)?.label;
  const cityLabel = city && city !== 'other' ? cities.find((c) => c.value === city)?.label : undefined;
  const m2 = area.trim();

  let message = fallbackMessage;
  if (serviceLabel || cityLabel || m2) {
    message = sq
      ? `Përshëndetje Torra Gips, dua një preventiv falas${serviceLabel ? ` për ${serviceLabel}` : ''}${cityLabel ? ` në ${cityLabel}` : ''}.${m2 ? ` Sipërfaqja është rreth ${m2} m².` : ''}`
      : `Hello Torra Gips, I would like a free quote${serviceLabel ? ` for ${serviceLabel}` : ''}${cityLabel ? ` in ${cityLabel}` : ''}.${m2 ? ` The area is about ${m2} m².` : ''}`;
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor={`${uid}-service`} className="label">
            {sq ? 'Shërbimi' : 'Service'}
          </label>
          <div className="relative">
            <select id={`${uid}-service`} className={`${FIELD} pr-10`} value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">{sq ? 'Zgjidhni shërbimin' : 'Choose a service'}</option>
              {services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            {CHEVRON}
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-city`} className="label">
            {sq ? 'Qyteti' : 'City'}
          </label>
          <div className="relative">
            <select id={`${uid}-city`} className={`${FIELD} pr-10`} value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">{sq ? 'Zgjidhni' : 'Choose'}</option>
              {cities.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {CHEVRON}
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-area`} className="label">
            {sq ? 'Sipërfaqja (m²)' : 'Area (m²)'}
          </label>
          <input
            id={`${uid}-area`}
            className={FIELD}
            inputMode="numeric"
            maxLength={6}
            placeholder={sq ? 'p.sh. 80' : 'e.g. 80'}
            value={area}
            onChange={(e) => setArea(e.target.value.replace(/[^\d.,]/g, ''))}
          />
        </div>

        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('quote_card_whatsapp', { service, city, has_area: Boolean(m2), form_locale: locale })}
          className="btn btn-lg w-full whitespace-nowrap bg-go text-white hover:bg-go-dark"
        >
          <WhatsAppIcon />
          {sq ? 'Dërgo në WhatsApp' : 'Send on WhatsApp'}
        </a>
      </div>

      <p className="mt-4 text-sm text-ink-600 lg:text-right">
        {sq ? 'Nuk përdorni WhatsApp? ' : 'Not on WhatsApp? '}
        <button type="button" onClick={open} className="link font-semibold">
          {sq ? 'Plotësoni formularin' : 'Fill in the form'}
        </button>
      </p>
    </div>
  );
}

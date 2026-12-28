'use client';

import { useId, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Button, Input, Textarea, Select } from '@/components/ui';
import { COMPANY } from '@/lib/constants';
import { getWhatsAppLink } from '@/lib/utils';
import { trackFormSuccess } from '@/lib/tracking';
import { submitToFormspree } from '@/lib/formspree';
import PhoneLink from '@/components/PhoneLink';
import RecaptchaCheckbox from './RecaptchaCheckbox';


type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY = { name: '', phone: '', service: '', message: '', company: '' };

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const tNav = useTranslations('nav.servicesItems');
  const locale = useLocale();
  const isSq = locale === 'sq';
  const uid = useId(); // the form renders more than once per page (hero + popup)

  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [captcha, setCaptcha] = useState('');
  const [captchaRound, setCaptchaRound] = useState(0); // bumped to get a fresh checkbox
  const [captchaHint, setCaptchaHint] = useState(false); // submit was tapped before the checkbox
  // True while a request is on its way. A second submit in that time (a double click, Enter
  // pressed twice) is ignored, so one lead is sent and counted once.
  const inFlight = useRef(false);
  // The WhatsApp hand-off is counted once per form, however often the button is pressed.
  const handedOff = useRef(false);

  const serviceOptions = [
    { value: 'gypsum', label: tNav('gypsum') },
    { value: 'plastering', label: tNav('plastering') },
    { value: 'painting', label: tNav('painting') },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    // Empty required fields are caught by the browser before this runs.
    if (!captcha) {
      setCaptchaHint(true);
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    if (formData.company) {
      setStatus('success');
      return;
    }

    const serviceLabel = serviceOptions.find((s) => s.value === formData.service)?.label || formData.service;
    inFlight.current = true;
    setStatus('submitting');

    try {
      await submitToFormspree(
        {
        name: formData.name,
        phone: formData.phone,
        service: serviceLabel,
        message: formData.message,
        page: window.location.pathname,
        language: locale,
        _subject: `Kërkesë për ofertë: ${serviceLabel} - ${formData.name}`,
      },
        captcha
      );

      // Counted only once Formspree has confirmed the lead. This is the quote request form
      // ("Merr Ofertë Falas", subject "Kërkesë për ofertë") wherever it is shown, so it is an
      // estimate. Nothing the visitor typed goes with it.
      trackFormSuccess('estimate', 'form');
      setFormData(EMPTY);
      setCaptcha('');
      setStatus('success');
    } catch (error) {
      console.error('Form submission failed:', error);
      // The token is spent after one attempt, so a retry needs a new tick.
      setCaptcha('');
      setCaptchaRound((n) => n + 1);
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  // After a failed delivery the visitor can send the same request on WhatsApp instead. Opening
  // that chat hands this form off to WhatsApp, so it counts as a lead at that moment. Only the
  // fact is recorded, never what was typed.
  const handOffToWhatsApp = () => {
    if (handedOff.current) return;
    handedOff.current = true;
    trackFormSuccess('whatsapp', 'form');
  };

  const fallbackService = serviceOptions.find((s) => s.value === formData.service)?.label || '';
  const whatsappFallback = isSq
    ? `Përshëndetje! Quhem ${formData.name}. Numri im: ${formData.phone}. Jam i/e interesuar për ${fallbackService}.${formData.message ? ` ${formData.message}` : ''}`
    : `Hello! My name is ${formData.name}. My number: ${formData.phone}. I am interested in ${fallbackService}.${formData.message ? ` ${formData.message}` : ''}`;

  // The checkbox (and Google's script) only appears once the visitor starts filling the form.
  const started = Boolean(formData.name || formData.phone || formData.service || formData.message);

  if (status === 'success') {
    return (
      <div role="status" className="border-l-2 border-go bg-plaster-100 p-5">
        <p className="font-semibold text-ink-900">{t('successMessage')}</p>
        <button type="button" onClick={() => setStatus('idle')} className="link mt-3 text-sm font-semibold">
          {isSq ? 'Dërgo një kërkesë tjetër' : 'Send another request'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label={t('name')}
        id={`${uid}-name`}
        name="name"
        autoComplete="name"
        placeholder={t('namePlaceholder')}
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />

      <Input
        label={t('phone')}
        id={`${uid}-phone`}
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder={t('phonePlaceholder')}
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        required
      />

      <Select
        label={t('service')}
        id={`${uid}-service`}
        name="service"
        placeholder={t('selectService')}
        options={serviceOptions}
        value={formData.service}
        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
        required
      />

      <Textarea
        label={t('message')}
        id={`${uid}-message`}
        name="message"
        placeholder={t('messagePlaceholder')}
        rows={4}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />

      {/* Honeypot, hidden from people and assistive tech */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={formData.company}
        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
      />

      {started && (
        <RecaptchaCheckbox key={captchaRound} onChange={setCaptcha} onError={() => setStatus('error')} />
      )}
      {captchaHint && !captcha && (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {isSq ? 'Shënoni kutinë “Nuk jam robot” dhe dërgojeni sërish.' : 'Tick the “I’m not a robot” box, then send again.'}
        </p>
      )}

      {/* If delivery fails the lead is not lost: the same details go out by WhatsApp or a call. */}
      {status === 'error' && (
        <div role="alert" className="border-l-2 border-red-600 bg-plaster-100 p-4 text-sm">
          <p className="font-semibold text-ink-900">
            {isSq
              ? 'Kërkesa nuk u dërgua. Dërgojeni me një klikim në WhatsApp:'
              : 'Your request was not sent. Send it in one tap on WhatsApp:'}
          </p>
          <a
            href={getWhatsAppLink(COMPANY.phone, whatsappFallback)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handOffToWhatsApp}
            className="btn-ink mt-3 w-full"
          >
            {isSq ? 'Dërgo në WhatsApp' : 'Send via WhatsApp'}
          </a>
          <p className="mt-3 text-ink-600">
            {isSq ? 'Ose na telefononi: ' : 'Or call us: '}
            <PhoneLink location="form" className="font-semibold underline" />
          </p>
        </div>
      )}

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={status === 'submitting'}
        className="w-full !bg-go !text-white hover:!bg-go-dark"
      >
        {status === 'submitting' ? t('submitting') : isSq ? 'Dërgo Kërkesën' : 'Send Request'}
      </Button>
    </form>
  );
}

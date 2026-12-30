'use client';

import { useId, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Button, Input, Textarea, Select } from '@/components/ui';
import { trackFormSuccess } from '@/lib/tracking';
import { submitToFormspree } from '@/lib/formspree';
import PhoneLink from '@/components/PhoneLink';
import WhatsAppLink from '@/components/WhatsAppLink';
import RecaptchaCheckbox, { type RecaptchaHandle } from './RecaptchaCheckbox';

// `unticked`: the visitor sent the form without ticking the "not a robot" box.
type Status = 'idle' | 'unticked' | 'submitting' | 'success' | 'error';

const EMPTY = { name: '', phone: '', service: '', message: '', company: '' };

type Props = {
  // The form sits in a popup the visitor has just opened: the "not a robot" box is drawn at
  // once. On a page it is drawn when the visitor first touches the form.
  inPopup?: boolean;
};

export default function ContactForm({ inPopup = false }: Props) {
  const t = useTranslations('contact.form');
  const tNav = useTranslations('nav.servicesItems');
  const locale = useLocale();
  const isSq = locale === 'sq';
  const uid = useId(); // the form renders more than once per page (hero + popup)

  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  // The "not a robot" box, and Google's script with it, are loaded once this is true: when
  // the visitor first puts the pointer or the focus inside the form, never on page view.
  const [captchaActive, setCaptchaActive] = useState(inPopup);
  const captcha = useRef<RecaptchaHandle>(null);
  // True while a request is on its way. A second submit in that time (a double click, Enter
  // pressed twice) is ignored, so one lead is sent and counted once.
  const inFlight = useRef(false);
  const activateCaptcha = () => setCaptchaActive(true);

  const serviceOptions = [
    { value: 'gypsum', label: tNav('gypsum') },
    { value: 'plastering', label: tNav('plastering') },
    { value: 'painting', label: tNav('painting') },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    // Empty required fields are caught by the browser before this runs.
    // Formspree turns down a request that comes without the answer of the "not a robot"
    // check, so nothing is sent before there is one. No box to tick at all (Google's script
    // did not load) is an error: the visitor gets WhatsApp and the phone number instead.
    const answer = captcha.current?.answer() ?? null;
    if (!answer) {
      setCaptchaActive(true);
      setStatus(answer === null ? 'error' : 'unticked');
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
        answer
      );

      // Counted only once Formspree has confirmed the lead. This is the quote request form
      // ("Merr Ofertë Falas", subject "Kërkesë për ofertë") wherever it is shown, so it is an
      // estimate. Nothing the visitor typed goes with it.
      trackFormSuccess('estimate', 'form');
      setFormData(EMPTY);
      setStatus('success');
    } catch (error) {
      console.error('Form submission failed:', error);
      // Google accepts an answer once, so a second try needs a new tick.
      captcha.current?.reset();
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  // After a failed delivery the visitor can send the same request on WhatsApp instead. That
  // is a plain WhatsApp link (components/WhatsAppLink.tsx): the form reports nothing for it
  // and shows no "sent" message, because the site cannot know whether the chat was sent.
  const fallbackService = serviceOptions.find((s) => s.value === formData.service)?.label || '';
  const whatsappFallback = isSq
    ? `Përshëndetje! Quhem ${formData.name}. Numri im: ${formData.phone}. Jam i/e interesuar për ${fallbackService}.${formData.message ? ` ${formData.message}` : ''}`
    : `Hello! My name is ${formData.name}. My number: ${formData.phone}. I am interested in ${fallbackService}.${formData.message ? ` ${formData.message}` : ''}`;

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
    <form onSubmit={handleSubmit} onFocus={activateCaptcha} onPointerEnter={activateCaptcha} className="space-y-6">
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

      <RecaptchaCheckbox ref={captcha} active={captchaActive} />
      {status === 'unticked' && (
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
          <WhatsAppLink location="form" message={whatsappFallback} className="btn-ink mt-3 w-full">
            {isSq ? 'Dërgo në WhatsApp' : 'Send via WhatsApp'}
          </WhatsAppLink>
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

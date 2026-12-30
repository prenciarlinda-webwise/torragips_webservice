'use client';

import { useId, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Button, Input, Textarea, Select } from '@/components/ui';
import { trackFormSuccess } from '@/lib/tracking';
import { submitToFormspree } from '@/lib/formspree';
import RecaptchaCheckbox, { type RecaptchaHandle } from './RecaptchaCheckbox';

// `unticked`: the applicant sent the form without ticking the "not a robot" box.
type Status = 'idle' | 'unticked' | 'submitting' | 'success' | 'error';

const EMPTY = { name: '', phone: '', nationality: '', trade: '', message: '', company: '' };

const TEXT = {
  sq: {
    name: 'Emri dhe Mbiemri',
    namePlaceholder: 'Shkruani emrin tuaj',
    phone: 'Telefoni',
    nationality: 'Kombësia',
    selectNationality: 'Zgjidhni kombësinë',
    albanian: 'Shqiptare',
    other: 'Tjetër',
    trade: 'Zanati',
    selectTrade: 'Zgjidhni zanatin',
    trades: { gypsum: 'Mjeshtër gipsi', plastering: 'Mjeshtër patinimi', painting: 'Bojaxhi', helper: 'Ndihmës' },
    message: 'Eksperienca juaj',
    messagePlaceholder: 'Sa vite eksperiencë keni dhe ku keni punuar?',
    submit: 'Dërgo Aplikimin',
    submitting: 'Duke dërguar...',
    success: 'Aplikimi u dërgua. Do t’ju kontaktojmë nëse profili juaj përputhet me nevojat tona.',
    error: 'Ndodhi një gabim. Ju lutemi provoni përsëri.',
    unticked: 'Shënoni kutinë “Nuk jam robot” dhe dërgojeni sërish.',
    notHiringTitle: 'Nuk punësojmë shtetas të huaj',
    notHiring:
      'Punësojmë vetëm punëtorë shqiptarë që jetojnë në Shqipëri. Nuk ofrojmë sponsorizim vize, leje pune apo ftesa pune, ndaj nuk mund ta pranojmë aplikimin tuaj.',
  },
  en: {
    name: 'Full Name',
    namePlaceholder: 'Enter your name',
    phone: 'Phone',
    nationality: 'Nationality',
    selectNationality: 'Select your nationality',
    albanian: 'Albanian',
    other: 'Other',
    trade: 'Trade',
    selectTrade: 'Select your trade',
    trades: { gypsum: 'Gypsum installer', plastering: 'Plasterer', painting: 'Painter', helper: 'Helper' },
    message: 'Your experience',
    messagePlaceholder: 'How many years of experience do you have, and where have you worked?',
    submit: 'Send Application',
    submitting: 'Sending...',
    success: 'Application sent. We will contact you if your profile matches what we need.',
    error: 'An error occurred. Please try again.',
    unticked: 'Tick the “I’m not a robot” box, then send again.',
    notHiringTitle: 'We do not hire foreign nationals',
    notHiring:
      'We only hire Albanian workers who live in Albania. We do not offer visa sponsorship, work permits or job invitations, so we cannot accept your application.',
  },
};

export default function JobApplyForm() {
  const locale = useLocale();
  const t = locale === 'sq' ? TEXT.sq : TEXT.en;
  const uid = useId();

  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  // The "not a robot" box, and Google's script with it, are loaded once this is true: when
  // the applicant first puts the pointer or the focus inside the form, never on page view.
  const [captchaActive, setCaptchaActive] = useState(false);
  const captcha = useRef<RecaptchaHandle>(null);
  // True while a request is on its way. A second submit in that time (a double click, Enter
  // pressed twice) is ignored, so one application is sent and counted once.
  const inFlight = useRef(false);
  const activateCaptcha = () => setCaptchaActive(true);

  const isForeign = formData.nationality === 'other';
  const isValid =
    formData.name.trim().length >= 2 &&
    formData.phone.trim().length >= 6 &&
    formData.nationality === 'albanian' &&
    Boolean(formData.trade);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Applications from non-Albanian nationals are never sent.
    if (!isValid || inFlight.current) return;
    // Formspree turns down an application that comes without the answer of the "not a
    // robot" check, so nothing is sent before there is one. No box to tick at all (Google's
    // script did not load) is an error.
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

    const trade = t.trades[formData.trade as keyof typeof t.trades];
    inFlight.current = true;
    setStatus('submitting');

    try {
      await submitToFormspree(
        {
        type: 'Aplikim për punë',
        name: formData.name,
        phone: formData.phone,
        nationality: 'Shqiptare',
        trade,
        experience: formData.message,
        page: window.location.pathname,
        language: locale,
        _subject: `Aplikim për punë: ${trade} - ${formData.name}`,
      },
        answer
      );

      // Counted only once Formspree has confirmed the application, under the name the shared
      // contract has for job applications. Nothing the applicant typed goes with it.
      trackFormSuccess('careers', 'form');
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

  if (status === 'success') {
    return (
      <div role="status" className="mt-8 border-l-2 border-go bg-plaster-100 p-5">
        <p className="font-semibold text-ink-900">{t.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocus={activateCaptcha} onPointerEnter={activateCaptcha} className="mt-8 max-w-xl space-y-5">
      <Select
        id={`${uid}-nationality`}
        name="nationality"
        label={t.nationality}
        placeholder={t.selectNationality}
        options={[
          { value: 'albanian', label: t.albanian },
          { value: 'other', label: t.other },
        ]}
        value={formData.nationality}
        onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
        required
      />

      {isForeign ? (
        <div role="alert" className="border-l-4 border-red-600 bg-plaster-100 p-5">
          <p className="font-bold text-ink-900">{t.notHiringTitle}</p>
          <p className="copy mt-2">{t.notHiring}</p>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id={`${uid}-name`}
              name="name"
              autoComplete="name"
              label={t.name}
              placeholder={t.namePlaceholder}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              label={t.phone}
              placeholder="+355 6X XXX XXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <Select
            id={`${uid}-trade`}
            name="trade"
            label={t.trade}
            placeholder={t.selectTrade}
            options={Object.entries(t.trades).map(([value, label]) => ({ value, label }))}
            value={formData.trade}
            onChange={(e) => setFormData({ ...formData, trade: e.target.value })}
            required
          />

          <Textarea
            id={`${uid}-message`}
            name="message"
            label={t.message}
            placeholder={t.messagePlaceholder}
            rows={3}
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
            <p role="alert" className="text-sm font-medium text-red-600">
              {t.unticked}
            </p>
          )}
          {/* No phone number and no WhatsApp here: applications are taken through this form only. */}
          {status === 'error' && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {t.error}
            </p>
          )}

          <Button type="submit" variant="secondary" size="lg" disabled={!isValid || status === 'submitting'}>
            {status === 'submitting' ? t.submitting : t.submit}
          </Button>
        </>
      )}
    </form>
  );
}

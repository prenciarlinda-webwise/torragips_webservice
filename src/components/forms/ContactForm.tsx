'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Button, Input, Textarea, Select } from '@/components/ui';
import { COMPANY } from '@/lib/constants';
import { getWhatsAppLink } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const tNav = useTranslations('nav.servicesItems');
  const locale = useLocale();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });

  const serviceOptions = [
    { value: 'gypsum', label: tNav('gypsum') },
    { value: 'plastering', label: tNav('plastering') },
    { value: 'painting', label: tNav('painting') },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const serviceLabel = serviceOptions.find(s => s.value === formData.service)?.label || '';

    const message = locale === 'sq'
      ? `Përshëndetje! Quhem ${formData.name}.${formData.phone ? ` Numri im: ${formData.phone}.` : ''} Jam i/e interesuar për ${serviceLabel}.${formData.message ? ` ${formData.message}` : ''}`
      : `Hello! My name is ${formData.name}.${formData.phone ? ` My number: ${formData.phone}.` : ''} I am interested in ${serviceLabel}.${formData.message ? ` ${formData.message}` : ''}`;

    // The quote form hands off to WhatsApp, so this push is the only lead signal GA4 gets.
    // GTM listens for exactly this event name (Custom Event trigger: form_submit_success).
    trackEvent('form_submit_success', { service: formData.service, form_locale: locale });

    window.open(getWhatsAppLink(COMPANY.phone, message), '_blank');
  };

  const isValid = formData.name.length >= 2 && formData.service;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label={t('name')}
        placeholder={t('namePlaceholder')}
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />

      <Input
        label={t('phone')}
        type="tel"
        placeholder={t('phonePlaceholder')}
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />

      <Select
        label={t('service')}
        placeholder={t('selectService')}
        options={serviceOptions}
        value={formData.service}
        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
        required
      />

      <Textarea
        label={t('message')}
        placeholder={t('messagePlaceholder')}
        rows={4}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={!isValid}
        className="w-full !bg-go !text-white hover:!bg-go-dark"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        {locale === 'sq' ? 'Dërgo në WhatsApp' : 'Send via WhatsApp'}
      </Button>
    </form>
  );
}
import { useLocale } from 'next-intl';
import { COMPANY } from '@/lib/constants';
import type { PageCta } from '@/content/pages/types';
import PhoneLink from '@/components/PhoneLink';

export const whatsappHref = (message: string) =>
  `https://wa.me/${COMPANY.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;

// Generic call + WhatsApp pair for pages without their own page-specific CTA copy.
export const defaultCta = (locale: string): PageCta =>
  locale === 'sq'
    ? {
        call: `Telefono Tani ${COMPANY.phone}`,
        whatsapp: 'Kërko Preventiv në WhatsApp',
        whatsappMessage: 'Përshëndetje Torra Gips, dua të kërkoj një preventiv falas.',
      }
    : {
        call: `Call Now ${COMPANY.phone}`,
        whatsapp: 'Request a Quote on WhatsApp',
        whatsappMessage: 'Hello Torra Gips, I would like to request a free quote.',
      };

// Mobile-only bottom bar with the page's two primary lead actions. The labels are fixed and
// short so each fits one line; the page's own CTA only supplies the WhatsApp message.
export default function StickyMobileCTA({ cta }: { cta: PageCta }) {
  const locale = useLocale();
  return (
    <div
      id="sticky-mobile-cta"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line md:hidden"
    >
      <PhoneLink
        location="sticky"
        className="flex min-h-[3.5rem] items-center justify-center bg-cta px-3 py-2.5 text-center text-sm font-bold leading-tight text-cta-ink"
      >
        {locale === 'sq' ? 'Telefono Tani' : 'Call Now'}
      </PhoneLink>
      <a
        href={whatsappHref(cta.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[3.5rem] items-center justify-center bg-plaster-50 px-3 py-2.5 text-center text-sm font-bold leading-tight text-ink-900"
      >
        WhatsApp
      </a>
    </div>
  );
}

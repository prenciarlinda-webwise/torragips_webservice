import { pathPrefix } from '@/lib/i18n/paths';
import type { Metadata } from 'next';
import JobApply from '@/components/sections/JobApply';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/layout';
import { ContactForm } from '@/components/forms';
import { BreadcrumbSchema } from '@/components/seo';
import { COMPANY, MAP_EMBED_URL } from '@/lib/constants';
import StickyMobileCTA, { defaultCta } from '@/components/features/StickyMobileCTA';

type Props = {
  params: Promise<{ locale: string }>;
};

// Only generate this page for Albanian locale
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'sq' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: 'Kontakt - +355 68 858 0058 - Torra Gips',
    description: 'Kontaktoni Torra Gips në +355 68 858 0058 ose në WhatsApp. Vijmë në objektin tuaj për matje falas dhe dorëzojmë preventivin brenda 48 orësh.',
    alternates: {
      canonical: `${pathPrefix(locale)}/kontakt/`,
      languages: {
        sq: '/kontakt/',
        en: '/en/contact/',
        'x-default': '/kontakt/',
      },
    },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('contact');
  const tNav = await getTranslations('nav');

  const breadcrumbs = [{ label: tNav('contact') }];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: locale === 'sq' ? 'Kryefaqja' : 'Home', url: `${pathPrefix(locale)}/` },
          { name: t('title'), url: `${pathPrefix(locale)}/kontakt/` },
        ]}
      />

      <PageHeader title={t('title')} subtitle={t('subtitle')} breadcrumbs={breadcrumbs} />

      {/* Contact details */}
      <section className="pb-16 md:pb-24">
        <div className="container-custom">
          <div className="grid border-t border-ink-900 lg:grid-cols-3">
            <div className="border-b border-line py-7 lg:border-b-0 lg:pr-8">
              <h3 className="mb-2 text-sm font-medium text-ink-500">{t('info.phone')}</h3>
              <a href={`tel:${COMPANY.whatsapp}`} className="wide text-lg font-semibold tracking-tight text-ink-900 transition-colors hover:text-tint md:text-xl">
                {COMPANY.phone}
              </a>
            </div>
            <div className="border-b border-line py-7 lg:border-b-0 lg:border-l lg:px-8">
              <h3 className="mb-2 text-sm font-medium text-ink-500">{t('info.address')}</h3>
              <p className="wide text-lg font-semibold tracking-tight text-ink-900 md:text-xl">{`Selia ${COMPANY.address.street}, ${COMPANY.address.locality} ${COMPANY.address.postalCode}`}</p>
              <p className="mt-2 text-sm text-ink-500">Nuk kemi zyrë pritjeje. Vijmë ne në objektin tuaj për matje falas.</p>
            </div>
            <div className="py-7 lg:border-l lg:px-8 lg:pr-0">
              <h3 className="mb-2 text-sm font-medium text-ink-500">{t('info.hours')}</h3>
              <p className="wide text-lg font-semibold tracking-tight text-ink-900 md:text-xl">{t('info.hoursValue')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form - delivered by Formspree */}
      <section className="pb-16 md:pb-24 lg:pb-28">
        <div className="container-custom">
          <div className="section-head">
            <div className="lg:col-span-5">
              <h2 className="h2">
                Dërgoni një Mesazh
              </h2>
              <p className="lead mt-5 max-w-md">
                {"Plotësoni të dhënat dhe do t'ju kontaktojmë sa më shpejt."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Business Profile map */}
      <section className="pb-16 md:pb-24 lg:pb-28">
        <div className="container-custom">
          <h2 className="h2 mb-8">Torra Gips në Google Maps</h2>
          <div className="border border-line">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Torra Gips në Google Maps"
            />
          </div>
        </div>
      </section>

      <JobApply />
      <StickyMobileCTA cta={defaultCta(locale)} />
    </>
  );
}

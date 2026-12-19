import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { QuoteButton } from '@/components/modals';
import { ArrowIcon } from '@/components/ui/Icons';

export default function ServicesOverview() {
  const t = useTranslations();
  const locale = useLocale();

  const services = [
    {
      id: 'gypsum',
      // This grid only renders on the homepage, which IS the gypsum page: jump to its
      // works section instead of reloading the same URL.
      href: '#llojet-e-punimeve',
      image: '/images/gallery/tavan-gipsi-profil-led-dhome-2.jpeg',
      imageAlt: locale === 'sq' ? 'Tavan i varur me ndriçim LED nga Torra Gips' : 'Suspended gypsum ceiling with LED lighting by Torra Gips',
    },
    {
      id: 'plastering',
      href: locale === 'sq' ? '/patinim' : '/wall-plastering',
      image: '/images/services/gypsum/patinimi-i-mureve-1.webp',
      imageAlt: locale === 'sq' ? 'Patinim i mureve të brendshme nga Torra Gips' : 'Interior wall plastering by Torra Gips',
    },
    {
      id: 'painting',
      href: locale === 'sq' ? '/lyerje' : '/painting',
      image: '/images/services/painting/commercial-exterior-1.webp',
      imageAlt: locale === 'sq' ? 'Lyerje fasade të jashtme nga Torra Gips' : 'Exterior facade painting by Torra Gips',
    },
  ];

  return (
    <section className="section-padding bg-plaster-50">
      <div className="container-custom">
        <div className="sec-head">
          {/* Styled as a section title but not an H2, to keep the page's H2 outline on-keyword. */}
          <p className="h2">{t('services.title')}</p>
          <p className="lead">{t('services.subtitle')}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group relative block aspect-[4/3] overflow-hidden bg-sage-900 md:aspect-[4/5]"
            >
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900 via-sage-900/45 to-transparent" />
              {/* Corner wedge with the arrow */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-20 w-20 bg-cta transition-all duration-300 group-hover:h-24 group-hover:w-24"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />
              <ArrowIcon className="absolute bottom-3 right-3 h-4 w-4 text-cta-ink" />
              <div className="absolute inset-x-0 bottom-0 p-6 pr-20 md:p-7 md:pr-20">
                <h3 className="text-2xl font-extrabold text-white">{t(`services.${service.id}.title`)}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/85">
                  {t(`services.${service.id}.shortDescription`)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="lead mb-6">
            {locale === 'sq'
              ? 'Nuk jeni të sigurt cili shërbim ju nevojitet? Na kontaktoni për një konsultë falas.'
              : 'Not sure which service you need? Contact us for a free consultation.'}
          </p>
          <QuoteButton variant="primary" size="lg">
            {t('common.getQuote')}
          </QuoteButton>
        </div>
      </div>
    </section>
  );
}

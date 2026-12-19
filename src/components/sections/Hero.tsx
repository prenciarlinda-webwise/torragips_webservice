import Image from 'next/image';
import { useLocale } from 'next-intl';
import type { PageCta } from '@/content/pages/types';
import QuoteCard from '@/components/forms/QuoteCard';

type Props = {
  title: string;
  answer: string;
  cta: PageCta;
  // Up to three proof points shown as large figures under the intro.
  stats?: { value: string; label: string }[];
  // Full-width background photo of finished work.
  image?: string;
  imageAlt?: string;
};

const DEFAULT_IMAGE = '/images/gallery/projekt_komercial_torra_gips.webp';

export default function Hero({ title, answer, cta, stats = [], image = DEFAULT_IMAGE, imageAlt = '' }: Props) {
  const locale = useLocale();
  // Short titles are set very large; longer ones step down so they stay within three lines.
  const titleSize =
    title.length <= 16
      ? 'text-[clamp(2.5rem,5.4vw,4.75rem)]'
      : title.length <= 28
        ? 'text-[clamp(2.25rem,4.6vw,4rem)]'
        : 'text-[clamp(2.25rem,4.2vw,3.75rem)]';

  return (
    <section className="bg-plaster-50 pt-[7rem]">
      {/* Full-width photo with the headline on it; the quote bar is docked across its lower edge. */}
      <div className="relative isolate overflow-hidden">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-sage-900/75" />

        <div className="container-custom pb-24 pt-10 text-center md:pb-36 md:pt-12 lg:pb-40 lg:pt-14">
          <h1 className={`mx-auto max-w-4xl font-extrabold leading-[1] tracking-[-0.03em] !text-white ${titleSize}`}>{title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg font-medium leading-relaxed text-white md:text-xl lg:mt-6">{answer}</p>

          {stats.length > 0 && (
            <dl className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-6 lg:mt-9 lg:gap-x-16">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="text-sm text-white/75">{stat.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {/* Quote bar, docked across the lower edge of the hero */}
      <div className="container-custom relative z-10 -mt-16 pb-16 md:-mt-24 md:pb-24 lg:-mt-28">
        <div className="grid bg-plaster-50 shadow-strong lg:grid-cols-[17rem_1fr]">
          <div className="bg-sage-900 p-6 lg:p-8">
            {/* Not a heading: the page's H2s are reserved for the keyword sections. */}
            <p className="text-xl font-extrabold text-white md:text-2xl">
              {locale === 'sq' ? 'Merr Ofertë Falas' : 'Get Your Free Quote'}
            </p>
            <p className="mt-2 text-sm text-white/80">
              {locale === 'sq'
                ? 'Tre zgjedhje dhe kërkesa niset në WhatsApp.'
                : 'Three choices and your request goes out by WhatsApp.'}
            </p>
          </div>
          <div className="p-6 lg:p-8">
            <QuoteCard fallbackMessage={cta.whatsappMessage} />
          </div>
        </div>
      </div>
    </section>
  );
}

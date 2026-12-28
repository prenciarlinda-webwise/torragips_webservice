import { pathPrefix } from '@/lib/i18n/paths';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/layout';
import { BreadcrumbSchema } from '@/components/seo';
import { COMPANY } from '@/lib/constants';
import PhoneLink from '@/components/PhoneLink';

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
  const t = await getTranslations({ locale, namespace: 'legal.terms' });

  return {
    title: t('title'),
    description: 'Kushtet dhe termat për shërbimet e Torra Gips. Lexoni për kushtet e shërbimit, garancinë, çmimet dhe politikën e anulimit.',
    alternates: {
      canonical: `${pathPrefix(locale)}/kushtet-dhe-termat/`,
      languages: {
        sq: '/kushtet-dhe-termat/',
        en: '/en/terms-conditions/',
        'x-default': '/kushtet-dhe-termat/',
      },
    },
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('legal.terms');

  const breadcrumbs = [{ label: t('title') }];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Kryefaqja', url: `${pathPrefix(locale)}/` },
          { name: t('title'), url: `${pathPrefix(locale)}/kushtet-dhe-termat/` },
        ]}
      />

      <PageHeader title={t('title')} breadcrumbs={breadcrumbs}>
        <p className="mt-6 text-sm text-ink-500">
          {t('lastUpdated')}: janar 2024
        </p>
      </PageHeader>

      <section className="pb-16 md:pb-24 lg:pb-28">
        <div className="container-custom">
          <div className="border-t border-ink-900" />
          <div className="prose prose-lg max-w-3xl pt-10 md:pt-14 lg:ml-[33.333%]">
            <h2>1. Pranimi i Kushteve</h2>
            <p>
              Duke përdorur shërbimet e {COMPANY.name}, ju pranoni këto kushte dhe terma.
              Nëse nuk pajtoheni me ndonjë kusht, ju lutemi mos përdorni shërbimet tona.
            </p>

            <h2>2. Shërbimet</h2>
            <p>
              {COMPANY.name} ofron shërbime profesionale të punimeve të gipsit, patinimit dhe lyerjes.
              Të gjitha shërbimet ofrohen sipas standardeve profesionale dhe materialeve cilësore.
            </p>

            <h2>3. Çmimet dhe Pagesa</h2>
            <ul>
              <li>Çmimet mund të ndryshojnë sipas projektit dhe kushteve specifike</li>
              <li>Oferta përfundimtare jepet pas vlerësimit të vendit të punës</li>
              <li>Pagesa bëhet sipas marrëveshjes me klientin</li>
              <li>Për projekte të mëdha, mund të kërkohet paradhënie</li>
            </ul>

            <h2>4. Garancia</h2>
            <p>
              Ofrojmë garanci për cilësinë e punës sonë. Garancia mbulon defektet në
              material dhe punë për një periudhë të caktuar pas përfundimit të projektit.
            </p>

            <h2>5. Përgjegjësia</h2>
            <p>
              {COMPANY.name} nuk mban përgjegjësi për dëme që rezultojnë nga:
            </p>
            <ul>
              <li>Përdorimi i gabuar i shërbimeve</li>
              <li>Faktorë të jashtëm përtej kontrollit tonë</li>
              <li>Ndryshime të bëra nga klienti pas përfundimit të punës</li>
            </ul>

            <h2>6. Anulimi</h2>
            <p>
              Klienti ka të drejtë të anulojë porosinë duke njoftuar paraprakisht.
              Kushtet e anulimit diskutohen gjatë marrëveshjes fillestare.
            </p>

            <h2>7. Kontakti</h2>
            <p>
              Për pyetje në lidhje me kushtet dhe termat, na kontaktoni:
            </p>
            <ul>
              <li>Telefon: <PhoneLink location="body" className="not-prose" /></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

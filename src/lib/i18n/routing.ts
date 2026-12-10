import { defineRouting } from 'next-intl/routing';

export const locales = ['sq', 'en'] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: 'sq',
  // Albanian (default) lives at the plain root: /, /patinim/. English keeps /en/.
  localePrefix: 'as-needed',
  // Never route by Accept-Language or cookie: Googlebot crawls from the US and would be
  // handed /en/ for the root domain.
  localeDetection: false,
  // hreflang is declared per page in generateMetadata; the auto-generated Link header
  // would point at non-existent cross-locale slugs.
  alternateLinks: false,
});

export const pathnames = {
  '/': '/',
  '/punime-gipsi': {
    sq: '/punime-gipsi',
    en: '/gypsum-works',
  },
  '/patinim': {
    sq: '/patinim',
    en: '/wall-plastering',
  },
  '/lyerje': {
    sq: '/lyerje',
    en: '/painting',
  },
  '/galeri': {
    sq: '/galeri',
    en: '/gallery',
  },
  '/cmime': {
    sq: '/cmime',
    en: '/pricing',
  },
  '/rreth-nesh': {
    sq: '/rreth-nesh',
    en: '/about',
  },
  '/kontakt': {
    sq: '/kontakt',
    en: '/contact',
  },
  '/blog': '/blog',
  '/politika-privatesia': {
    sq: '/politika-privatesia',
    en: '/privacy-policy',
  },
  '/kushtet-dhe-termat': {
    sq: '/kushtet-dhe-termat',
    en: '/terms-conditions',
  },
} as const;

import type { PageType } from '@/lib/tracking';

// The one mapping from a page to its page_type. Each line is one page of the public site:
// its Albanian route and its English route as they are defined under src/app/[locale]/
// (the [locale] segment left out, dynamic segments in square brackets) and the type both
// languages share, so a page can never be one type in Albanian and another in English.
// A page with the same route in both languages lists it twice.
// A new page.tsx needs a line here: tests/page-type.test.ts fails until it has one.
export const PAGES = [
  { sq: '/', en: '/', type: 'home' },
  // The gypsum hub routes still exist in the app; the middleware 301s them to the homepages.
  { sq: '/punime-gipsi', en: '/gypsum-works', type: 'service' },
  { sq: '/patinim', en: '/wall-plastering', type: 'service' },
  { sq: '/lyerje', en: '/painting', type: 'service' },
  { sq: '/cmime', en: '/pricing', type: 'service' },
  { sq: '/punime-gipsi-tirane', en: '/gypsum-works-tirana', type: 'service_location' },
  { sq: '/punime-gipsi-durres', en: '/gypsum-works-durres', type: 'service_location' },
  { sq: '/blog', en: '/blog', type: 'blog' },
  { sq: '/blog/[slug]', en: '/blog/[slug]', type: 'blog' },
  { sq: '/kontakt', en: '/contact', type: 'contact' },
  { sq: '/rreth-nesh', en: '/about', type: 'about' },
  { sq: '/politika-privatesia', en: '/privacy-policy', type: 'legal' },
  { sq: '/kushtet-dhe-termat', en: '/terms-conditions', type: 'legal' },
  { sq: '/galeri', en: '/gallery', type: 'other' },
] as const satisfies readonly { sq: string; en: string; type: PageType }[];

type SiteLocale = 'sq' | 'en';

const segmentsOf = (path: string) => path.split('/').filter(Boolean);
const isDynamic = (segment: string) => segment.startsWith('[');

const ROUTES = PAGES.flatMap((page) =>
  (['sq', 'en'] as const).map((locale) => ({ locale, segments: segmentsOf(page[locale]), type: page.type as PageType }))
);

// Splits a URL path into its language and the route below it. Albanian is served without a
// prefix (/patinim/), English under /en/ (/en/wall-plastering/). /sq/... is how the same
// Albanian page is addressed inside the app after the middleware rewrite.
function localeOfPath(pathname: string): { locale: SiteLocale; segments: string[] } {
  const parts = segmentsOf(pathname.split(/[?#]/)[0]);
  if (parts[0] === 'en') return { locale: 'en', segments: parts.slice(1) };
  if (parts[0] === 'sq') return { locale: 'sq', segments: parts.slice(1) };
  return { locale: 'sq', segments: parts };
}

// Resolves a URL path the way the router does: the routes of that path's language only, the
// same number of segments, and a fixed segment wins over a dynamic one. A path no route
// matches (a 404, or the admin dashboard, which loads no tracking) is 'other'.
export function pageTypeForPath(pathname: string): PageType {
  const { locale, segments: parts } = localeOfPath(pathname);
  let best: { type: PageType; fixed: number } | null = null;
  for (const route of ROUTES) {
    if (route.locale !== locale || route.segments.length !== parts.length) continue;
    if (!route.segments.every((segment, i) => isDynamic(segment) || segment === parts[i])) continue;
    const fixed = route.segments.filter((segment) => !isDynamic(segment)).length;
    if (!best || fixed > best.fixed) best = { type: route.type, fixed };
  }
  return best ? best.type : 'other';
}

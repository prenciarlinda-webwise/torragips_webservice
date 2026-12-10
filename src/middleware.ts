import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './lib/i18n/routing';

// URL scheme: Albanian (primary) is unprefixed — /, /patinim/, /blog/… — and English lives
// under /en/. next-intl rewrites the unprefixed URLs to the internal /sq/… routes; /sq/… is
// never a public URL and 301s to its plain form below.
const intlMiddleware = createMiddleware(routing);

// First path segments that only exist on the EN site. An unprefixed URL starting with
// one of these goes to /en/…; every other unprefixed URL is an Albanian page.
const EN_ONLY_SLUGS = new Set([
  'about',
  'gallery',
  'gypsum-works-tirana',
  'gypsum-works-durres',
  'painting',
  'pricing',
  'privacy-policy',
  'terms-conditions',
  'wall-plastering',
]);

// Retired URLs (no trailing slash) → canonical target, always in one hop.
// Albanian keys are plain; the old /sq/… form of each is covered because the /sq prefix is
// stripped before the lookup. English keys also match without their /en prefix.
const RETIRED: Record<string, string> = Object.fromEntries(
  Object.entries({
    // Gypsum hubs: the homepages own "punime gipsi" / "gypsum works"
    '/punime-gipsi': '/',
    '/en/gypsum-works': '/en/',
    // Services hubs: doorway pages that competed with the homepages
    '/sherbime': '/',
    '/en/services': '/en/',
    // Plastering and painting city pages: consolidated into the service hubs
    '/patinim-tirane': '/patinim/',
    '/patinim-durres': '/patinim/',
    '/patinime-tirane': '/patinim/',
    '/patinime-durres': '/patinim/',
    '/en/wall-plastering-tirana': '/en/wall-plastering/',
    '/en/wall-plastering-durres': '/en/wall-plastering/',
    '/lyerje-tirane': '/lyerje/',
    '/lyerje-durres': '/lyerje/',
    '/en/painting-tirana': '/en/painting/',
    '/en/painting-durres': '/en/painting/',
    // Blog posts that duplicated a service page or a stronger post. Always retire the
    // sq/en twins together so hreflang never points at a redirect.
    '/blog/llojet-e-tavaneve-gipsi-modern': '/',
    '/en/blog/types-of-modern-gypsum-ceilings': '/en/',
    '/blog/punime-gipsi-komerciale-per-biznese': '/',
    '/en/blog/commercial-gypsum-works-for-businesses': '/en/',
    '/blog/pse-gipsi-material-kyc-ndertime-moderne': '/',
    '/en/blog/why-gypsum-key-material-modern-construction': '/en/',
    '/blog/lyerje-fasadash-udhezues': '/lyerje/',
    '/en/blog/facade-painting-guide': '/en/painting/',
    '/blog/lyerje-komerciale-cfare-duhet-te-dini': '/lyerje/',
    '/en/blog/commercial-painting-what-to-know': '/en/painting/',
    '/blog/si-te-pergatisni-muret-per-lyerje': '/lyerje/',
    '/en/blog/how-to-prepare-walls-for-painting': '/en/painting/',
    '/blog/zgjedhja-e-ngjyrave-per-shtepine': '/lyerje/',
    '/en/blog/choosing-paint-colors-for-your-home': '/en/painting/',
    '/blog/riparim-plasaritjesh-mure-tavane': '/patinim/',
    '/en/blog/wall-and-ceiling-crack-repair-guide': '/en/wall-plastering/',
    '/blog/udhezues-rinovimi-apartamenti': '/blog/rinovimi-apartamentit-cfare-duhet-te-dini/',
    '/en/blog/apartment-renovation-guide': '/en/blog/apartment-renovation-what-to-know/',
    // Misspelled / cross-locale URLs that still get impressions in Search Console
    '/lyerja': '/lyerje/',
    '/contact': '/kontakt/',
  }).flatMap(([from, to]) => (from.startsWith('/en/') ? [[from, to], [from.slice(3), to]] : [[from, to]]))
);

// Legacy URLs from the previous site. Matched case-insensitively.
// /Kryefaqja/Blog ranked for "tavan gipsi", so it points at the ceiling guide, not the blog index.
const LEGACY: Record<string, string> = {
  '/kryefaqja/blog': '/blog/si-te-zgjidhni-tavane-gipsi/',
  '/kryefaqja': '/',
};

// Permanent redirect to an exact path. Built from a plain URL on purpose: a cloned
// `request.nextUrl` re-applies the incoming request's trailing-slash form, which drops
// the slash from the target and costs a second hop.
function permanent(request: NextRequest, path: string) {
  const url = new URL(path, request.url);
  url.search = request.nextUrl.search;
  return NextResponse.redirect(url, 301);
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Dashboard: server-side auth gate ──
  // The real data lock is the API's token check; this stops the admin UI from
  // rendering to anyone without a session and keeps the pages out of search.
  // `tg_auth` is a non-secret presence marker set on login (see lib/api.ts).
  if (pathname.startsWith('/dashboard')) {
    const isLogin = pathname.startsWith('/dashboard/login');
    const isAuthed = Boolean(request.cookies.get('tg_auth')?.value);

    if (!isLogin && !isAuthed) {
      const url = request.nextUrl.clone();
      url.pathname = '/dashboard/login/';
      return NextResponse.redirect(url);
    }
    if (isLogin && isAuthed) {
      const url = request.nextUrl.clone();
      url.pathname = '/dashboard/';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  const isPage =
    !pathname.includes('.') &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/_vercel');
  if (!isPage) return intlMiddleware(request);

  // ── Root: the bare domain IS the Albanian homepage. No redirect, no geo or cookie
  // routing (localeDetection is off); visitors switch language from the header. ──
  if (pathname === '/') return intlMiddleware(request);

  // Every redirect below resolves straight to the final URL (one hop).
  const bare = pathname.replace(/\/$/, '');

  // ── Legacy URLs from the old site ──
  const legacy = LEGACY[bare.toLowerCase()];
  if (legacy) return permanent(request, legacy);

  // ── /sq/… is retired as a public prefix: work on the plain path from here on ──
  const plain = bare.replace(/^\/sq(?=\/|$)/, '');
  const hadSqPrefix = plain !== bare;

  // ── Retired pages → their owning page (single 301, mirrored in both locales) ──
  // Runs before the prefix and trailing-slash rules. Keep sq/en pairs together for 1:1 hreflang.
  const target = RETIRED[plain];
  if (target) return permanent(request, target);

  // ── Unprefixed EN-only slugs (/pricing, /sq/pricing) → /en/…, by slug, never by browser language ──
  if (EN_ONLY_SLUGS.has(plain.split('/')[1])) return permanent(request, `/en${plain}/`);

  // ── /sq, /sq/patinim, /sq/blog/x/ → /, /patinim/, /blog/x/ ──
  if (hadSqPrefix) return permanent(request, `${plain}/`);

  // ── Enforce the trailing slash ──
  if (!pathname.endsWith('/')) return permanent(request, `${pathname}/`);

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/', '/(sq|en)/:path*', '/dashboard/:path*', '/((?!api|_next|_vercel|dashboard|.*\\..*).*)'],
};

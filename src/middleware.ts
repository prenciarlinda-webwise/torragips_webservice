import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './lib/i18n/routing';

const intlMiddleware = createMiddleware(routing);

// First path segments that only exist on the EN site. An unprefixed URL starting with
// one of these goes to /en/…; every other unprefixed URL goes to the primary (sq) site.
const EN_ONLY_SLUGS = new Set([
  'about',
  'contact',
  'gallery',
  'gypsum-works-tirana',
  'gypsum-works-durres',
  'painting',
  'pricing',
  'privacy-policy',
  'services',
  'terms-conditions',
  'wall-plastering',
]);

// Retired URLs (no trailing slash) → canonical target. Unprefixed forms are covered too.
const RETIRED: Record<string, string> = Object.fromEntries(
  Object.entries({
    // Gypsum hubs: the homepages own "punime gipsi" / "gypsum works"
    '/sq/punime-gipsi': '/sq/',
    '/en/gypsum-works': '/en/',
    // Plastering and painting city pages: consolidated into the service hubs
    '/sq/patinim-tirane': '/sq/patinim/',
    '/sq/patinim-durres': '/sq/patinim/',
    '/en/wall-plastering-tirana': '/en/wall-plastering/',
    '/en/wall-plastering-durres': '/en/wall-plastering/',
    '/sq/lyerje-tirane': '/sq/lyerje/',
    '/sq/lyerje-durres': '/sq/lyerje/',
    '/en/painting-tirana': '/en/painting/',
    '/en/painting-durres': '/en/painting/',
    // Misspelled / cross-locale URLs that still get impressions in Search Console
    '/sq/lyerja': '/sq/lyerje/',
    '/sq/contact': '/sq/kontakt/',
  }).flatMap(([from, to]) => [
    [from, to],
    [from.replace(/^\/(sq|en)/, ''), to],
  ])
);

// Legacy URLs from the previous site. Matched case-insensitively.
// /Kryefaqja/Blog ranked for "tavan gipsi", so it points at the ceiling guide, not the blog index.
const LEGACY: Record<string, string> = {
  '/kryefaqja/blog': '/sq/blog/si-te-zgjidhni-tavane-gipsi/',
  '/kryefaqja': '/sq/',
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

  // ── Root: the bare domain permanently belongs to the primary (sq) homepage ──
  // No geo or cookie routing: Googlebot crawls from US IPs, so a geo redirect handed the
  // root domain's authority to /en/. Visitors switch language from the header.
  if (pathname === '/') return permanent(request, '/sq/');

  // Every redirect below resolves straight to the final URL (one hop).
  const bare = pathname.replace(/\/$/, '');

  // ── Legacy URLs from the old site ──
  const legacy = LEGACY[bare.toLowerCase()];
  if (legacy) return permanent(request, legacy);

  // ── Retired pages → their owning page (single 301, mirrored in both locales) ──
  // Runs before the trailing-slash rule. Keep sq/en pairs together for 1:1 hreflang.
  const target = RETIRED[bare];
  if (target) return permanent(request, target);

  const isPage =
    !pathname.includes('.') &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/_vercel');

  // ── Unprefixed URLs (/cmime, /pricing/) → their locale, with the trailing slash, in one 301 ──
  // Deterministic by slug, never by browser language: /cmime used to bounce English
  // browsers to /en/cmime/, which does not exist.
  if (isPage && !/^\/(sq|en)(\/|$)/.test(pathname)) {
    const first = bare.split('/')[1];
    return permanent(request, `/${EN_ONLY_SLUGS.has(first) ? 'en' : 'sq'}${bare}/`);
  }

  // ── Public site: enforce trailing slash with 301 (skip files and API routes) ──
  if (isPage && !pathname.endsWith('/')) return permanent(request, `${pathname}/`);

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/', '/(sq|en)/:path*', '/dashboard/:path*', '/((?!api|_next|_vercel|dashboard|.*\\..*).*)'],
};

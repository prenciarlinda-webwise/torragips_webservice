import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { PAGES, pageTypeForPath } from '@/lib/pageType';
import { PAGE_TYPES } from '@/lib/tracking';

const APP_DIR = path.resolve(import.meta.dirname, '../src/app');

// Every page.tsx under src/app/, as the route it serves (route groups such as (site) dropped),
// with the file itself so its own locale setting can be read.
function appRoutes(dir = APP_DIR, segments: string[] = []): { route: string; file: string }[] {
  const routes: { route: string; file: string }[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const isGroup = entry.name.startsWith('(');
      routes.push(...appRoutes(full, isGroup ? segments : [...segments, entry.name]));
    } else if (/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      routes.push({ route: '/' + segments.join('/'), file: full });
    }
  }
  return routes;
}

const all = appRoutes();
// The public site is everything under [locale]; the route is what follows that segment.
const site = all
  .filter(({ route }) => route === '/[locale]' || route.startsWith('/[locale]/'))
  .map(({ route, file }) => ({ route: route.slice('/[locale]'.length) || '/', file }));

// A page that exists in one language only says so itself: generateStaticParams returns that
// one locale. Pages without it (home, blog) serve both.
function localesOf(file: string): ('sq' | 'en')[] {
  const source = fs.readFileSync(file, 'utf8');
  const pinned = /generateStaticParams\(\)\s*\{\s*return \[\{ locale: '(sq|en)' \}\];/.exec(source);
  return pinned ? [pinned[1] as 'sq' | 'en'] : ['sq', 'en'];
}

describe('page to page_type mapping', () => {
  it('finds the pages', () => {
    expect(site.length).toBeGreaterThan(20);
    expect(site.map((page) => page.route)).toContain('/');
    expect(site.map((page) => page.route)).toContain('/blog/[slug]');
  });

  it('has an entry, under the right language, for every page of the public site', () => {
    const missing: string[] = [];
    for (const { route, file } of site) {
      for (const locale of localesOf(file)) {
        if (!PAGES.some((page) => page[locale] === route)) missing.push(`${locale} ${route}`);
      }
    }
    expect(missing, 'add these routes to PAGES in src/lib/pageType.ts').toEqual([]);
  });

  it('has no entry for a page that no longer exists', () => {
    const stale: string[] = [];
    for (const page of PAGES) {
      for (const locale of ['sq', 'en'] as const) {
        const found = site.find(({ route }) => route === page[locale]);
        if (!found || !localesOf(found.file).includes(locale)) stale.push(`${locale} ${page[locale]}`);
      }
    }
    expect(stale, 'remove these routes from PAGES in src/lib/pageType.ts').toEqual([]);
  });

  it('lists every route once per language', () => {
    for (const locale of ['sq', 'en'] as const) {
      const routes = PAGES.map((page) => page[locale]);
      expect(new Set(routes).size, locale).toBe(routes.length);
    }
  });

  it('maps every page to a value of the page_type enum', () => {
    for (const page of PAGES) expect(PAGE_TYPES, page.sq).toContain(page.type);
  });

  it('leaves only the admin dashboard outside the public site', () => {
    const outside = all.map(({ route }) => route).filter((route) => !route.startsWith('/[locale]'));
    expect(outside.length).toBeGreaterThan(0);
    for (const route of outside) expect(route).toMatch(/^\/dashboard(\/|$)/);
  });
});

describe('pageTypeForPath', () => {
  it.each([
    ['/', 'home'],
    ['/en/', 'home'],
    ['/en', 'home'],
    ['/patinim/', 'service'],
    ['/en/wall-plastering/', 'service'],
    ['/lyerje/', 'service'],
    ['/en/painting/', 'service'],
    ['/cmime/', 'service'],
    ['/en/pricing/', 'service'],
    ['/punime-gipsi-tirane/', 'service_location'],
    ['/en/gypsum-works-tirana/', 'service_location'],
    ['/punime-gipsi-durres/', 'service_location'],
    ['/en/gypsum-works-durres/', 'service_location'],
    ['/blog/', 'blog'],
    ['/en/blog/', 'blog'],
    ['/blog/si-te-zgjidhni-tavane-gipsi/', 'blog'],
    ['/en/blog/how-to-choose-gypsum-ceiling/', 'blog'],
    ['/kontakt/', 'contact'],
    ['/en/contact/', 'contact'],
    ['/rreth-nesh/', 'about'],
    ['/en/about/', 'about'],
    ['/politika-privatesia/', 'legal'],
    ['/en/privacy-policy/', 'legal'],
    ['/kushtet-dhe-termat/', 'legal'],
    ['/en/terms-conditions/', 'legal'],
    ['/galeri/', 'other'],
    ['/en/gallery/', 'other'],
    // The Albanian page as the app addresses it internally, after the middleware rewrite.
    ['/sq/patinim/', 'service'],
    ['/sq/', 'home'],
    ['/patinim', 'service'],
    ['/patinim/?utm_source=google', 'service'],
    ['/en/wall-plastering/#faq', 'service'],
    // A page asked for in the language it does not exist in is a 404.
    ['/en/patinim/', 'other'],
    ['/wall-plastering/', 'other'],
    ['/nuk-ekziston/', 'other'],
    ['/a/b/c/', 'other'],
    ['/dashboard/', 'other'],
    ['/dashboard/clients/12/', 'other'],
  ])('%s is %s', (pathname, expected) => {
    expect(pageTypeForPath(pathname)).toBe(expected);
  });

  it('prefers a fixed route over a dynamic one with the same shape', () => {
    expect(pageTypeForPath('/blog/')).toBe('blog');
    expect(pageTypeForPath('/kontakt/')).toBe('contact');
  });

  it('gives every page the same type in Albanian and in English', () => {
    const fill = (route: string) => route.replace(/\[[^\]]+\]/g, 'x');
    for (const page of PAGES) {
      const sq = pageTypeForPath(`${fill(page.sq)}/`);
      const en = pageTypeForPath(`/en${fill(page.en)}/`);
      expect(sq, page.sq).toBe(page.type);
      expect(en, page.en).toBe(page.type);
    }
  });

  it('resolves every URL in the sitemap, and both languages of a page to the same type', () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(40);
    for (const entry of entries) {
      const pathname = new URL(entry.url).pathname;
      const type = pageTypeForPath(pathname);
      expect(PAGE_TYPES, pathname).toContain(type);
      // Nothing in the sitemap is a 404: only the gallery is 'other'.
      if (type === 'other') expect(pathname).toMatch(/^\/(galeri|en\/gallery)\/$/);
      const languages = entry.alternates?.languages as Record<string, string> | undefined;
      if (!languages) continue;
      const sq = pageTypeForPath(new URL(languages.sq).pathname);
      const en = pageTypeForPath(new URL(languages.en).pathname);
      expect(en, `${languages.sq} and ${languages.en}`).toBe(sq);
    }
    // The town pages are the pages that earn leads: none may fall through to another type.
    const towns = entries.map((entry) => new URL(entry.url).pathname).filter((p) => /-(tirane|tirana|durres)\/$/.test(p) && !p.includes('/blog/'));
    expect(towns.length).toBe(4);
    for (const pathname of towns) expect(pageTypeForPath(pathname), pathname).toBe('service_location');
  });
});

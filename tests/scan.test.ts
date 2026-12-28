import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPANY } from '@/lib/constants';

// Reads the site's own source and fails when tracking code or contact details turn up
// outside the few files that are allowed to hold them.

const ROOT = path.resolve(import.meta.dirname, '..');
const SCAN_DIRS = ['src'];
const SCAN_FILES = ['next.config.mjs', 'tailwind.config.ts', 'postcss.config.js'];
const SOURCE = /\.(ts|tsx|js|jsx|mjs|cjs|css|json|md|mdx)$/;

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return SOURCE.test(entry.name) ? [full] : [];
  });
}

const files = [
  ...SCAN_DIRS.flatMap((dir) => walk(path.join(ROOT, dir))),
  ...SCAN_FILES.map((file) => path.join(ROOT, file)).filter((file) => fs.existsSync(file)),
].map((file) => ({ file: path.relative(ROOT, file).split(path.sep).join('/'), text: fs.readFileSync(file, 'utf8') }));

// Blog posts are prose, not code. They may state the phone number, and the page links it
// when it renders them (linkPhonesInHtml). They have their own checks at the end of this file.
const isPost = (file: string) => file.startsWith('src/content/blog/');
const code = files.filter(({ file }) => !isPost(file));
const posts = files.filter(({ file }) => isPost(file));

// The admin dashboard is not part of the public site: it sits behind a login, has its own
// root layout and loads no Google Tag Manager, so nothing in it can be a tracked link. Its
// printed documents carry the company letterhead. It is still scanned for tracking code.
const isDashboard = (file: string) => file.startsWith('src/app/dashboard/') || file.startsWith('src/components/dashboard/');

const isComment = (line: string) => /^\s*(\/\/|\/\*|\*|\{\/\*)/.test(line);

// Every "file:line" of code (comment lines are skipped) where the pattern is found, leaving
// out the files allowed to contain it.
function hits(pattern: RegExp, allowed: (string | ((file: string) => boolean))[] = [], among = code): string[] {
  const found: string[] = [];
  for (const { file, text } of among) {
    if (allowed.some((rule) => (typeof rule === 'string' ? rule === file : rule(file)))) continue;
    text.split('\n').forEach((line, i) => {
      if (!isComment(line) && pattern.test(line)) found.push(`${file}:${i + 1}: ${line.trim().slice(0, 100)}`);
    });
  }
  return found;
}

const PHONE_LINK = 'src/components/PhoneLink.tsx';
const TRACKING = 'src/lib/tracking.ts';
const GTM_LOADER = 'src/components/GoogleTagManager.tsx';
const CONFIG = 'src/lib/constants/index.ts';

// An Albanian number in any of the usual spellings: with the country code (+355, 00355,
// (+355), 355...) or in the national form of a mobile number (06x xxx xxxx).
const PHONE = /(?:\+|00)?\(?\+?355\)?[\s.-]?\d{2}[\s.-]?\d{3}[\s.-]?\d{4}|\b0?6[789][\s.-]?\d{3}[\s.-]?\d{4}\b/;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
// Example addresses used as the hint inside an email field. Not addresses of the business.
const PLACEHOLDER_EMAILS = ['email@example.com', 'email@shembull.com'];

describe('the scan itself', () => {
  it('reads the source tree', () => {
    expect(code.length).toBeGreaterThan(120);
    expect(posts.length).toBeGreaterThan(30);
    for (const file of [PHONE_LINK, TRACKING, GTM_LOADER, CONFIG, 'src/app/[locale]/layout.tsx', 'src/messages/sq.json', 'next.config.mjs']) {
      expect(files.map((f) => f.file)).toContain(file);
    }
  });

  it('recognises the number in every spelling', () => {
    const digits = COMPANY.phoneE164.slice(1);
    const national = `0${digits.slice(3)}`;
    for (const spelling of [
      COMPANY.phone,
      COMPANY.phoneE164,
      digits,
      `00${digits}`,
      `(+355) ${COMPANY.phone.slice(5)}`,
      national,
      `${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`,
    ]) {
      expect(PHONE.test(spelling), spelling).toBe(true);
    }
  });
});

describe('GTM is the only tag loader', () => {
  it('has no gtag call, no gtag.js script and no other pixel', () => {
    expect(
      hits(/\bgtag\s*\(|gtag\/js|google-analytics\.com|googleadservices\.com|\bfbq\s*\(|connect\.facebook\.net|clarity\.ms|hotjar\.com|analytics\.tiktok\.com/, [], files)
    ).toEqual([]);
  });

  it('has no hardcoded GA4, Ads or GTM ID', () => {
    expect(hits(/\b(G|AW|GTM)-[A-Z0-9]{6,}\b/, [], files)).toEqual([]);
  });

  it('loads the container in one place only', () => {
    expect(hits(/googletagmanager\.com/, [GTM_LOADER], files)).toEqual([]);
  });

  it('mounts the loader in the public layout only, with the noscript frame first in <body>', () => {
    const layout = code.find(({ file }) => file === 'src/app/[locale]/layout.tsx')!.text;
    expect(layout).toMatch(/<body>\s*(\{\/\*[\s\S]*?\*\/\}\s*)?<GoogleTagManagerNoScript \/>\s*<PageContext \/>\s*<GoogleTagManager \/>/);
    const users = code.filter(({ text }) => /from '@\/components\/(GoogleTagManager|PageContext)'/.test(text)).map(({ file }) => file);
    expect(users).toEqual(['src/app/[locale]/layout.tsx']);
  });
});

describe('the dataLayer contract', () => {
  it('touches the dataLayer only in the tracking module and the GTM loader', () => {
    expect(hits(/dataLayer/, [TRACKING, GTM_LOADER], files)).toEqual([]);
  });

  it('pushes no event other than page_context and form_success', () => {
    const events = files.flatMap(({ file, text }) =>
      [...text.matchAll(/\bevent\s*:\s*['"`]([^'"`]+)['"`]/g)].map((m) => `${file}: ${m[1]}`)
    );
    expect([...new Set(events)].sort()).toEqual([
      `${GTM_LOADER}: gtm.js`,
      `${TRACKING}: form_success`,
      `${TRACKING}: page_context`,
    ]);
  });

  it('contains none of the retired event names and no generic event helper', () => {
    const retired = [
      'cta_click', 'form_lead', 'form_start', 'form_submit', 'estimate_request', 'whatsapp_form_submit',
      'high_intent_page', 'generate_lead', 'phone_click', 'email_click', 'whatsapp_click', 'click_to_call',
      // This site's own former events.
      'form_submit_success', 'job_application_submit', 'agency_credit_click', 'quote_card_whatsapp',
    ];
    expect(hits(new RegExp(`['"\`](${retired.join('|')})['"\`]`), [], files)).toEqual([]);
    expect(hits(/\btrackEvent\b|lib\/analytics/, [], files)).toEqual([]);
  });

  it('calls the tracking functions only from the forms and the page-context component', () => {
    const callers = code.filter(({ file, text }) => file !== TRACKING && /\btrack(FormSuccess|PageContext)\s*\(/.test(text)).map(({ file }) => file);
    expect(callers.sort()).toEqual(['src/components/PageContext.tsx', 'src/components/forms/ContactForm.tsx']);
  });

  it('has no inline onclick attribute', () => {
    expect(hits(/\bonclick\s*=/, [], files)).toEqual([]);
  });
});

describe('phone numbers and email addresses', () => {
  it('builds tel: links only in PhoneLink', () => {
    expect(hits(/\btel:/, [PHONE_LINK])).toEqual([]);
  });

  it('sets data-track-location only in PhoneLink', () => {
    expect(hits(/data-track-location/, [PHONE_LINK])).toEqual([]);
  });

  it('has no mailto: link, because the business publishes no email address', () => {
    expect(hits(/mailto:/, [], files)).toEqual([]);
  });

  it('keeps the phone number in the config and nowhere else', () => {
    expect(hits(PHONE, [CONFIG, isDashboard])).toEqual([]);
  });

  it('shows no email address', () => {
    const found: string[] = [];
    for (const { file, text } of code) {
      // The config holds the address for internal use; nothing on the public site reads it.
      if (file === CONFIG || isDashboard(file)) continue;
      for (const match of text.matchAll(EMAIL)) {
        if (!PLACEHOLDER_EMAILS.includes(match[0])) found.push(`${file}: ${match[0]}`);
      }
    }
    expect(found).toEqual([]);
    const readers = code.filter(({ file, text }) => file !== CONFIG && /COMPANY\.email\b/.test(text)).map(({ file }) => file);
    expect(readers, 'COMPANY.email must not be rendered on the public site').toEqual([]);
  });
});

describe('blog posts', () => {
  const markdownLink = `[${COMPANY.phone}](tel:${COMPANY.phoneE164})`;

  it('state the number often enough for this check to mean something', () => {
    expect(posts.filter(({ text }) => text.includes(COMPANY.phone)).length).toBeGreaterThan(30);
  });

  it('spell the number exactly as the config does, so the page can link it', () => {
    // Allowed: the number as displayed, on its own or as a Markdown link to the same number.
    // Anything else that looks like a phone number, or any other tel: address, would stay on
    // the page as plain text or as a dead link.
    const stripped = posts.map(({ file, text }) => ({ file, text: text.split(markdownLink).join('').split(COMPANY.phone).join('') }));
    expect(hits(PHONE, [], stripped)).toEqual([]);
    expect(hits(/\btel:/, [], stripped)).toEqual([]);
  });

  it('are passed through linkPhonesInHtml before they are put on the page', () => {
    // Posts reach the page as an HTML string, the one place where React components cannot
    // wrap the number. Every Markdown conversion has to go through the link transform.
    const conversions = code.flatMap(({ file, text }) =>
      [...text.matchAll(/^.*\bmarkdownToHtml\(.*$/gm)].map((m) => ({ file, line: m[0].trim() }))
    );
    const calls = conversions.filter(({ line }) => !line.startsWith('async function markdownToHtml('));
    expect(calls.map(({ file }) => file)).toEqual(['src/app/[locale]/blog/[slug]/page.tsx']);
    for (const { line } of calls) expect(line).toContain('linkPhonesInHtml(await markdownToHtml(');
    // Raw HTML is inserted only there and for JSON-LD.
    const rawHtml = code.filter(({ file, text }) => !isDashboard(file) && text.includes('dangerouslySetInnerHTML')).map(({ file }) => file);
    expect(rawHtml.sort()).toEqual(['src/app/[locale]/blog/[slug]/page.tsx', 'src/components/seo/JsonLd.tsx']);
  });

  it('contain no email address and no mailto: link', () => {
    const found = posts.flatMap(({ file, text }) => [...text.matchAll(EMAIL)].map((m) => `${file}: ${m[0]}`));
    expect(found).toEqual([]);
    expect(hits(/mailto:/, [], posts)).toEqual([]);
  });
});

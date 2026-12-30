// Reads the pages Next prerendered (run after `next build`) and fails when a phone number is
// shown as plain text, a tel: or WhatsApp link is not in the agreed form, an email address is
// shown, a page of the public site lacks the Google Tag Manager frame, or a page loads
// Google's reCAPTCHA script by itself (the forms load it when a visitor touches them). This is the check on what
// visitors actually get; tests/scan.test.ts is the check on the source.
//
//   npm run build && npm run test:rendered

import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '../.next/server/app');
const LOCATIONS = ['header', 'hero', 'body', 'sticky', 'footer', 'form'];
const TEL_LINK = /<a\b([^>]*)\bhref="tel:([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g;
const WHATSAPP_LINK = /<a\b[^>]*\bhref="[^"]*(?:wa\.me|whatsapp)[^"]*"[^>]*>/gi;
// An Albanian number in any of the usual spellings: with the country code (+355, 00355,
// (+355), 355...) or in the national form of a mobile number (06x xxx xxxx).
const PHONE_TEXT = /(?:\+|00)?\(?\+?355\)?[\s.-]?\d{2}[\s.-]?\d{3}[\s.-]?\d{4}|\b0?6[789][\s.-]?\d{3}[\s.-]?\d{4}\b/g;
const EMAIL_TEXT = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
// The frame must be the first thing the layout renders in <body>. Next itself puts an empty
// hidden <div> (a placeholder for streamed metadata) ahead of it; nothing else may be there.
const GTM_FRAME =
  /<body[^>]*>\s*(?:<div hidden="">(?:<!--[^>]*-->)*<\/div>\s*)?<noscript><iframe[^>]*\bsrc="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=(GTM-[A-Z0-9]+)"/;

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const rel = (file) => path.relative(OUT, file).split(path.sep).join('/');
// The admin dashboard sits behind a login and loads no tags: it is not part of this check.
const isDashboard = (page) => page === 'dashboard.html' || page.startsWith('dashboard/');
// The public site: the Albanian pages (sq) and the English ones (en).
const isSitePage = (page) => /^(sq|en)(\.html$|\/)/.test(page);

const files = htmlFiles(OUT).filter((file) => !isDashboard(rel(file)));
const sitePages = files.filter((file) => isSitePage(rel(file)));
if (sitePages.length === 0) {
  console.error(`No prerendered pages found in ${OUT}. Run "npm run build" first.`);
  process.exit(1);
}

const problems = [];
const containers = new Set();
const byLocation = {};
let links = 0;
let whatsappLinks = 0;

for (const file of files) {
  const page = rel(file);
  const raw = fs.readFileSync(file, 'utf8');

  if (isSitePage(page)) {
    const frame = GTM_FRAME.exec(raw);
    if (!frame) problems.push(`${page}: the Google Tag Manager noscript frame is not the first thing in <body>`);
    else containers.add(frame[1]);
  }

  if (/<(?:script|link)\b[^>]*(?:google\.com|gstatic\.com|recaptcha\.net)\/recaptcha/i.test(raw)) {
    problems.push(`${page}: loads the reCAPTCHA script on page view`);
  }

  // Only what a visitor sees: no <head>, scripts (JSON-LD is exempt), styles or templates.
  let html = raw
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, '');

  html = html.replace(TEL_LINK, (_all, before, number, after) => {
    links += 1;
    const attrs = `${before} ${after}`;
    const location = /\bdata-track-location="([^"]*)"/.exec(attrs)?.[1];
    if (!/^\+355\d{8,9}$/.test(number)) problems.push(`${page}: tel link "${number}" is not an Albanian number in E.164 format`);
    if (!location) problems.push(`${page}: tel link without data-track-location`);
    else if (!LOCATIONS.includes(location)) problems.push(`${page}: data-track-location="${location}" is not allowed`);
    else byLocation[location] = (byLocation[location] ?? 0) + 1;
    if (/\bonclick=/i.test(attrs)) problems.push(`${page}: tel link with an inline onclick`);
    return ' ';
  });

  for (const [tag] of html.matchAll(WHATSAPP_LINK)) {
    whatsappLinks += 1;
    const location = /\bdata-track-location="([^"]*)"/.exec(tag)?.[1];
    if (!/\bhref="https:\/\/wa\.me\/355\d{8,9}(?:\?text=[^"]*)?"/.test(tag)) problems.push(`${page}: WhatsApp link not in the form https://wa.me/<number>: ${tag.slice(0, 120)}`);
    if (!location || !LOCATIONS.includes(location)) problems.push(`${page}: WhatsApp link without a valid data-track-location`);
    if (/\bonclick=/i.test(tag)) problems.push(`${page}: WhatsApp link with an inline onclick`);
  }

  if (/href="tel:/i.test(html)) problems.push(`${page}: a tel link this check could not read`);
  if (/href="mailto:/i.test(html)) problems.push(`${page}: mailto link (the business publishes no email address)`);

  const text = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#x2B;|&#43;/gi, '+');
  for (const match of text.matchAll(PHONE_TEXT)) {
    const at = match.index ?? 0;
    const around = text.slice(Math.max(0, at - 50), at + match[0].length + 20).replace(/\s+/g, ' ').trim();
    problems.push(`${page}: phone number as plain text: "...${around}..."`);
  }
  for (const match of text.matchAll(EMAIL_TEXT)) {
    problems.push(`${page}: email address shown: "${match[0]}" (the business publishes none)`);
  }
}

if (containers.size > 1) problems.push(`more than one GTM container on the site: ${[...containers].join(', ')}`);
const expected = process.env.NEXT_PUBLIC_GTM_ID;
if (expected && containers.size === 1 && !containers.has(expected)) {
  problems.push(`the pages were built with ${[...containers][0]}, not with NEXT_PUBLIC_GTM_ID=${expected}`);
}
if (links === 0) problems.push('no phone link found on any page');
if (whatsappLinks === 0) problems.push('no WhatsApp link found on any page');

if (problems.length) {
  const unique = [...new Set(problems)];
  console.error(`${unique.length} problem(s) in ${files.length} prerendered pages:\n`);
  for (const problem of unique.slice(0, 200)) console.error(`  ${problem}`);
  if (unique.length > 200) console.error(`  ... and ${unique.length - 200} more`);
  process.exit(1);
}
const locations = LOCATIONS.filter((l) => byLocation[l]).map((l) => `${l} ${byLocation[l]}`).join(', ');
console.log(
  `OK: ${files.length} prerendered pages (${sitePages.length} of the public site, all with the GTM frame first in <body>), ` +
    `${links} phone links (${locations}), ${whatsappLinks} WhatsApp links, every one with a location, no email address, no reCAPTCHA script on page view.`
);

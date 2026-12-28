import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PhoneLink, { linkPhones, linkPhonesInHtml, PHONE_HREF, telHref } from '@/components/PhoneLink';
import RichText, { stripLinks } from '@/components/sections/RichText';
import { COMPANY } from '@/lib/constants';
import { TRACK_LOCATIONS } from '@/lib/tracking';

const E164_HREF = /^tel:\+[1-9]\d{6,14}$/;
const NUMBER = COMPANY.phone;
const link = (location: string, className?: string) =>
  `<a${className ? ` class="${className}"` : ''} href="${PHONE_HREF}" data-track-location="${location}">${NUMBER}</a>`;

describe('the number in the config', () => {
  it('is an Albanian number in E.164 format', () => {
    expect(COMPANY.phoneE164).toMatch(/^\+355\d{8,9}$/);
    expect(PHONE_HREF).toMatch(E164_HREF);
    expect(PHONE_HREF).toBe(`tel:${COMPANY.phoneE164}`);
  });

  it('is displayed as the same number it dials', () => {
    expect(NUMBER.replace(/\D/g, '')).toBe(COMPANY.phoneE164.replace(/\D/g, ''));
  });
});

describe('PhoneLink', () => {
  it.each([...TRACK_LOCATIONS])('renders the href and data-track-location="%s"', (location) => {
    expect(renderToStaticMarkup(<PhoneLink location={location} />)).toBe(link(location));
  });

  it('keeps its own href and location whatever else is passed in', () => {
    const sneaky = { href: 'tel:123', 'data-track-location': 'nowhere' } as Record<string, string>;
    const html = renderToStaticMarkup(
      <PhoneLink location="sticky" className="btn" {...sneaky}>
        Telefono Tani
      </PhoneLink>
    );
    expect(html).toBe(`<a class="btn" href="${PHONE_HREF}" data-track-location="sticky">Telefono Tani</a>`);
  });

  it('carries no click handler: GTM reads the link itself', () => {
    expect(renderToStaticMarkup(<PhoneLink location="footer" />)).not.toMatch(/onclick/i);
  });
});

describe('telHref', () => {
  it.each(['0688580058', '355688580058', '+355 68 858 0058', '(+355) 68 858 0058', '+0688580058', '', '+355-68-858-0058'])(
    'rejects %j',
    (bad) => {
      expect(() => telHref(bad)).toThrow(/E\.164/);
    }
  );
});

describe('linkPhones', () => {
  it('turns every number in a sentence into a PhoneLink', () => {
    const html = renderToStaticMarkup(<p>{linkPhones(`Telefononi ${NUMBER} tani, ose shkruani në ${NUMBER} më vonë.`)}</p>);
    expect(html).toBe(`<p>Telefononi ${link('body')} tani, ose shkruani në ${link('body')} më vonë.</p>`);
  });

  it('takes the location and a class for the links it creates', () => {
    const html = renderToStaticMarkup(<p>{linkPhones(`Call ${NUMBER}.`, 'form', 'underline')}</p>);
    expect(html).toBe(`<p>Call ${link('form', 'underline')}.</p>`);
  });

  it('returns text without a number unchanged', () => {
    expect(linkPhones('Pa numër këtu.')).toBe('Pa numër këtu.');
  });
});

describe('RichText', () => {
  it('links the number in page content and keeps the other inline links', () => {
    const text = `Call ${NUMBER} or see our [prices](/en/pricing/) page.`;
    const html = renderToStaticMarkup(
      <p>
        <RichText text={text} />
      </p>
    );
    expect(html).toBe(
      `<p>Call ${link('body', 'link font-medium')} or see our <a href="/en/pricing/" class="link font-medium">prices</a> page.</p>`
    );
  });

  it('leaves the number as plain text for JSON-LD', () => {
    expect(stripLinks(`Call ${NUMBER} or see our [prices](/en/pricing/) page.`)).toBe(`Call ${NUMBER} or see our prices page.`);
  });
});

describe('linkPhonesInHtml', () => {
  it('links a number in running text and keeps it looking like the text', () => {
    expect(linkPhonesInHtml(`<p>Na shkruani në WhatsApp në ${NUMBER} sot.</p>`)).toBe(
      `<p>Na shkruani në WhatsApp në ${link('body', 'not-prose')} sot.</p>`
    );
  });

  it('turns the anchor left by a Markdown tel: link into the tracked link', () => {
    // What remark-html produces for [number](tel:...): the sanitizer drops the href.
    expect(linkPhonesInHtml(`<p>Call <a>${NUMBER}</a>.</p>`)).toBe(`<p>Call ${link('body')}.</p>`);
    expect(linkPhonesInHtml(`<p>Call <a href="tel:0688580058">${NUMBER}</a>.</p>`)).toBe(`<p>Call ${link('body')}.</p>`);
  });

  it('links every occurrence', () => {
    const out = linkPhonesInHtml(`<p>${NUMBER}</p><ul><li>${NUMBER}</li><li><a>${NUMBER}</a></li></ul>`);
    expect(out.match(/data-track-location="body"/g)).toHaveLength(3);
    expect(out.replace(/<a [^>]*>[^<]*<\/a>/g, '')).not.toContain(NUMBER);
  });

  it('never touches a tag, an attribute value or another link', () => {
    const untouched = [
      `<img src="/a.webp" alt="Call ${NUMBER}">`,
      `<p><a href="/kontakt/">${NUMBER}</a></p>`,
      `<p><a href="/kontakt/">Na telefononi në ${NUMBER}</a></p>`,
    ];
    for (const html of untouched) expect(linkPhonesInHtml(html)).toBe(html);
  });

  it('returns HTML without a number unchanged', () => {
    const html = '<p>Pa numër. <a href="/kontakt/">Kontakt</a></p>';
    expect(linkPhonesInHtml(html)).toBe(html);
  });

  it('takes the location', () => {
    expect(linkPhonesInHtml(`<p>${NUMBER}</p>`, 'footer')).toBe(`<p>${link('footer', 'not-prose')}</p>`);
  });
});

import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import WhatsAppLink, { WHATSAPP_HREF, whatsappHref } from '@/components/WhatsAppLink';
import { COMPANY } from '@/lib/constants';
import { TRACK_LOCATIONS } from '@/lib/tracking';

const TAB = 'target="_blank" rel="noopener noreferrer"';

describe('WhatsAppLink', () => {
  it.each([...TRACK_LOCATIONS])('renders the wa.me address of the business and data-track-location="%s"', (location) => {
    expect(renderToStaticMarkup(<WhatsAppLink location={location}>WhatsApp</WhatsAppLink>)).toBe(
      `<a href="https://wa.me/${COMPANY.whatsapp.slice(1)}" ${TAB} data-track-location="${location}">WhatsApp</a>`
    );
  });

  it('opens the chat with the message it is given', () => {
    const message = 'Përshëndetje & faleminderit, 40 m²?';
    const html = renderToStaticMarkup(<WhatsAppLink location="body" message={message}>WhatsApp</WhatsAppLink>);
    expect(html).toContain(`href="${WHATSAPP_HREF}?text=${encodeURIComponent(message)}"`);
  });

  it('keeps its own href and location whatever else is passed in', () => {
    const sneaky = { href: 'https://example.org', 'data-track-location': 'nowhere' } as Record<string, string>;
    const html = renderToStaticMarkup(
      <WhatsAppLink location="sticky" className="btn" {...sneaky}>
        WhatsApp
      </WhatsAppLink>
    );
    expect(html).toContain(`href="${WHATSAPP_HREF}"`);
    expect(html).toContain('data-track-location="sticky"');
    expect(html).not.toMatch(/example\.org|nowhere/);
  });
});

describe('whatsappHref', () => {
  it.each(['0688580058', '355688580058', '+355 68 858 0058', '+0688580058', ''])('rejects %j', (bad) => {
    expect(() => whatsappHref(bad)).toThrow(/E\.164/);
  });
});

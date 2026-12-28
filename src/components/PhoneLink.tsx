import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { COMPANY } from '@/lib/constants';
import type { TrackLocation } from '@/lib/tracking';

// Every phone number on the site is rendered through this file, so every one of them is a
// tel: link in E.164 format with a data-track-location attribute. GTM counts calls from those
// two things alone: there is no click handler and no dataLayer push for a phone link.

const E164 = /^\+[1-9]\d{6,14}$/;

export function telHref(e164: string): string {
  if (!E164.test(e164)) {
    throw new Error(`Phone number "${e164}" is not in E.164 format: a plus sign, the country code, then digits only.`);
  }
  return `tel:${e164}`;
}

// Checked once, when the module loads: a bad number in lib/constants fails the build.
export const PHONE_HREF = telHref(COMPANY.phoneE164);

type PhoneLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  // Where on the page the link sits. Required, and only the six shared values are accepted.
  location: TrackLocation;
  // Defaults to the number as it is displayed (COMPANY.phone).
  children?: ReactNode;
};

export default function PhoneLink({ location, children, ...rest }: PhoneLinkProps) {
  return (
    <a {...rest} href={PHONE_HREF} data-track-location={location}>
      {children ?? COMPANY.phone}
    </a>
  );
}

// For copy that reaches a component as a plain string (page content, FAQ answers): returns
// the same text with every occurrence of the business number turned into a PhoneLink, so no
// number is left on a page as plain text. `className` styles the links it creates.
export function linkPhones(text: string, location: TrackLocation = 'body', className?: string): ReactNode {
  if (!text.includes(COMPANY.phone)) return text;
  const parts = text.split(COMPANY.phone);
  return parts.flatMap((part, i) =>
    i === 0 ? [part] : [<PhoneLink key={i} location={location} className={className} />, part]
  );
}

// Tailwind Typography leaves an element with this class alone, so a number that was plain
// text inside a "prose" block still looks like the text around it once it is a link.
const PLAIN_IN_PROSE = 'not-prose';

function anchorHtml(location: TrackLocation, className?: string): string {
  const cls = className ? ` class="${className}"` : '';
  return `<a${cls} href="${PHONE_HREF}" data-track-location="${location}">${COMPANY.phone}</a>`;
}

// The same for copy that is already HTML (blog posts, rendered from Markdown and inserted as
// a string). A number written as a Markdown link, [number](tel:...), reaches this function as
// an <a> around the number, with or without the href (the Markdown sanitizer drops tel:
// addresses): it becomes the tracked link and keeps the look of a link. A number in running
// text becomes a tracked link that looks like the text around it. Tags and attribute values
// are never touched, and a number inside another link is left alone (links cannot nest).
export function linkPhonesInHtml(html: string, location: TrackLocation = 'body'): string {
  if (!html.includes(COMPANY.phone)) return html;
  const tokens = html.split(/(<[^>]*>)/);
  const out: string[] = [];
  let insideAnchor = false;
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (/^<a[\s>]/i.test(token)) {
      const wrapsNumber = (tokens[i + 1] ?? '').trim() === COMPANY.phone && /^<\/a>$/i.test(tokens[i + 2] ?? '');
      const href = /\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(token);
      const target = href ? (href[1] ?? href[2] ?? href[3]) : null;
      const pointsElsewhere = target !== null && !/^tel:/i.test(target);
      if (wrapsNumber && !pointsElsewhere) {
        out.push(anchorHtml(location));
        i += 2;
        continue;
      }
      insideAnchor = true;
    } else if (/^<\/a>$/i.test(token)) {
      insideAnchor = false;
    }
    const isText = !token.startsWith('<');
    out.push(isText && !insideAnchor ? token.split(COMPANY.phone).join(anchorHtml(location, PLAIN_IN_PROSE)) : token);
  }
  return out.join('');
}

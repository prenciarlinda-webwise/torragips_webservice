import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { COMPANY } from '@/lib/constants';
import type { TrackLocation } from '@/lib/tracking';

// Every WhatsApp entry on the site is rendered through this file, so every one of them is a
// plain https://wa.me/<number> link with a data-track-location attribute. GTM counts the
// clicks from those two things alone: there is no click handler and no dataLayer push for a
// WhatsApp link, and nothing opens WhatsApp from script.

const E164 = /^\+[1-9]\d{6,14}$/;

// `message` is the text the chat opens with. WhatsApp takes the number without the plus sign.
export function whatsappHref(e164: string, message?: string): string {
  if (!E164.test(e164)) {
    throw new Error(`WhatsApp number "${e164}" is not in E.164 format: a plus sign, the country code, then digits only.`);
  }
  const chat = `https://wa.me/${e164.slice(1)}`;
  return message ? `${chat}?text=${encodeURIComponent(message)}` : chat;
}

// Checked once, when the module loads: a bad number in lib/constants fails the build.
export const WHATSAPP_HREF = whatsappHref(COMPANY.whatsapp);

type WhatsAppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> & {
  // Where on the page the link sits. Required, and only the six shared values are accepted.
  location: TrackLocation;
  // Text the chat opens with. Left out, the chat opens empty.
  message?: string;
  children: ReactNode;
};

// Opens in a new tab, like every WhatsApp link on the site did before.
export default function WhatsAppLink({ location, message, children, ...rest }: WhatsAppLinkProps) {
  return (
    <a
      {...rest}
      href={message ? whatsappHref(COMPANY.whatsapp, message) : WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      data-track-location={location}
    >
      {children}
    </a>
  );
}

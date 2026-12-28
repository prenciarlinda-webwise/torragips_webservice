import { Fragment } from 'react';
import { linkPhones } from '@/components/PhoneLink';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const LINK_CLASS = 'link font-medium';

// Renders text with inline [anchor](href) links. Internal paths stay as plain <a>
// with their trailing slash so no link ever triggers a redirect. The business phone number
// needs no link syntax: wherever it appears in the text it becomes a call link.
export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(linkPhones(text.slice(last, i), 'body', LINK_CLASS));
    parts.push(
      <a key={i} href={m[2]} className={LINK_CLASS}>
        {m[1]}
      </a>
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(linkPhones(text.slice(last), 'body', LINK_CLASS));
  return <Fragment>{parts}</Fragment>;
}

// Plain-text version for JSON-LD and meta usage.
export function stripLinks(text: string): string {
  return text.replace(LINK, '$1');
}

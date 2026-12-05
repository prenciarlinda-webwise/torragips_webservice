import { createElement, type ComponentProps } from 'react';
import NextLink from 'next/link';
import { useLocale } from 'next-intl';
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

type LinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string };

// Locale-prefixed link that always ends in a slash (/sq/, /sq/patinim/).
// `skipTrailingSlashRedirect` in next.config.mjs turns off Next's own href normalisation,
// and next-intl's Link renders "/sq" and "/sq/patinim": every nav link then cost a 301
// through the middleware before reaching the canonical URL.
export function Link({ href, ...rest }: LinkProps) {
  const locale = useLocale();
  return createElement(NextLink, { ...rest, href: localizedHref(href, locale) });
}

function localizedHref(href: string, locale: string) {
  if (!href.startsWith('/')) return href;
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  const prefixed = `/${locale}${path === '/' ? '' : path}`;
  return `${prefixed.endsWith('/') ? prefixed : `${prefixed}/`}${suffix}`;
}

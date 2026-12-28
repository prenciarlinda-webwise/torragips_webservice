import createNextIntlPlugin from 'next-intl/plugin';
import { assertGtmId } from './src/lib/gtm-id.mjs';

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // The middleware owns every redirect (locale prefix + trailing slash) so each one is a
  // single hop; without this Next adds its own 308 for the slash first.
  skipTrailingSlashRedirect: true,
  images: {
    unoptimized: true,
  },
};

// Next calls this with the phase it is running in. Only a production build is stopped when
// the Google Tag Manager container ID is missing: local development and the running server
// do not need the variable. `next lint` also loads this file in the build phase; it builds
// nothing, so it is let through as well.
export default function config(phase) {
  const isBuild = phase === 'phase-production-build' && process.argv[2] !== 'lint';
  if (isBuild) assertGtmId(process.env.NEXT_PUBLIC_GTM_ID);
  return withNextIntl(nextConfig);
}

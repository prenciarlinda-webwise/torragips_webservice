import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

// The plugin is applied here, at once, and hands back an object: the same settings with the
// alias next-intl needs added to them.
/** @type {import('next').NextConfig} */
const nextConfig = withNextIntl({
  trailingSlash: true,
  // The middleware owns every redirect (locale prefix + trailing slash) so each one is a
  // single hop; without this Next adds its own 308 for the slash first.
  skipTrailingSlashRedirect: true,
  images: {
    unoptimized: true,
  },
});

// Keep this a plain object export. A host that builds Next through a config it generates
// imports this file and merges an object only: a config function is dropped there, with
// every setting above. For the same reason nothing may import this file, and the check of
// the required environment variables is its own step before the build
// (scripts/check-env.mjs, run by prebuild in package.json).
export default nextConfig;

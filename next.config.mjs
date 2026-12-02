import createNextIntlPlugin from 'next-intl/plugin';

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

export default withNextIntl(nextConfig);

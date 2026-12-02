import { COMPANY, SITE_CONFIG } from '@/lib/constants';
import JsonLd from './JsonLd';
import { BUSINESS_ID, WEBSITE_ID } from './LocalBusinessSchema';

// Site-level node, linked to the business by @id.
export default function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_CONFIG.url}/`,
        name: COMPANY.name,
        inLanguage: ['sq', 'en'],
        publisher: { '@id': BUSINESS_ID },
      }}
    />
  );
}

import { COMPANY, SITE_CONFIG } from '@/lib/constants';
import JsonLd from './JsonLd';
import { BUSINESS_ID } from './LocalBusinessSchema';

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  locale: string;
}

export default function ServiceSchema({
  name,
  description,
  url,
  image,
  locale,
}: ServiceSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_CONFIG.url}${url}`,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      '@id': BUSINESS_ID,
      name: COMPANY.name,
      telephone: COMPANY.phone,
      email: COMPANY.email,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Tiranë',
      },
      {
        '@type': 'City',
        name: 'Durrës',
      },
    ],
    ...(image && { image: `${SITE_CONFIG.url}${image}` }),
  };

  return <JsonLd data={schema} />;
}

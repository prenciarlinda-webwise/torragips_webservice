import { COMPANY, SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';
import JsonLd from './JsonLd';

interface LocalBusinessSchemaProps {
  locale: string;
  // City pages declare a single served city; default is Tiranë + Durrës.
  city?: 'Tiranë' | 'Durrës';
}

const CITIES = [
  { '@type': 'City', name: 'Tiranë', '@id': 'https://www.wikidata.org/wiki/Q19689' },
  { '@type': 'City', name: 'Durrës', '@id': 'https://www.wikidata.org/wiki/Q179923' },
] as const;

export const BUSINESS_ID = `${SITE_CONFIG.url}/#business`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export default function LocalBusinessSchema({ locale, city }: LocalBusinessSchemaProps) {
  const descriptions = {
    sq: 'Shërbime profesionale të punimeve të gipsit, patinimit dhe lyerjes në Tiranë dhe Durrës.',
    en: 'Professional gypsum works, plastering and painting services in Tirana and Durrës.',
  };

  const sq = locale === 'sq';
  const provider = { '@id': BUSINESS_ID };

  // The three services, each a node the business's offer catalog points at by @id.
  const services = [
    { key: 'gypsum', name: sq ? 'Punime Gipsi' : 'Gypsum Works', path: sq ? '/sq/' : '/en/' },
    { key: 'plastering', name: sq ? 'Patinim' : 'Wall Plastering', path: sq ? '/sq/patinim/' : '/en/wall-plastering/' },
    { key: 'painting', name: sq ? 'Lyerje' : 'Painting', path: sq ? '/sq/lyerje/' : '/en/painting/' },
  ].map((service) => ({
    '@type': 'Service',
    '@id': `${SITE_CONFIG.url}/#service-${service.key}`,
    name: service.name,
    serviceType: service.name,
    url: `${SITE_CONFIG.url}${service.path}`,
    provider,
    areaServed: CITIES,
  }));

  const business = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: COMPANY.name,
    description: descriptions[locale as keyof typeof descriptions] || descriptions.sq,
    url: SITE_CONFIG.url,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    image: `${SITE_CONFIG.url}/images/logo.webp`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tiranë',
      addressRegion: 'Tiranë',
      addressCountry: 'AL',
    },
    geo: {
      '@type': 'GeoCoordinates',
      // Matches the Google Business Profile pin (service-area business, address hidden).
      latitude: 41.3313,
      longitude: 19.65,
    },
    hasMap: SOCIAL_LINKS.google,
    areaServed: city ? CITIES.find((c) => c.name === city) : CITIES,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
    sameAs: [
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.tiktok,
      SOCIAL_LINKS.google,
      SOCIAL_LINKS.youtube,
    ],
    knowsAbout: [
      'Punime gipsi',
      'Tavane të varura me gips',
      'Punime gipsi për sallone',
      'Punime gipsi për televizor',
      'Ndarje hapësirash me panel gipsi',
      'Patinim murash',
      'Suva dekorative',
      'Lyerje shtëpie',
      'Lyerje e brendshme dhe e jashtme',
      'Izolim akustik dhe termik',
      'Rinovim apartamentesh',
      'Gypsum works',
      'Suspended gypsum ceilings',
      'Drywall partitions',
      'Wall plastering',
      'Decorative plaster',
      'Interior and exterior painting',
      'Apartment renovation',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: locale === 'sq' ? 'Shërbimet Tona' : 'Our Services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@id': service['@id'] },
      })),
    },
  };

  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': [business, ...services] }} />;
}

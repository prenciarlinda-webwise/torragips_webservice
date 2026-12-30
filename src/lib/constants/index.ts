export const COMPANY = {
  name: 'Torra Gips',
  // The one phone number of the business: `phone` is how it is shown, `phoneE164` is what a
  // tel: link dials. Nothing else in the code spells the number out, and only
  // components/PhoneLink.tsx turns it into a link.
  phone: '+355 68 858 0058',
  phoneE164: '+355688580058',
  // Internal use only (dashboard documents). Never render it on the public site or in
  // schema / llms.txt: it attracted visa-sponsorship spam. Public contact goes through the forms.
  email: 'torragips@gmail.com',
  // The WhatsApp number in E.164. Only components/WhatsAppLink.tsx turns it into a link.
  whatsapp: '+355688580058',
  locations: ['Tiranë', 'Durrës'],
  // Head office, identical to the Google Business Profile. Schema, footer and contact pages
  // all read this, so the name, address and pin can never drift apart again.
  address: { street: 'Vila Zogut', locality: 'Durrës', postalCode: '2001', country: 'AL' },
  geo: { latitude: 41.3185, longitude: 19.4355 },
  domain: 'torragips.com',
  founded: 2020,
} as const;

export const SERVICES = {
  gypsum: {
    id: 'gypsum',
    slug: {
      sq: 'punime-gipsi',
      en: 'gypsum-works',
    },
    icon: 'grid',
  },
  plastering: {
    id: 'plastering',
    slug: {
      sq: 'patinim',
      en: 'wall-plastering',
    },
    icon: 'layers',
  },
  painting: {
    id: 'painting',
    slug: {
      sq: 'lyerje',
      en: 'painting',
    },
    icon: 'paintbrush',
  },
} as const;

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/torragips/',
  tiktok: 'https://www.tiktok.com/@torragips',
  google: 'https://maps.app.goo.gl/SwkbFHVFgjxNJZX28',
  youtube: 'https://www.youtube.com/@PunimeGipsi-TorraGips',
} as const;

// Embedded Google Map of the Business Profile, centred on the head office in Durrës.
export const MAP_EMBED_URL =
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95800!2d${COMPANY.geo.longitude}!3d${COMPANY.geo.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xaa960a1e5eab1fc9%3A0xe0f1ec40292dfb0b!2sTorra%20Gips!5e0!3m2!1sen!2s!4v1770036082020!5m2!1sen!2s`;

export const SITE_CONFIG = {
  url: `https://www.${COMPANY.domain}`,
  locales: ['sq', 'en'] as const,
  defaultLocale: 'sq' as const,
} as const;

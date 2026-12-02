export const COMPANY = {
  name: 'Torra Gips',
  phone: '+355 68 858 0058',
  // Internal use only (dashboard documents). Never render it on the public site or in
  // schema / llms.txt: it attracted visa-sponsorship spam. Public contact goes through the forms.
  email: 'torragips@gmail.com',
  whatsapp: '+355688580058',
  locations: ['Tiranë', 'Durrës'],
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
  whatsapp: `https://wa.me/${COMPANY.whatsapp}`,
  google: 'https://maps.app.goo.gl/SwkbFHVFgjxNJZX28',
  youtube: 'https://www.youtube.com/@PunimeGipsi-TorraGips',
} as const;

export const SITE_CONFIG = {
  url: `https://www.${COMPANY.domain}`,
  locales: ['sq', 'en'] as const,
  defaultLocale: 'sq' as const,
} as const;

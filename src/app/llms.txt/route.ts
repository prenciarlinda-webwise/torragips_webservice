import { pathPrefix } from '@/lib/i18n/paths';
import { SITE_CONFIG, COMPANY } from '@/lib/constants';
import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

const BASE = SITE_CONFIG.url;

// Curated service / area / company links per locale. Kept in sync with the
// actual routes under src/app/[locale]/. Blog links below are generated.
const SECTIONS = {
  en: {
    services: [
      ['Gypsum Works', '/en/', 'Suspended ceilings, space partitions, architectural decorations and acoustic/thermal insulation.'],
      ['Wall Plastering', '/en/wall-plastering/', 'Interior and exterior plastering, decorative plaster, wall repairs and restorations.'],
      ['Painting', '/en/painting/', 'Interior and exterior painting, decorative effects and durable finishes.'],
      ['Pricing', '/en/pricing/', 'What determines the price of gypsum works, plastering and painting, and how to get a free quote within 48 hours.'],
    ],
    areas: [
      ['Gypsum Works in Tirana', '/en/gypsum-works-tirana/'],
      ['Gypsum Works in Durrës', '/en/gypsum-works-durres/'],
    ],
    company: [
      ['About Torra Gips', '/en/about/'],
      ['Contact', '/en/contact/'],
      ['Gallery', '/en/gallery/'],
    ],
  },
  sq: {
    services: [
      ['Punime Gipsi', '/', 'Tavane të varura, ndarje hapësirash, dekorime arkitekturore dhe izolim akustik e termik.'],
      ['Patinim', '/patinim/', 'Patinim i brendshëm dhe i jashtëm, suva dekorative, riparime dhe restaurime muraturash.'],
      ['Lyerje', '/lyerje/', 'Lyerje e brendshme dhe e jashtme, efekte dekorative dhe përfundime të qëndrueshme.'],
      ['Çmime', '/cmime/', 'Çfarë përcakton çmimin e punimeve të gipsit, patinimit dhe lyerjes, dhe si të merrni preventiv falas brenda 48 orësh.'],
    ],
    areas: [
      ['Punime Gipsi në Tiranë', '/punime-gipsi-tirane/'],
      ['Punime Gipsi në Durrës', '/punime-gipsi-durres/'],
    ],
    company: [
      ['Rreth Nesh', '/rreth-nesh/'],
      ['Kontakt', '/kontakt/'],
      ['Galeri', '/galeri/'],
    ],
  },
} as const;

function linkList(items: ReadonlyArray<readonly [string, string, string?]>): string {
  return items
    .map(([label, path, desc]) => `- [${label}](${BASE}${path})${desc ? `: ${desc}` : ''}`)
    .join('\n');
}

function blogList(locale: 'en' | 'sq', limit: number): string {
  return getAllPosts(locale)
    .slice(0, limit)
    .map((p) => `- [${p.title}](${BASE}${pathPrefix(locale)}/blog/${p.slug}/)`)
    .join('\n');
}

export function GET() {
  const summary =
    `${COMPANY.name} is a professional interior-finishing contractor with its head office in Durrës, Albania, ` +
    `serving Tirana and Durrës. We provide gypsum works (punime gipsi), wall plastering (patinim) ` +
    `and painting (lyerje) for residential and commercial projects. 100+ completed projects including ` +
    `Vlora International Airport, Green Coast Resort, Rolling Hills and Lion Park. We use Knauf and Rigips ` +
    `gypsum systems and Dulux, Jotun and Caparol paints. Free on-site consultation. ` +
    `Phone/WhatsApp: ${COMPANY.phone}. Hours: Mon–Sun 08:00–19:00.`;

  const body = `# ${COMPANY.name}

> ${summary}

## Services
${linkList(SECTIONS.en.services)}

## Service areas
${linkList(SECTIONS.en.areas)}

## Company
${linkList(SECTIONS.en.company)}

## Guides
${blogList('en', 8)}

## Albanian (Shqip)
- [Faqja kryesore](${BASE}/)
${linkList(SECTIONS.sq.services)}
${linkList(SECTIONS.sq.areas)}
${linkList(SECTIONS.sq.company)}

### Udhëzues (blog në shqip)
${blogList('sq', 8)}

## Optional
- [Blog (English)](${BASE}/en/blog/)
- [Privacy Policy](${BASE}/en/privacy-policy/)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, must-revalidate',
    },
  });
}

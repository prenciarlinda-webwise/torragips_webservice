import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// The money page a post hands its readers to. Set per post in frontmatter (`funnelTarget`);
// never inferred from tags.
export const FUNNEL_TARGETS = ['gypsum', 'plastering', 'painting', 'pricing'] as const;
export type FunnelTarget = (typeof FUNNEL_TARGETS)[number];

// hreflang pairs (sq slug -> en slug). The sitemap and the post pages both read this, so a
// post retired in the middleware must lose its row here together with its twin.
export const BLOG_ALTERNATES: Record<string, string> = {
  'si-te-zgjidhni-tavane-gipsi': 'how-to-choose-gypsum-ceiling',
  'perfitimet-patinimit-profesional': 'benefits-professional-plastering',
  'punime-gipsi-per-sallone': 'gypsum-works-for-living-rooms',
  'punime-gipsi-per-televizor': 'gypsum-tv-wall-designs',
  'punime-gipsi-per-dhoma-gjumi': 'gypsum-works-for-bedrooms',
  'koordinimi-gipsit-me-instalimet-elektrike': 'coordinating-gypsum-with-electrical-installations',
  'ndertesa-te-reja-tirane-trende-arkitekturore': 'new-buildings-tirana-architectural-trends',
  'si-te-planifikoni-buxhetin-rinovim': 'renovation-budget-planning-guide',
  'rinovimi-apartamentit-cfare-duhet-te-dini': 'apartment-renovation-what-to-know',
  'si-te-zgjidhni-kontraktorin-e-duhur': 'how-to-choose-the-right-contractor',
  'fazat-e-ndertimit-te-brendshem-gips-patinim-lyerje': 'interior-construction-phases-gypsum-plastering-painting',
  'ngjyra-fasade-shtepie': 'exterior-facade-paint-colors',
  'ngjyra-dhe-psikologjia-per-dhoma': 'color-psychology-for-every-room',
  'knauf-apo-rigips-krahasim': 'knauf-vs-rigips-comparison',
  'dulux-jotun-caparol-krahasim-bojrash': 'dulux-vs-jotun-vs-caparol-paint-comparison',
  'trendet-e-dizajnit-te-brendshem-2026': 'interior-design-trends-2026',
  'stili-minimalist-apo-klasik-per-shtepine': 'minimalist-vs-classic-style-for-your-home',
  'sa-zgjat-rinovimi-i-nje-apartamenti': 'how-long-does-apartment-renovation-take',
  'rinovim-apo-ndertim-i-ri-cila-eshte-zgjidhja-e-duhur': 'renovate-or-build-new-which-is-right-for-you',
  'si-te-pergatisni-muret-per-lyerje': 'how-to-prepare-walls-for-painting',
  'pse-gipsi-material-kyc-ndertime-moderne': 'why-gypsum-key-material-modern-construction',
};

const postsDirectory = path.join(process.cwd(), 'src/content/blog');

export interface BlogPost {
  slug: string;
  // `title` is the <title> tag. `h1` is the on-page heading and card title, and `breadcrumb`
  // the short last crumb; both fall back to the title when a post does not set them.
  title: string;
  h1: string;
  breadcrumb: string;
  // Exact anchor text for the link to the post's funnel page (falls back to the default).
  funnelAnchor?: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  funnelTarget: FunnelTarget;
  image?: string;
  faq?: { question: string; answer: string }[];
  locale: string;
}

export function getPostSlugs(locale: string): string[] {
  const localeDir = path.join(postsDirectory, locale);
  if (!fs.existsSync(localeDir)) {
    return [];
  }
  return fs.readdirSync(localeDir).filter((file) => file.endsWith('.mdx'));
}

export function getPostBySlug(slug: string, locale: string): BlogPost | null {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(postsDirectory, locale, `${realSlug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title || '',
    h1: data.h1 || data.title || '',
    breadcrumb: data.breadcrumb || data.h1 || data.title || '',
    funnelAnchor: data.funnelAnchor,
    excerpt: data.excerpt || '',
    content,
    date: data.date || '',
    author: data.author || 'Torra Gips',
    category: data.category || '',
    tags: data.tags || [],
    funnelTarget: FUNNEL_TARGETS.includes(data.funnelTarget) ? data.funnelTarget : 'gypsum',
    image: data.image,
    faq: data.faq || [],
    locale,
  };
}

export function getAllPosts(locale: string): BlogPost[] {
  const slugs = getPostSlugs(locale);
  const posts = slugs
    .map((slug) => getPostBySlug(slug.replace(/\.mdx$/, ''), locale))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1));

  return posts;
}

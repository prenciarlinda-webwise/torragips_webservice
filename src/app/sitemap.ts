import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { getAllPosts, BLOG_ALTERNATES } from '@/lib/blog';

export const dynamic = 'force-static';

// Only <lastmod> matters here: Google ignores <priority> and <changefreq>, so neither is emitted.
// Retired URLs (see RETIRED in middleware.ts) and the legal pages are deliberately left out.
interface PageEntry {
  sq: string;
  en: string;
}

const pages: PageEntry[] = [
  // Homepages own "punime gipsi" / "gypsum works"
  { sq: '', en: '' },

  // Service pages
  { sq: '/patinim', en: '/wall-plastering' },
  { sq: '/lyerje', en: '/painting' },

  // Location pages
  { sq: '/punime-gipsi-tirane', en: '/gypsum-works-tirana' },
  { sq: '/punime-gipsi-durres', en: '/gypsum-works-durres' },

  // Support pages
  { sq: '/cmime', en: '/pricing' },
  { sq: '/galeri', en: '/gallery' },
  { sq: '/rreth-nesh', en: '/about' },
  { sq: '/kontakt', en: '/contact' },
  { sq: '/blog', en: '/blog' },
];

// ── lastmod ──
// Each URL reports the date its own source files last changed in git, read once per build.
// The site is built on the server straight after `git pull`, so the history is there; if git
// is missing, the file's mtime is used instead.
function readGitDates(): Map<string, string> {
  const dates = new Map<string, string>();
  try {
    const log = execFileSync(
      'git',
      ['-c', 'core.quotepath=off', 'log', '--format=@%cI', '--name-only', '--', 'src/app', 'src/content'],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }
    );
    let current = '';
    for (const raw of log.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('@')) current = line.slice(1);
      // Newest commit first: keep the first date seen for each file.
      else if (!dates.has(line)) dates.set(line, current);
    }
  } catch {
    // No git here: lastModifiedOf falls back to mtimes.
  }
  return dates;
}

function lastModifiedOf(gitDates: Map<string, string>, files: string[]): string | undefined {
  const stamps = files
    .filter((file) => fs.existsSync(path.join(process.cwd(), file)))
    .map((file) => gitDates.get(file) ?? fs.statSync(path.join(process.cwd(), file)).mtime.toISOString())
    .map((iso) => new Date(iso).getTime());
  return stamps.length ? new Date(Math.max(...stamps)).toISOString() : undefined;
}

// Source files behind a static page: both locale routes plus its content module, if any.
function pageSources(page: PageEntry): string[] {
  return [
    `src/app/[locale]${page.sq}/page.tsx`,
    `src/app/[locale]${page.en}/page.tsx`,
    `src/content/pages/${page.sq ? page.sq.slice(1) : 'home'}.ts`,
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const gitDates = readGitDates();
  const entries: MetadataRoute.Sitemap = [];

  const sqPosts = getAllPosts('sq');
  const enPosts = getAllPosts('en');
  const postModified = (locale: string, slug: string, published: string) =>
    lastModifiedOf(gitDates, [`src/content/blog/${locale}/${slug}.mdx`]) ?? published;

  // Static pages (both locales with hreflang alternates)
  for (const page of pages) {
    let lastModified = lastModifiedOf(gitDates, pageSources(page));

    // The blog index changes whenever a post is published or edited.
    if (page.sq === '/blog') {
      const newest = [...sqPosts.map((p) => postModified('sq', p.slug, p.date)), ...enPosts.map((p) => postModified('en', p.slug, p.date)), lastModified]
        .filter((d): d is string => Boolean(d))
        .map((d) => new Date(d).getTime());
      if (newest.length) lastModified = new Date(Math.max(...newest)).toISOString();
    }

    const languages = {
      sq: `${baseUrl}${page.sq}/`,
      en: `${baseUrl}/en${page.en}/`,
      'x-default': `${baseUrl}${page.sq}/`,
    };

    entries.push({ url: languages.sq, lastModified, alternates: { languages } });
    entries.push({ url: languages.en, lastModified, alternates: { languages } });
  }

  // Blog posts
  const enSlugsToSq = Object.fromEntries(
    Object.entries(BLOG_ALTERNATES).map(([sq, en]) => [en, sq])
  );

  for (const post of sqPosts) {
    const enSlug = BLOG_ALTERNATES[post.slug];
    entries.push({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: postModified('sq', post.slug, post.date),
      ...(enSlug && {
        alternates: {
          languages: {
            sq: `${baseUrl}/blog/${post.slug}/`,
            en: `${baseUrl}/en/blog/${enSlug}/`,
            'x-default': `${baseUrl}/blog/${post.slug}/`,
          },
        },
      }),
    });
  }

  for (const post of enPosts) {
    const sqSlug = enSlugsToSq[post.slug];
    entries.push({
      url: `${baseUrl}/en/blog/${post.slug}/`,
      lastModified: postModified('en', post.slug, post.date),
      ...(sqSlug && {
        alternates: {
          languages: {
            sq: `${baseUrl}/blog/${sqSlug}/`,
            en: `${baseUrl}/en/blog/${post.slug}/`,
            'x-default': `${baseUrl}/blog/${sqSlug}/`,
          },
        },
      }),
    });
  }

  return entries;
}

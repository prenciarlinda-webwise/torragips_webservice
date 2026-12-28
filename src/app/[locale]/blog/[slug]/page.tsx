import { pathPrefix } from '@/lib/i18n/paths';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';
import { Breadcrumbs } from '@/components/layout';
import { CTA } from '@/components/sections';
import { BreadcrumbSchema, ArticleSchema, FAQSchema } from '@/components/seo';
import { getPostBySlug, getAllPosts, BLOG_ALTERNATES as blogSlugMap, type FunnelTarget } from '@/lib/blog';
import { COMPANY } from '@/lib/constants';
import StickyMobileCTA, { whatsappHref } from '@/components/features/StickyMobileCTA';
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icons';
import PhoneLink, { linkPhones, linkPhonesInHtml } from '@/components/PhoneLink';

// Where each post sends its readers (frontmatter `funnelTarget`), and how the link reads.
const FUNNEL: Record<FunnelTarget, Record<'sq' | 'en', { href: string; anchor: string; topic: string }>> = {
  gypsum: {
    sq: { href: '/', anchor: 'punime gipsi', topic: 'punime gipsi' },
    en: { href: '/en/', anchor: 'gypsum works services', topic: 'gypsum works' },
  },
  plastering: {
    sq: { href: '/patinim/', anchor: 'patinim muresh', topic: 'patinim muresh' },
    en: { href: '/en/wall-plastering/', anchor: 'professional plastering services', topic: 'wall plastering' },
  },
  painting: {
    sq: { href: '/lyerje/', anchor: 'lyerje shtëpie', topic: 'lyerje shtëpie' },
    en: { href: '/en/painting/', anchor: 'painting services', topic: 'painting' },
  },
  pricing: {
    sq: { href: '/cmime/', anchor: 'çmime gipsi', topic: 'një preventiv' },
    en: { href: '/en/pricing/', anchor: 'how to get a free quote', topic: 'a quote' },
  },
};

const enToSqSlugMap = Object.fromEntries(
  Object.entries(blogSlugMap).map(([sq, en]) => [en, sq])
);

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const locales = ['sq', 'en'];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const posts = getAllPosts(locale);
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    // The frontmatter title is the complete <title> tag; nothing is appended to it.
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `${pathPrefix(locale)}/blog/${slug}/`,
      languages: {
        ...(locale === 'sq' && blogSlugMap[slug] && {
          sq: `/blog/${slug}/`,
          en: `/en/blog/${blogSlugMap[slug]}/`,
          'x-default': `/blog/${slug}/`,
        }),
        ...(locale === 'en' && enToSqSlugMap[slug] && {
          sq: `/blog/${enToSqSlugMap[slug]}/`,
          en: `/en/blog/${slug}/`,
          'x-default': `/blog/${enToSqSlugMap[slug]}/`,
        }),
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      ...(post.image && { images: [{ url: post.image }] }),
    },
  };
}

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(remarkGfm).use(html).process(markdown);
  // A photo followed by its italic caption line becomes <figure> + <figcaption>; a photo
  // without one gets its alt text as the caption.
  return result
    .toString()
    .replace(/<p>(<img [^>]*>)\s*(?:<\/p>\s*<p>)?<em>([^<]*)<\/em><\/p>/g, '<figure>$1<figcaption>$2</figcaption></figure>')
    .replace(/<p>(<img [^>]*alt="([^"]*)"[^>]*>)<\/p>/g, '<figure>$1<figcaption>$2</figcaption></figure>');
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPostBySlug(slug, locale);
  const t = await getTranslations('blog');
  const tNav = await getTranslations('nav');

  if (!post) {
    notFound();
  }

  // Strip first # heading from content to prevent duplicate H1
  const contentWithoutH1 = post.content.replace(/^#\s+.+\n+/, '');
  // Posts are inserted as an HTML string, so the phone number in them is linked here.
  const contentHtml = linkPhonesInHtml(await markdownToHtml(contentWithoutH1));
  // The call and WhatsApp box sits directly under the first paragraph, so split there.
  const leadEnd = contentHtml.indexOf('</p>');
  const leadHtml = leadEnd === -1 ? '' : contentHtml.slice(0, leadEnd + 4);
  const bodyHtml = leadEnd === -1 ? contentHtml : contentHtml.slice(leadEnd + 4);

  const isSq = locale === 'sq';
  const funnelBase = FUNNEL[post.funnelTarget][isSq ? 'sq' : 'en'];
  const funnel = { ...funnelBase, anchor: post.funnelAnchor || funnelBase.anchor };
  const cta = {
    call: isSq ? `Telefono Tani ${COMPANY.phone}` : `Call Now ${COMPANY.phone}`,
    whatsapp: isSq ? 'Dërgo Planimetrinë në WhatsApp' : 'Send Your Floor Plan on WhatsApp',
    whatsappMessage: isSq
      ? `Përshëndetje Torra Gips, lexova artikullin "${post.h1}" dhe dua të kërkoj preventiv për ${funnel.topic}.`
      : `Hello Torra Gips, I read your article "${post.h1}" and would like to request a quote for ${funnel.topic}.`,
  };

  const breadcrumbs = [
    { label: tNav('blog'), href: '/blog' },
    { label: post.breadcrumb },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: locale === 'sq' ? 'Kryefaqja' : 'Home', url: `${pathPrefix(locale)}/` },
          { name: t('title'), url: `${pathPrefix(locale)}/blog/` },
          { name: post.breadcrumb, url: `${pathPrefix(locale)}/blog/${slug}/` },
        ]}
      />
      <ArticleSchema
        headline={post.h1}
        description={post.excerpt}
        url={`${pathPrefix(locale)}/blog/${slug}/`}
        image={post.image}
        datePublished={post.date}
        author={post.author}
      />
      {post.faq && post.faq.length > 0 && <FAQSchema items={post.faq} />}

      <section className="pt-[4.5rem]">
        <div className="container-custom pb-14 pt-10 md:pb-20 md:pt-14">
          <Breadcrumbs items={breadcrumbs} className="mb-8 text-ink-800 md:mb-12" />
          <div className="mb-5">
            <span className="text-sm font-semibold text-tint">
              {post.category}
            </span>
          </div>
          <h1 className="h2 max-w-4xl !text-[clamp(2rem,4.4vw,3.75rem)]">
            {post.h1}
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 text-sm text-ink-500">
            <span>{post.author}</span>
            <span className="text-ink-300">•</span>
            <span>
              {new Date(post.date).toLocaleDateString(locale === 'sq' ? 'sq-AL' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16 md:pb-24 lg:pb-28">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 border-t border-ink-900 pt-10 md:pt-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              {leadHtml && <div className="prose prose-lg max-w-3xl prose-headings:font-semibold prose-img:w-full" dangerouslySetInnerHTML={{ __html: leadHtml }} />}

              {/* Call and WhatsApp directly under the first paragraph: most blog traffic is mobile
                  and never reaches the end of the post. */}
              <div className="my-8 max-w-3xl border-l-2 border-tint bg-plaster-100 p-5 md:p-6">
                <p className="text-[0.9375rem] font-semibold leading-relaxed text-ink-900 md:text-base">
                  {isSq
                    ? 'Keni një projekt? Matje në objekt dhe preventiv falas brenda 48 orësh.'
                    : 'Have a project? On-site measurement and a free quote within 48 hours.'}
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <PhoneLink location="body" className="btn-ink">
                    <PhoneIcon />
                    {cta.call}
                  </PhoneLink>
                  <a href={whatsappHref(cta.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-line">
                    <WhatsAppIcon />
                    {cta.whatsapp}
                  </a>
                </div>
              </div>

              <article className="prose prose-lg max-w-3xl prose-headings:font-semibold prose-img:w-full" dangerouslySetInnerHTML={{ __html: bodyHtml }} />

              {/* End-of-post box: routes to the post's funnel page */}
              <div className="mt-12 max-w-3xl border-l-2 border-tint bg-plaster-100 p-5 md:p-6">
                <p className="text-[0.9375rem] font-semibold leading-relaxed text-ink-900 md:text-base">
                  {isSq ? 'Torra Gips realizon ' : 'Torra Gips delivers '}
                  <a href={funnel.href} className="link">{funnel.anchor}</a>
                  {isSq
                    ? ' në Tiranë dhe Durrës. Matje në objekt dhe preventiv falas brenda 48 orësh.'
                    : ' in Tirana and Durrës. On-site measurement and a free quote within 48 hours.'}
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <PhoneLink location="body" className="btn-ink">
                    <PhoneIcon />
                    {cta.call}
                  </PhoneLink>
                  <a href={whatsappHref(cta.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-line">
                    <WhatsAppIcon />
                    {cta.whatsapp}
                  </a>
                </div>
              </div>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mt-12 max-w-3xl border-t border-line pt-6">
                  <h3 className="mb-3 text-sm font-semibold text-ink-900">{t('tags')}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-sm text-ink-500"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28">
                {/* WhatsApp Contact Card */}
                <div className="border-t border-ink-900 pb-10 pt-6">
                  <h3 className="mb-2 text-xl font-semibold text-ink-900">
                    {locale === 'sq' ? 'Konsultë Falas' : 'Free Consultation'}
                  </h3>
                  <p className="mb-5 text-[0.9375rem] leading-relaxed text-ink-600">
                    {locale === 'sq'
                      ? 'Na shkruani në WhatsApp për konsultë falas dhe ofertë pa detyrim.'
                      : 'Message us on WhatsApp for a free consultation and no-obligation quote.'}
                  </p>
                  <a
                    href={whatsappHref(cta.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ink w-full"
                  >
                    {locale === 'sq' ? 'Shkruani në WhatsApp' : 'Message on WhatsApp'}
                  </a>
                  <p className="mt-3 text-sm text-ink-500">
                    <PhoneLink location="body" />
                  </p>
                </div>

                {/* Services Section */}
                <div className="border-t border-ink-900 pt-6">
                  <h3 className="mb-2 text-xl font-semibold text-ink-900">
                    {locale === 'sq' ? 'Shërbimet Tona' : 'Our Services'}
                  </h3>
                  <ul>
                    <li className="border-b border-line">
                      <a
                        href={`${pathPrefix(locale)}/`}
                        className="block py-3 text-[0.9375rem] font-medium text-ink-800 transition-colors hover:text-tint"
                      >
                        {locale === 'sq' ? 'Punime Gipsi' : 'Gypsum Works'}
                      </a>
                    </li>
                    <li className="border-b border-line">
                      <a
                        href={`${pathPrefix(locale)}/${locale === 'sq' ? 'patinim' : 'wall-plastering'}/`}
                        className="block py-3 text-[0.9375rem] font-medium text-ink-800 transition-colors hover:text-tint"
                      >
                        {locale === 'sq' ? 'Patinim Profesional' : 'Professional Plastering'}
                      </a>
                    </li>
                    <li className="border-b border-line">
                      <a
                        href={`${pathPrefix(locale)}/${locale === 'sq' ? 'lyerje' : 'painting'}/`}
                        className="block py-3 text-[0.9375rem] font-medium text-ink-800 transition-colors hover:text-tint"
                      >
                        {locale === 'sq' ? 'Lyerje Profesionale' : 'Professional Painting'}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ (rendered when the post defines faq in frontmatter) */}
      {post.faq && post.faq.length > 0 && (
        <section className="section-padding bg-plaster-100">
          <div className="container-custom">
            <div className="section-head">
            <div className="lg:col-span-4">
            <h2 className="h2">
              {locale === 'sq' ? 'Pyetje të Shpeshta' : 'Frequently Asked Questions'}
            </h2>
            </div>
            <div className="lg:col-span-8">
              {post.faq.map((item, i) => (
                <details key={i} className="group border-t border-line py-6 first:border-t-0 first:pt-0">
                  <summary className="cursor-pointer list-none marker:hidden [&::-webkit-details-marker]:hidden">
                    <h3 className="h3">{item.question}</h3>
                  </summary>
                  <p className="copy mt-3 max-w-3xl">{linkPhones(item.answer)}</p>
                </details>
              ))}
            </div>
            </div>
          </div>
        </section>
      )}

      <CTA />
      <StickyMobileCTA cta={cta} />
    </>
  );
}

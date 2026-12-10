// URL prefix of a locale. Albanian is the default locale and lives at the plain root
// (/, /patinim/); English lives under /en/. Use this wherever a URL is built by hand
// (canonicals, hreflang, JSON-LD, raw <a href>), so nothing emits /sq/ again.
export function pathPrefix(locale: string): '' | '/en' {
  return locale === 'en' ? '/en' : '';
}

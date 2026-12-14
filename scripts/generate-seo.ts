import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { FrenchServicePage } from '../src/components/services/FrenchServicePage';
import { INSIGHTS, INSIGHT_CATEGORIES, getInsightCategory, getInsightPath, getInsightsByCategory } from '../src/insights';
import { getSeoMetadata, GLOBAL_STRUCTURED_DATA, INDEXABLE_ROUTES, MULTILINGUAL_ROUTES, type SeoMetadata } from '../src/seo';
import type { Language } from '../src/i18n';
import { FRENCH_SERVICES, getFrenchService, isTemaraService, RABAT_WEB_ROUTE, TEMARA_SEO_ROUTE, TEMARA_WEB_ROUTE } from '../src/serviceRoutes';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const outputCandidates = [
  join(ROOT, '.cloudflare', 'output', 'v0', 'workers', 'default', 'assets'),
  join(ROOT, 'dist', 'client'),
  join(ROOT, 'dist'),
];
const DIST = outputCandidates.find((path) => existsSync(join(path, 'index.html'))) ?? outputCandidates.at(-1)!;
const SITE_URL = 'https://nexsus.ma';
const LAST_MODIFIED = '2026-09-25';
const ROUTE_LAST_MODIFIED: Partial<Record<string, string>> = {
  '/privacy': '2026-11-01',
  '/terms': '2026-11-01',
  '/ai-transparency': '2026-11-01',
  [RABAT_WEB_ROUTE]: '2026-11-29',
  '/technology': '2026-12-04',
  ...Object.fromEntries(FRENCH_SERVICES.map(({ path }) => [path, '2026-12-04'])),
  [TEMARA_SEO_ROUTE]: '2026-12-14',
  [TEMARA_WEB_ROUTE]: '2026-12-14',
};
const LANGUAGES: Language[] = ['en', 'fr', 'ar'];

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const localizedPath = (route: string, language: Language) => {
  if (language === 'en') return route;
  return route === '/' ? '/' + language : '/' + language + route;
};

const replaceAttribute = (html: string, selector: string, value: string) => html.replace(
  new RegExp(`(<meta ${selector} content=")[^"]*("\\s*/?>)`),
  `$1${escapeHtml(value)}$2`,
);

const renderHead = (template: string, metadata: SeoMetadata) => {
  let html = template
    .replace(/<html lang="[^"]+"/, `<html lang="${metadata.language}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, `$1${escapeHtml(metadata.canonical)}$2`)
    .replace(/\s*<link data-seo-alternate[^>]+>/g, '')
    .replace(
      /(<script id="route-structured-data" type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
      `$1${JSON.stringify(metadata.structuredData).replaceAll('<', '\\u003c')}$2`,
    );

  html = replaceAttribute(html, 'name="description"', metadata.description);
  html = replaceAttribute(html, 'name="robots"', metadata.robots);
  html = replaceAttribute(html, 'property="og:title"', metadata.title);
  html = replaceAttribute(html, 'property="og:description"', metadata.description);
  html = replaceAttribute(html, 'property="og:type"', metadata.type);
  html = replaceAttribute(html, 'property="og:url"', metadata.canonical);
  html = replaceAttribute(html, 'property="og:image"', metadata.image);
  html = replaceAttribute(html, 'property="og:image:alt"', metadata.imageAlt || 'NEXSUS wordmark');
  html = replaceAttribute(html, 'property="og:locale"', metadata.language.replace('-', '_'));
  html = replaceAttribute(html, 'name="twitter:title"', metadata.title);
  html = replaceAttribute(html, 'name="twitter:description"', metadata.description);
  html = replaceAttribute(html, 'name="twitter:image"', metadata.image);

  const alternateMarkup = metadata.alternates.map((alternate) =>
    `    <link data-seo-alternate rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
  ).join('\n');
  if (alternateMarkup) html = html.replace('    <meta name="robots"', alternateMarkup + '\n    <meta name="robots"');
  return html;
};

const outputPath = (route: string) => {
  if (route === '/') return join(DIST, 'index.html');
  if (route === '/insights') return join(DIST, 'insights', 'index.html');
  return join(DIST, route.slice(1) + '.html');
};

const writeRoute = async (template: string, route: string, language: Language) => {
  const localizedRoute = localizedPath(route, language);
  const metadata = getSeoMetadata(route, language);
  const destination = outputPath(localizedRoute);
  await mkdir(dirname(destination), { recursive: true });
  let html = renderHead(template, metadata);
  const service = getFrenchService(route);
  if (service && isTemaraService(service.path)) {
    const body = renderToString(createElement(FrenchServicePage, { service, prerender: true }));
    html = html
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
      .replace(
        /(<script id="global-structured-data" type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
        (_match, open, close) => open + JSON.stringify(GLOBAL_STRUCTURED_DATA).replaceAll('<', '\\u003c') + close,
      );
  }
  await writeFile(destination, html);
  return { route: localizedRoute, metadata };
};

const xmlEscape = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

type SitemapItem = {
  route: string;
  language: Language;
  metadata: SeoMetadata;
  lastmod: string;
};

const sitemapItem = (route: string, language: Language = 'en'): SitemapItem => {
  const metadata = getSeoMetadata(route, language);
  const article = INSIGHTS.find((item) => metadata.canonical === item.canonicalUrl);
  const category = getInsightCategory(route.replace('/insights/', ''));
  const latestInsightUpdate = (items = INSIGHTS) => items
    .map((item) => item.updatedAt)
    .sort()
    .at(-1);
  const lastmod = article?.updatedAt
    || (category ? latestInsightUpdate(getInsightsByCategory(category.slug)) : undefined)
    || (route === '/insights' ? latestInsightUpdate() : undefined)
    || ROUTE_LAST_MODIFIED[route]
    || LAST_MODIFIED;
  return { route, language, metadata, lastmod };
};

const renderSitemapEntry = (item: SitemapItem) => {
  const alternates = item.metadata.alternates.map((alternate) =>
    `    <xhtml:link rel="alternate" hreflang="${xmlEscape(alternate.hreflang)}" href="${xmlEscape(alternate.href)}" />`,
  ).join('\n');
  return [
    '  <url>',
    `    <loc>${xmlEscape(item.metadata.canonical)}</loc>`,
    alternates,
    `    <lastmod>${item.lastmod}</lastmod>`,
    '  </url>',
  ].filter(Boolean).join('\n');
};

const renderSitemapHtml = (items: SitemapItem[]) => {
  const insightsByPath = new Map(INSIGHTS.map((insight) => [getInsightPath(insight), insight]));
  const groups = [
    { id: 'pages', label: 'Main pages', items: items.filter(({ route, language }) => language === 'en' && !route.includes('/insights')) },
    { id: 'localized', label: 'Localized pages', items: items.filter(({ language }) => language !== 'en') },
    { id: 'hubs', label: 'Insights and categories', items: items.filter(({ route }) => route.startsWith('/insights') && !insightsByPath.has(route)) },
    ...INSIGHT_CATEGORIES.map((category) => ({
      id: category.slug + '-articles',
      label: category.label + ' articles',
      items: items.filter(({ route }) => insightsByPath.get(route)?.primaryCategory === category.slug),
    })),
  ].filter((group) => group.items.length > 0);

  const sections = groups.map((group) => `
      <section id="${group.id}" aria-labelledby="${group.id}-title">
        <h2 id="${group.id}-title">${escapeHtml(group.label)} <span>${group.items.length}</span></h2>
        <ul>
          ${group.items.map(({ metadata, route, lastmod }) => {
            const title = insightsByPath.get(route)?.title || metadata.title.split(' | ')[0];
            const language = { en: 'English', fr: 'French', ar: 'Arabic' }[metadata.language.slice(0, 2)];
            return `<li data-sitemap-row>
              <a href="${escapeHtml(metadata.canonical)}">
                <span class="page-title" lang="${metadata.language}" dir="auto">${escapeHtml(title)}</span>
                <span class="path">${escapeHtml(new URL(metadata.canonical).pathname)}</span>
              </a>
              <span class="meta">${language} <time datetime="${lastmod}">${lastmod}</time></span>
            </li>`;
          }).join('\n')}
        </ul>
      </section>`).join('\n');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sitemap | NEXSUS</title>
    <meta name="description" content="Browse NEXSUS pages, services and Insights." />
    <meta name="robots" content="noindex, follow" />
    <link rel="icon" type="image/jpeg" href="/favicon.jpeg" />
    <link rel="canonical" href="${SITE_URL}/sitemap" />
    <style>
      :root { color-scheme: light; }
      * { box-sizing: border-box; }
      body { margin: 0; background: #f7f7f5; color: #161616; font: 15px/1.5 system-ui, sans-serif; }
      main { width: min(100% - 32px, 980px); margin: auto; padding: 32px 0 64px; }
      a { color: inherit; }
      a:focus-visible { outline: 2px solid #161616; outline-offset: 4px; }
      header { padding: 0 0 24px; border-bottom: 1px solid #d6d6d1; }
      .brand { font-weight: 750; letter-spacing: .1em; }
      h1 { margin: 20px 0 0; font-size: clamp(40px, 7vw, 70px); font-weight: 600; letter-spacing: -.05em; line-height: 1; }
      header p { color: #555; margin: 12px 0; }
      nav { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 20px 0 0; }
      nav a { text-underline-offset: 3px; }
      section { margin-top: 32px; scroll-margin-top: 16px; }
      h2 { display: flex; align-items: baseline; gap: 10px; margin: 0 0 8px; font-size: 21px; }
      h2 span { font-size: 13px; color: #575757; font-weight: 500; }
      ul { margin: 0; padding: 0; list-style: none; background: #fff; border: 1px solid #d6d6d1; border-radius: 8px; }
      li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 12px 16px; }
      li + li { border-top: 1px solid #e3e3e0; }
      li a { text-decoration: none; overflow-wrap: anywhere; }
      li a:hover .page-title, li a:focus-visible .page-title { text-decoration: underline; }
      .page-title, .path { display: block; }
      .page-title { font-weight: 600; }
      .path, .meta { color: #565656; font-size: 13px; }
      .meta { display: flex; flex-wrap: wrap; gap: 4px 14px; }
      @media (max-width: 620px) { li { grid-template-columns: 1fr; gap: 4px; } }
    </style>
  </head>
  <body>
    <main>
      <header>
        <a href="/" class="brand">NEXSUS</a>
        <h1>Sitemap</h1>
        <p>Browse ${items.length} pages across NEXSUS services and Insights.</p>
        <a href="/sitemap.xml">XML sitemap</a>
        <nav aria-label="Sitemap sections">
          ${groups.map((group) => `<a href="#${group.id}">${escapeHtml(group.label)}</a>`).join('\n          ')}
        </nav>
      </header>
${sections}
    </main>
  </body>
</html>
`;
};

const isIndexableRoute = (route: string) => getSeoMetadata(route, 'en').robots
  .split(',')
  .map((directive) => directive.trim())
  .includes('index');

const englishOnlySitemapRoutes = () => {
  const categoryOrder = new Map(INSIGHT_CATEGORIES.map((category, index) => [category.slug, index]));
  const articleOrder = new Map(
    [...INSIGHTS]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title))
      .map((insight, index) => [insight.slug, index]),
  );

  const rank = (route: string) => {
    if (route === '/insights') return [0, 0];
    const category = getInsightCategory(route.replace('/insights/', ''));
    if (category) return [1, categoryOrder.get(category.slug) ?? Number.MAX_SAFE_INTEGER];
    const article = INSIGHTS.find((insight) => route === getInsightPath(insight));
    if (article) return [2, articleOrder.get(article.slug) ?? Number.MAX_SAFE_INTEGER];
    return [3, 0];
  };

  return INDEXABLE_ROUTES
    .filter((route) => !MULTILINGUAL_ROUTES.includes(route))
    .filter(isIndexableRoute)
    .sort((a, b) => {
      const [aGroup, aOrder] = rank(a);
      const [bGroup, bOrder] = rank(b);
      return aGroup - bGroup || aOrder - bOrder || a.localeCompare(b);
    });
};

const generate = async () => {
  const template = await readFile(join(DIST, 'index.html'), 'utf8');
  const generated: { route: string; metadata: SeoMetadata }[] = [];

  for (const route of MULTILINGUAL_ROUTES) {
    for (const language of LANGUAGES) generated.push(await writeRoute(template, route, language));
  }
  for (const route of INDEXABLE_ROUTES.filter((route) => !MULTILINGUAL_ROUTES.includes(route))) {
    generated.push(await writeRoute(template, route, 'en'));
  }
  generated.push(await writeRoute(template, '/404', 'en'));

  const uniqueValues = (values: string[]) => new Set(values).size === values.length;
  if (!uniqueValues(generated.map((page) => page.route))) throw new Error('Duplicate generated route detected.');
  if (!uniqueValues(generated.map((page) => page.metadata.title))) throw new Error('Duplicate SEO title detected.');
  if (!uniqueValues(generated.map((page) => page.metadata.canonical))) throw new Error('Duplicate canonical URL detected.');

  const localizedSitemapItems = LANGUAGES.flatMap((language) => MULTILINGUAL_ROUTES.map((route) => sitemapItem(route, language)));
  const englishOnlyItems = englishOnlySitemapRoutes().map((route) => sitemapItem(route));
  const sitemapItems = [...localizedSitemapItems, ...englishOnlyItems];
  const hasHreflang = sitemapItems.some((item) => item.metadata.alternates.length > 0);
  const namespace = hasHreflang
    ? ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"'
    : ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset${namespace}>`,
    ...sitemapItems.map(renderSitemapEntry),
    '</urlset>',
    '',
  ].join('\n');
  const sitemapHtml = renderSitemapHtml(sitemapItems);

  await writeFile(join(DIST, 'sitemap.xml'), sitemap);
  await writeFile(join(DIST, 'sitemap.html'), sitemapHtml);
  await writeFile(join(ROOT, 'public', 'sitemap.xml'), sitemap);
  await writeFile(join(ROOT, 'public', 'sitemap.html'), sitemapHtml);
  console.log(`Generated ${generated.length} route documents and ${sitemapItems.length} sitemap URLs.`);
};

await generate();

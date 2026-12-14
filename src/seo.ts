import { ADDRESS_LINES, ADDRESS_TEXT, CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_URL, LEGAL_NAME, LINKEDIN_URL, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from './config';
import { INSIGHTS, INSIGHT_CATEGORIES, getInsight, getInsightPath, getInsightCategory, getInsightsByCategory } from './insights';
import type { Language } from './i18n';
import { ACCOUNTANT_SEO_ROUTE, FRENCH_SERVICES, getFrenchService, isTemaraService, RABAT_SEO_ROUTE, RABAT_WEB_LABEL, RABAT_WEB_ROUTE, TEMARA_SEO_ROUTE } from './serviceRoutes';

export interface SeoMetadata {
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt?: string;
  type: 'website' | 'article';
  robots: string;
  language: string;
  alternates: { hreflang: string; href: string }[];
  structuredData: Record<string, unknown>[];
}

const DEFAULT_IMAGE = SITE_URL + '/images/nexsus-logo-og.jpeg';
const INDEXABLE_ROBOTS = 'index, follow, max-image-preview:large';
const LANGUAGE_META: Record<Language, { html: string; hreflang: string }> = {
  en: { html: 'en-MA', hreflang: 'en-MA' },
  fr: { html: 'fr-MA', hreflang: 'fr-MA' },
  ar: { html: 'ar-MA', hreflang: 'ar-MA' },
};

const DIVISION_SEO = {
  projects: {
    title: 'Construction, Interior Architecture & Fit-Out Morocco | NEXSUS Projects',
    description: 'NEXSUS Projects delivers construction, renovation, interior architecture, fit-out and coordinated project delivery for businesses and institutions in Morocco.',
    name: 'NEXSUS Projects',
  },
  technology: {
    title: 'Enterprise Software & Automation Morocco | NEXSUS Technology',
    description: 'NEXSUS Technology builds enterprise software, digital platforms, automation, data solutions and system integrations around the way businesses operate.',
    name: 'NEXSUS Technology & Solutions',
  },
  amaris: {
    title: 'Branding Agency Morocco | Brand Strategy & Identity | AMARIS',
    description: 'AMARIS by NEXSUS helps companies build distinctive brands through strategy, identity, creative direction, campaigns and audiovisual production in Morocco.',
    name: 'AMARIS',
  },
  ventures: {
    title: 'Venture Building & Market Validation Morocco | NEXSUS Ventures',
    description: 'NEXSUS Ventures assesses market opportunities, validates propositions and develops practical go-to-market and operating models for new businesses in Morocco.',
    name: 'NEXSUS Ventures',
  },
} as const;

const LEGAL_PAGE_SEO = {
  '/privacy': {
    title: 'Privacy Policy | NEXSUS',
    description: 'Learn how NEXSUS collects, uses, protects and handles information submitted through nexsus.ma.',
    label: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms of Use | NEXSUS',
    description: 'Terms governing the use of the NEXSUS website, its content, intellectual property and external resources.',
    label: 'Terms of Use',
  },
  '/ai-transparency': {
    title: 'AI Transparency | NEXSUS',
    description: 'Learn how NEXSUS approaches AI-assisted tools, human oversight, content creation and responsible use.',
    label: 'AI Transparency',
  },
} as const;

const DIVISION_LOCALIZED_SEO: Record<Language, Partial<Record<keyof typeof DIVISION_SEO, { title: string; description: string }>>> = {
  en: {},
  fr: {
    projects: {
      title: 'NEXSUS Projects | Construction, architecture intérieure et aménagement',
      description: 'Construction, rénovation, architecture intérieure, aménagement, coordination et livraison de projets par NEXSUS Projects.',
    },
    technology: {
      title: 'Technologie & Solutions | NEXSUS Maroc',
      description: 'Logiciels d’entreprise, conseil B2B, plateformes digitales, data, automatisation et intégration de systèmes par NEXSUS.',
    },
    amaris: {
      title: 'AMARIS | Stratégie de marque et direction créative',
      description: 'Stratégie de marque, identité, direction créative, campagnes, contenus et production audiovisuelle par AMARIS.',
    },
    ventures: {
      title: 'NEXSUS Ventures | Développement d’entreprises et investissements',
      description: 'Développement d’activités, marques propriétaires, stratégie commerciale, partenariats et investissements par NEXSUS Ventures.',
    },
  },
  ar: {
    projects: {
      title: 'NEXSUS Projects | البناء والتصميم الداخلي والتهيئة',
      description: 'البناء والتجديد والهندسة الداخلية والتهيئة وتنسيق وتسليم المشاريع من NEXSUS Projects.',
    },
    technology: {
      title: 'التكنولوجيا والحلول | NEXSUS المغرب',
      description: 'برمجيات المؤسسات والاستشارات والمنصات الرقمية والبيانات والأتمتة وتكامل الأنظمة من NEXSUS.',
    },
    amaris: {
      title: 'AMARIS | استراتيجية العلامة والتوجيه الإبداعي',
      description: 'استراتيجية العلامة والهوية والتوجيه الإبداعي والحملات والمحتوى والإنتاج السمعي البصري من AMARIS.',
    },
    ventures: {
      title: 'NEXSUS Ventures | تطوير الأعمال والاستثمارات الاستراتيجية',
      description: 'تطوير الأعمال والعلامات المملوكة والاستراتيجية التجارية والشراكات والاستثمارات من NEXSUS Ventures.',
    },
  },
};

const CORE_PAGE_COPY: Record<Language, Record<'home' | 'about' | 'contact', { title: string; description: string }>> = {
  en: {
    home: { title: SITE_TITLE, description: SITE_DESCRIPTION },
    about: { title: 'About NEXSUS | One Company, Four Complementary Divisions', description: 'Learn how NEXSUS PROJECT SARL brings together projects, technology, creative direction, and ventures from Temara, Morocco.' },
    contact: { title: 'Contact NEXSUS | Discuss a Project or Opportunity', description: 'Contact NEXSUS to discuss a construction, technology, creative, or venture project and partnership opportunity.' },
  },
  fr: {
    home: { title: 'NEXSUS PROJECT SARL | Entreprise multidisciplinaire au Maroc', description: 'NEXSUS réunit projets, solutions technologiques, direction créative et développement business depuis Témara, Maroc.' },
    about: { title: 'À propos de NEXSUS | Quatre divisions complémentaires', description: 'Découvrez comment NEXSUS PROJECT SARL réunit projets, technologie, création et ventures depuis Témara, Maroc.' },
    contact: { title: 'Contact NEXSUS | Discuter d’un projet ou partenariat', description: 'Contactez NEXSUS pour discuter d’un projet de construction, technologie, création ou développement business.' },
  },
  ar: {
    home: { title: 'NEXSUS PROJECT SARL | شركة متعددة التخصصات في المغرب', description: 'تجمع NEXSUS بين المشاريع والحلول التقنية والتوجيه الإبداعي وتطوير الأعمال انطلاقاً من تمارة، المغرب.' },
    about: { title: 'عن NEXSUS | أربعة أقسام متكاملة', description: 'تعرف على كيفية جمع NEXSUS PROJECT SARL بين المشاريع والتقنية والإبداع وتطوير الأعمال.' },
    contact: { title: 'تواصل مع NEXSUS | ناقش مشروعاً أو شراكة', description: 'تواصل مع NEXSUS لمناقشة مشروع أو فرصة شراكة في البناء أو التقنية أو الإبداع أو تطوير الأعمال.' },
  },
};

const localizedPath = (route: string, language: Language) => {
  if (language === 'en') return route === '/' ? '/' : route;
  return route === '/' ? '/' + language : '/' + language + route;
};

const absoluteUrl = (path: string) => SITE_URL + (path === '/' ? '/' : path);

const standardAlternates = (route: string) => [
  ...(['en', 'fr', 'ar'] as Language[]).map((language) => ({
    hreflang: LANGUAGE_META[language].hreflang,
    href: absoluteUrl(localizedPath(route, language)),
  })),
  { hreflang: 'x-default', href: absoluteUrl(route) },
];

const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const schemaDate = (date: string) => date.includes('T') ? date : date + 'T00:00:00+00:00';

export const GLOBAL_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE_URL + '/#organization',
      name: LEGAL_NAME,
      alternateName: SITE_NAME,
      url: SITE_URL + '/',
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      logo: SITE_URL + '/images/nexsus-logo-og.jpeg',
      image: SITE_URL + '/images/nexsus-logo-og.jpeg',
      foundingDate: '2025',
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS_LINES[0],
        addressLocality: ADDRESS_LINES[1],
        addressCountry: 'MA',
      },
      sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      url: SITE_URL + '/',
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { '@id': SITE_URL + '/#organization' },
      inLanguage: ['en-MA', 'fr-MA', 'ar-MA'],
    },
  ],
};

export const getSeoMetadata = (route: string, language: Language = 'en'): SeoMetadata => {
  const cleanRoute = route === '/' ? '/' : route.replace(/\/+$/, '');
  const languageInfo = LANGUAGE_META[language];
  const coreKey = cleanRoute === '/' ? 'home' : cleanRoute === '/about' ? 'about' : cleanRoute === '/contact' ? 'contact' : null;

  if (cleanRoute in LEGAL_PAGE_SEO) {
    const page = LEGAL_PAGE_SEO[cleanRoute as keyof typeof LEGAL_PAGE_SEO];
    return {
      title: page.title,
      description: page.description,
      canonical: absoluteUrl(cleanRoute),
      image: DEFAULT_IMAGE,
      imageAlt: 'NEXSUS wordmark',
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: 'en-MA',
      alternates: [],
      structuredData: [breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: page.label, path: cleanRoute },
      ])],
    };
  }

  if (coreKey) {
    const page = CORE_PAGE_COPY[language][coreKey];
    const path = localizedPath(cleanRoute, language);
    const structuredData = cleanRoute === '/' ? [] : [breadcrumbSchema([
      { name: 'Home', path: localizedPath('/', language) },
      { name: coreKey === 'about' ? 'About' : 'Contact', path },
    ])];
    return {
      ...page,
      canonical: absoluteUrl(path),
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: languageInfo.html,
      alternates: standardAlternates(cleanRoute),
      structuredData,
    };
  }

  const divisionSlug = cleanRoute.slice(1) as keyof typeof DIVISION_SEO;
  if (divisionSlug in DIVISION_SEO) {
    const basePage = DIVISION_SEO[divisionSlug];
    const page = { ...basePage, ...DIVISION_LOCALIZED_SEO[language][divisionSlug] };
    const path = localizedPath(cleanRoute, language);
    return {
      title: page.title,
      description: page.description,
      canonical: absoluteUrl(path),
      image: SITE_URL + '/images/service-' + divisionSlug + '.png',
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: languageInfo.html,
      alternates: standardAlternates(cleanRoute),
      structuredData: [breadcrumbSchema([
        { name: 'Home', path: localizedPath('/', language) },
        { name: page.name, path },
      ])],
    };
  }

  if (cleanRoute === RABAT_WEB_ROUTE) {
    return {
      title: 'Création site web Rabat | NEXSUS Technology',
      description: 'NEXSUS Technology crée à Rabat des sites vitrines, boutiques en ligne et plateformes sur mesure, avec référencement local. Demandez un devis gratuit.',
      canonical: absoluteUrl(RABAT_WEB_ROUTE),
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: 'fr-MA',
      alternates: [],
      structuredData: [breadcrumbSchema([
        { name: 'Accueil', path: '/fr' },
        { name: 'NEXSUS Technology', path: '/fr/technology' },
        { name: RABAT_WEB_LABEL, path: RABAT_WEB_ROUTE },
      ])],
    };
  }

  const frenchService = getFrenchService(cleanRoute);
  if (frenchService) {
    const canonical = absoluteUrl(frenchService.path);
    const breadcrumbs = breadcrumbSchema([
      { name: 'Accueil', path: '/fr' },
      { name: 'NEXSUS Technology', path: '/fr/technology' },
      ...(frenchService.path === ACCOUNTANT_SEO_ROUTE ? [{ name: 'Agence SEO Rabat', path: RABAT_SEO_ROUTE }] : []),
      { name: frenchService.label, path: frenchService.path },
    ]);
    const structuredData: SeoMetadata['structuredData'] = [breadcrumbs];
    if (isTemaraService(frenchService.path)) {
      const serviceId = canonical + '#service';
      structuredData.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': canonical + '#webpage',
        url: canonical,
        name: frenchService.title,
        description: frenchService.description,
        inLanguage: 'fr-MA',
        mainEntity: { '@id': serviceId },
      }, {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': serviceId,
        name: frenchService.path === TEMARA_SEO_ROUTE ? 'Référencement naturel à Témara' : frenchService.label,
        description: frenchService.description,
        url: canonical,
        provider: { '@id': SITE_URL + '/#organization' },
        areaServed: { '@type': 'City', name: 'Témara' },
      });
    }
    return {
      title: frenchService.title,
      description: frenchService.description,
      canonical,
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: 'fr-MA',
      alternates: [],
      structuredData,
    };
  }

  if (cleanRoute === '/insights') {
    return {
      title: 'Insights | NEXSUS',
      description: 'Perspectives from NEXSUS across projects, technology, brand and creative direction, and venture development.',
      canonical: SITE_URL + '/insights',
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEXABLE_ROBOTS,
      language: 'en-MA',
      alternates: [],
      structuredData: [breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Insights', path: '/insights' },
      ])],
    };
  }

  const categoryMatch = cleanRoute.match(/^\/insights\/(projects|technology|brand-creative|ventures)$/);
  if (categoryMatch) {
    const category = getInsightCategory(categoryMatch[1])!;
    const hasPublishedArticles = getInsightsByCategory(category.slug).length > 0;
    return {
      title: category.seoTitle,
      description: category.seoDescription,
      canonical: SITE_URL + '/insights/' + category.slug,
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: hasPublishedArticles ? INDEXABLE_ROBOTS : 'noindex, follow',
      language: 'en-MA',
      alternates: [],
      structuredData: [breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Insights', path: '/insights' },
        { name: category.label, path: '/insights/' + category.slug },
      ])],
    };
  }

  const articleMatch = cleanRoute.match(/^\/(?:fr\/)?insights\/([^/]+)$/);
  const insight = articleMatch ? getInsight(articleMatch[1]) : undefined;
  if (insight && cleanRoute === getInsightPath(insight)) {
    const category = getInsightCategory(insight.primaryCategory)!;
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: insight.title,
      description: insight.seoDescription,
      image: [insight.ogImage],
      datePublished: schemaDate(insight.publishedAt),
      dateModified: schemaDate(insight.updatedAt),
      author: { '@type': 'Organization', name: insight.author, url: SITE_URL + '/insights' },
      publisher: { '@id': SITE_URL + '/#organization' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': insight.canonicalUrl },
      articleSection: category.label,
      inLanguage: insight.language ?? 'en-MA',
      keywords: insight.topics,
    };
    return {
      title: insight.seoTitle,
      description: insight.seoDescription,
      canonical: insight.canonicalUrl,
      image: insight.ogImage,
      imageAlt: insight.featuredImageAlt,
      type: 'article',
      robots: INDEXABLE_ROBOTS,
      language: insight.language ?? 'en-MA',
      alternates: [],
      structuredData: [
        articleSchema,
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: category.label, path: '/insights/' + category.slug },
          { name: insight.title, path: getInsightPath(insight) },
        ]),
      ],
    };
  }

  return {
    title: 'Page not found | NEXSUS',
    description: 'The requested page could not be found.',
    canonical: absoluteUrl(localizedPath(cleanRoute, language)),
    image: DEFAULT_IMAGE,
    type: 'website',
    robots: 'noindex, follow',
    language: languageInfo.html,
    alternates: [],
    structuredData: [],
  };
};

const setMeta = (selector: string, attribute: string, value: string) => {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) element.setAttribute(attribute, value);
};

export const applySeoMetadata = (metadata: SeoMetadata) => {
  document.title = metadata.title;
  document.documentElement.lang = metadata.language;
  setMeta('meta[name="description"]', 'content', metadata.description);
  setMeta('meta[name="robots"]', 'content', metadata.robots);
  setMeta('meta[property="og:title"]', 'content', metadata.title);
  setMeta('meta[property="og:description"]', 'content', metadata.description);
  setMeta('meta[property="og:type"]', 'content', metadata.type);
  setMeta('meta[property="og:url"]', 'content', metadata.canonical);
  setMeta('meta[property="og:image"]', 'content', metadata.image);
  setMeta('meta[property="og:image:alt"]', 'content', metadata.imageAlt || 'NEXSUS wordmark');
  setMeta('meta[property="og:locale"]', 'content', metadata.language.replace('-', '_'));
  setMeta('meta[name="twitter:title"]', 'content', metadata.title);
  setMeta('meta[name="twitter:description"]', 'content', metadata.description);
  setMeta('meta[name="twitter:image"]', 'content', metadata.image);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = metadata.canonical;

  document.querySelectorAll('link[data-seo-alternate]').forEach((element) => element.remove());
  metadata.alternates.forEach((alternate) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = alternate.hreflang;
    link.href = alternate.href;
    link.dataset.seoAlternate = 'true';
    document.head.appendChild(link);
  });

  const schema = document.querySelector<HTMLScriptElement>('#route-structured-data');
  if (schema) schema.textContent = JSON.stringify(metadata.structuredData);
};

export const INDEXABLE_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/ai-transparency',
  ...Object.keys(DIVISION_SEO).map((slug) => '/' + slug),
  RABAT_WEB_ROUTE,
  ...FRENCH_SERVICES.map((service) => service.path),
  '/insights',
  ...INSIGHT_CATEGORIES.map((category) => '/insights/' + category.slug),
  ...INSIGHTS.map(getInsightPath),
];

export const MULTILINGUAL_ROUTES = ['/', '/about', ...Object.keys(DIVISION_SEO).map((slug) => '/' + slug), '/contact'];

export const formatPublishedDate = (date: string, locale = 'en') => new Intl.DateTimeFormat(locale, {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date(date + 'T00:00:00Z'));

export const ORGANIZATION_SUMMARY = LEGAL_NAME + ', ' + ADDRESS_TEXT;

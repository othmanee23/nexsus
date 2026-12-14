import React, { Suspense, lazy, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DivisionsGrid } from './components/DivisionsGrid';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FAQSection } from './components/FAQSection';
import { ClientsSection } from './components/ClientsSection';
import type { DivisionSlug, InsightCategorySlug } from './insights';
import { LANGUAGES, Language } from './i18n';
import { getFrenchService, RABAT_WEB_ROUTE } from './serviceRoutes';

const ContactModal = lazy(() =>
  import('./components/ContactModal').then((module) => ({ default: module.ContactModal })),
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const DivisionPage = lazy(() =>
  import('./components/DivisionPage').then((module) => ({ default: module.DivisionPage })),
);
const RabatWebPage = lazy(() =>
  import('./components/RabatWebPage').then((module) => ({ default: module.RabatWebPage })),
);
export const loadFrenchServicePage = () =>
  import('./components/services/FrenchServicePage').then((module) => ({ default: module.FrenchServicePage }));
const LazyFrenchServicePage = lazy(loadFrenchServicePage);
const InsightsPage = lazy(() =>
  import('./components/InsightsPage').then((module) => ({ default: module.InsightsPage })),
);
const InsightArticlePage = lazy(() =>
  import('./components/InsightArticlePage').then((module) => ({
    default: module.InsightArticlePage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);
const LegalPage = lazy(() =>
  import('./components/LegalPage').then((module) => ({ default: module.LegalPage })),
);

type AppProps = {
  initialServicePage?: Awaited<ReturnType<typeof loadFrenchServicePage>>['default'];
};

export const App = ({ initialServicePage }: AppProps) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactDivision, setContactDivision] = useState<string>('group');
  const initialLanguage = (): Language => {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    if (pathname.startsWith('/fr') || getFrenchService(pathname)) return 'fr';
    if (pathname.startsWith('/ar')) return 'ar';
    return 'en';
  };
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const normalizePath = () => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    if (pathname.startsWith('/fr/insights/') || getFrenchService(pathname)) return pathname;
    const withoutLanguage = pathname.replace(/^\/(fr|ar)(?=\/|$)/, '') || '/';
    if (withoutLanguage === '/insight') return '/insights';
    if (withoutLanguage.startsWith('/insight/')) return withoutLanguage.replace('/insight/', '/insights/');
    return withoutLanguage;
  };
  const [route, setRoute] = useState<string>(normalizePath);
  const hasMounted = React.useRef(false);
  const dir = LANGUAGES.find((item) => item.code === language)?.dir || 'ltr';

  const pathForLanguage = (path: string, targetLanguage = language) => {
    const cleanPath = path === '/' ? '' : path.replace(/^\/?/, '/');
    if (
      cleanPath.startsWith('/insights')
      || cleanPath.startsWith('/fr/insights/')
      || cleanPath === RABAT_WEB_ROUTE
      || getFrenchService(cleanPath)
      || ['/privacy', '/terms', '/ai-transparency', '/sitemap'].includes(cleanPath)
    ) return cleanPath;
    return targetLanguage === 'en' ? cleanPath || '/' : `/${targetLanguage}${cleanPath || ''}`;
  };

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.history.replaceState({}, '', pathForLanguage(route, nextLanguage));
  };

  const handleOpenContact = (divisionId = 'group') => {
    setContactDivision(divisionId);
    setContactOpen(true);
  };

  const handleRouteNavigate = (path: string) => {
    const nextRoute = path === '/' ? '/' : path.replace(/\/+$/, '');
    setRoute(nextRoute);
    window.history.pushState({}, '', pathForLanguage(nextRoute));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionNavigate = (sectionId: string) => {
    if (route !== '/') {
      setRoute('/');
      window.history.pushState({}, '', pathForLanguage('/'));
      window.setTimeout(() => handleSectionNavigate(sectionId), 40);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  React.useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath());
      setLanguageState(initialLanguage());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  React.useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    let active = true;
    void import('./seo').then(({ applySeoMetadata, getSeoMetadata }) => {
      if (active) applySeoMetadata(getSeoMetadata(route, language));
    });
    return () => {
      active = false;
    };
  }, [route, language]);

  React.useEffect(() => {
    const pathname = window.location.pathname;
    if (!pathname.includes('/insight')) return;
    const canonicalPath = pathname.replace(/\/insight(?=\/|$)/, '/insights');
    window.history.replaceState({}, '', canonicalPath);
  }, []);

  const categoryMatch = route.match(/^\/insights\/(projects|technology|brand-creative|ventures)$/);
  const articleMatch = route.match(/^\/(?:fr\/)?insights\/([^/]+)$/);
  const divisionMatch = route.match(/^\/(projects|technology|amaris|ventures)$/);
  const articleSlug = articleMatch && !categoryMatch ? articleMatch[1] : undefined;
  const categorySlug = categoryMatch ? (categoryMatch[1] as InsightCategorySlug) : undefined;
  const legalMatch = route.match(/^\/(privacy|terms|ai-transparency)$/);
  const frenchService = getFrenchService(route);
  const FrenchServicePage = initialServicePage ?? LazyFrenchServicePage;
  const page =
    route === '/about' ? (
      <main className="flex-1 w-full flex flex-col">
        <AboutSection onOpenContact={() => handleOpenContact('group')} language={language} />
        <FAQSection
          onOpenContact={() => handleRouteNavigate('/contact')}
          onSelectDivision={(id) => handleRouteNavigate(`/${id}`)}
          onRouteNavigate={handleRouteNavigate}
          language={language}
        />
      </main>
    ) : route === '/contact' ? (
      <ContactPage language={language} />
    ) : route === RABAT_WEB_ROUTE ? (
      <RabatWebPage />
    ) : frenchService ? (
      <FrenchServicePage service={frenchService} />
    ) : divisionMatch ? (
      <DivisionPage
        slug={divisionMatch[1] as DivisionSlug}
        language={language}
        onNavigate={handleRouteNavigate}
      />
    ) : route === '/insights' ? (
      <InsightsPage onNavigate={handleRouteNavigate} language={language} />
    ) : categorySlug ? (
      <InsightsPage
        onNavigate={handleRouteNavigate}
        language={language}
        categorySlug={categorySlug}
      />
    ) : articleSlug ? (
      <InsightArticlePage slug={articleSlug} route={route} onNavigate={handleRouteNavigate} />
    ) : legalMatch ? (
      <LegalPage slug={legalMatch[1] as 'privacy' | 'terms' | 'ai-transparency'} />
    ) : route === '/' ? (
      <main className="flex-1 w-full flex flex-col">
        <Hero
          onOpenContact={() => handleRouteNavigate('/contact')}
          onSelectDivision={(id) => handleSectionNavigate(`division-${id}`)}
          language={language}
        />

        <DivisionsGrid
          onOpenContact={handleOpenContact}
          onRouteNavigate={handleRouteNavigate}
          language={language}
        />

        <FAQSection
          onOpenContact={() => handleRouteNavigate('/contact')}
          onSelectDivision={(id) => handleRouteNavigate(`/${id}`)}
          onRouteNavigate={handleRouteNavigate}
          language={language}
        />

        <ClientsSection language={language} />
      </main>
    ) : (
      <NotFoundPage onNavigate={handleRouteNavigate} />
    );

  return (
    <div
      dir={dir}
      lang={language === 'ar' ? 'ar-MA' : language === 'fr' ? 'fr-MA' : 'en-MA'}
      className="min-h-screen w-full bg-white text-black selection:bg-black selection:text-white flex flex-col justify-between"
    >
      {/* Top Header */}
      <Header
        onNavigate={handleSectionNavigate}
        onRouteNavigate={handleRouteNavigate}
        language={language}
        onLanguageChange={setLanguage}
      />

      <Suspense fallback={null}>{page}</Suspense>

      {/* Minimal Footer */}
      <Footer
        onNavigate={handleRouteNavigate}
        onOpenContact={() => handleRouteNavigate('/contact')}
        onSelectDivision={(id) => handleOpenContact(id)}
        language={language}
      />

      {/* Interactive Contact Modal */}
      {contactOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={contactOpen}
            onClose={() => setContactOpen(false)}
            preselectedDivision={contactDivision}
            language={language}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;

import { ACCOUNTANT_SEO_ROUTE, isTemaraService, MOROCCO_CRM_ROUTE, RABAT_SEO_ROUTE, TEMARA_SEO_ROUTE, TEMARA_WEB_ROUTE, type FRENCH_SERVICES } from '../../serviceRoutes';
import { AccountantSeoContent } from './AccountantSeoContent';
import { MoroccoCrmContent } from './MoroccoCrmContent';
import { RabatSeoContent } from './RabatSeoContent';
import { TemaraSeoContent } from './TemaraSeoContent';
import { TemaraWebContent } from './TemaraWebContent';

const serviceContents = {
  [RABAT_SEO_ROUTE]: RabatSeoContent,
  [TEMARA_SEO_ROUTE]: TemaraSeoContent,
  [TEMARA_WEB_ROUTE]: TemaraWebContent,
  [ACCOUNTANT_SEO_ROUTE]: AccountantSeoContent,
  [MOROCCO_CRM_ROUTE]: MoroccoCrmContent,
};

export function FrenchServicePage({ service, prerender = false }: { service: typeof FRENCH_SERVICES[number]; prerender?: boolean }) {
  const Content = serviceContents[service.path];
  return (
    <main className={'rabat-web-page french-service-page' + (isTemaraService(service.path) ? ' temara-service-page' : '')} lang="fr-MA" dir="ltr">
      <nav className="container breadcrumb" aria-label="Fil d’Ariane">
        <ol>
          <li><a href="/fr">Accueil</a></li>
          <li><a href="/fr/technology">NEXSUS Technology</a></li>
          {service.path === ACCOUNTANT_SEO_ROUTE && <li><a href={RABAT_SEO_ROUTE}>Agence SEO Rabat</a></li>}
          <li aria-current="page">{service.label}</li>
        </ol>
      </nav>
      <Content prerender={prerender} />
    </main>
  );
}

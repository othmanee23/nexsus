export const RABAT_WEB_ROUTE = '/technology/creation-siteweb-rabat';
export const RABAT_WEB_LABEL = 'Création site web Rabat';
export const TEMARA_WEB_ROUTE = '/technology/creation-siteweb-temara';

export const RABAT_SEO_ROUTE = '/fr/technology/agence-seo-rabat';
export const TEMARA_SEO_ROUTE = '/fr/technology/agence-seo-temara';
export const ACCOUNTANT_SEO_ROUTE = '/fr/technology/agence-seo-expert-comptable-rabat';
export const MOROCCO_CRM_ROUTE = '/fr/technology/crm-maroc';

export const FRENCH_SERVICES = [
  {
    path: TEMARA_WEB_ROUTE,
    label: 'Création de site web à Témara',
    title: 'Création site web Témara | NEXSUS Technology',
    description: 'NEXSUS Technology, agence web à Témara, crée des sites vitrines, boutiques en ligne et plateformes sur mesure. Demandez votre devis gratuit.',
  },
  {
    path: RABAT_SEO_ROUTE,
    label: 'Agence SEO Rabat',
    title: 'Agence SEO Rabat | Référencement naturel et local | NEXSUS',
    description: 'Améliorez votre visibilité à Rabat avec NEXSUS Technology. Audit SEO, référencement local, contenus et suivi des performances.',
  },
  {
    path: TEMARA_SEO_ROUTE,
    label: 'Agence SEO à Témara',
    title: 'Agence SEO Témara | Référencement naturel | NEXSUS',
    description: "NEXSUS, agence SEO à Témara, accompagne votre entreprise avec l'audit SEO, le référencement local et l'optimisation technique de votre site web.",
  },
  {
    path: ACCOUNTANT_SEO_ROUTE,
    label: 'SEO pour les experts-comptables à Rabat',
    title: 'Agence SEO pour les experts-comptables à Rabat | NEXSUS',
    description: 'Développez la visibilité de votre cabinet à Rabat avec un audit SEO, le référencement local et des pages de services optimisées.',
  },
  {
    path: MOROCCO_CRM_ROUTE,
    label: 'CRM Maroc',
    title: 'CRM Maroc | Intégration, WhatsApp et sur mesure | NEXSUS',
    description: 'Structurez vos ventes avec NEXSUS Technology. Intégration CRM, connexion WhatsApp Business, migration des données et développement sur mesure au Maroc.',
  },
] as const;

export const getFrenchService = (path: string) => FRENCH_SERVICES.find((service) => service.path === path);

export const isTemaraService = (path: string) => path === TEMARA_SEO_ROUTE || path === TEMARA_WEB_ROUTE;

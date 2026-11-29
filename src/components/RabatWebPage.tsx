import './RabatWebPage.css';
import { ContactForm } from './ContactForm';

export function RabatWebPage() {
  return (
    <main className="rabat-web-page" lang="fr-MA" dir="ltr">
      <nav className="container breadcrumb" aria-label="Fil d’Ariane">
        <ol>
          <li><a href="/fr">Accueil</a></li>
          <li><a href="/fr/technology">NEXSUS Technology</a></li>
          <li aria-current="page">Création site web Rabat</li>
        </ol>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <p className="eyebrow">NEXSUS Technology · Agence web à Rabat</p>
          <h1>Création site web Rabat, <span className="serif">pensée pour votre croissance.</span></h1>
          <p className="lead">
            NEXSUS accompagne les entreprises, commerces et institutions dans leur projet de création site web Rabat :
            des sites vitrines, boutiques en ligne et plateformes sur mesure, rapides, sécurisés, optimisés pour Google
            et construits autour de la façon dont votre activité fonctionne vraiment.
          </p>
          <div className="hero-actions">
            <a href="#demander-un-devis" className="btn btn-dark">Demander un devis gratuit →</a>
            <a href="#services" className="btn btn-light">Voir nos offres</a>
          </div>
          <div className="hero-facts">
            <div><strong>100 % sur mesure</strong><span>Aucun template revendu</span></div>
            <div><strong>FR · AR · EN</strong><span>Sites multilingues natifs</span></div>
            <div><strong>SEO inclus</strong><span>Dès la mise en ligne</span></div>
            <div><strong>48 h</strong><span>Devis création site web Rabat</span></div>
          </div>
        </div>
      </section>

      <section id="demander-un-devis" aria-labelledby="rabat-contact-heading">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 id="rabat-contact-heading" className="mb-8">Demander un devis gratuit</h2>
            <ContactForm language="fr" initialDivision="technology" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Pourquoi un site web <span className="serif">professionnel</span> à Rabat ?</h2>
            <p>Vos clients vous cherchent d'abord sur Google, et une création site web Rabat soignée vous rend visible. Votre site est souvent leur premier contact avec votre marque.</p>
          </div>
          <div className="prose">
            <p>
              À Rabat, capitale administrative et pôle économique en pleine transformation, la concurrence se joue de plus en plus
              en ligne. Qu'il s'agisse d'un cabinet à Agdal, d'un restaurant à Hassan, d'une clinique à Hay Riad ou d'une PME
              industrielle à Temara, un site professionnel n'est plus un simple « plus » : c'est un outil commercial qui travaille
              pour vous jour et nuit.
            </p>
            <p>
              Une <strong>création site web Rabat</strong> réussie ne se limite pas à un joli design. Elle doit charger vite sur
              mobile, inspirer confiance, expliquer clairement votre offre et transformer les visiteurs en demandes de devis,
              en appels ou en ventes. Elle doit aussi être bien référencée pour apparaître lorsque vos futurs clients tapent
              « création site web Rabat » ou le nom de votre métier suivi de votre ville.
            </p>
            <p>
              Chez NEXSUS, nous abordons chaque projet de création site web Rabat comme un projet d'entreprise : nous
              commençons par comprendre vos objectifs, vos clients et vos processus, puis nous concevons une solution qui
              s'intègre à vos outils existants (CRM, ERP, paiement, WhatsApp Business, prise de rendez-vous) au lieu
              d'ajouter un outil isolé de plus.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="container">
          <div className="section-head">
            <h2>Nos offres de création site web Rabat</h2>
            <p>Du site vitrine à la plateforme métier, nous choisissons la technologie selon votre besoin, pas l'inverse.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <span className="num">01</span>
              <h3>Site vitrine professionnel</h3>
              <p>Notre offre de création site web Rabat la plus demandée : présentez votre entreprise, vos services et vos réalisations avec un site clair, élégant et facile à mettre à jour. Idéal pour les cabinets, artisans, PME et professions libérales.</p>
            </article>
            <article className="card">
              <span className="num">02</span>
              <h3>Site e-commerce</h3>
              <p>Une création site web Rabat orientée vente pour commercialiser vos produits au Maroc et à l'international : catalogue, paiement CMI ou à la livraison, gestion des stocks, suivi des commandes et intégration avec vos transporteurs.</p>
            </article>
            <article className="card">
              <span className="num">03</span>
              <h3>Plateforme web sur mesure</h3>
              <p>Espaces clients, portails B2B, outils de réservation ou applications métier : nous développons des plateformes adaptées à vos processus internes.</p>
            </article>
            <article className="card">
              <span className="num">04</span>
              <h3>Refonte de site existant</h3>
              <p>Votre site est lent, vieillissant ou invisible sur Google ? Notre service de refonte et de création site web Rabat le modernise en préservant votre référencement grâce à un plan de redirections maîtrisé.</p>
            </article>
            <article className="card">
              <span className="num">05</span>
              <h3>Landing pages &amp; campagnes</h3>
              <p>Des pages d'atterrissage rapides et orientées conversion pour vos campagnes Google Ads, Meta ou vos lancements de produits.</p>
            </article>
            <article className="card">
              <span className="num">06</span>
              <h3>SEO local &amp; maintenance</h3>
              <p>Référencement naturel, fiche Google Business Profile, hébergement, sauvegardes, mises à jour de sécurité et évolutions continues après la mise en ligne.</p>
            </article>
          </div>
        </div>
      </section>

      {/* METHODE */}
      <section id="methode">
        <div className="container">
          <div className="section-head">
            <h2>Notre méthode, <span className="serif">étape par étape</span></h2>
            <p>Un processus transparent pour que votre création site web Rabat soit livrée dans les délais, sans mauvaise surprise.</p>
          </div>
          <ol className="steps">
            <li>
              <h3>Découverte &amp; cadrage</h3>
              <p>Premier rendez-vous de création site web Rabat : échange sur vos objectifs, votre cible, vos concurrents et vos contraintes. Nous définissons ensemble le périmètre, le budget et le planning.</p>
            </li>
            <li>
              <h3>Architecture &amp; stratégie SEO</h3>
              <p>Arborescence, recherche de mots-clés locaux (comme « création site web Rabat » pour notre propre site), parcours utilisateur et plan de contenu, pour que chaque page ait un rôle précis.</p>
            </li>
            <li>
              <h3>Design UX/UI</h3>
              <p>Maquettes sur mesure, fidèles à votre identité, pensées mobile d'abord et validées avec vous avant tout développement.</p>
            </li>
            <li>
              <h3>Développement</h3>
              <p>Code propre, performant et sécurisé, intégrations avec vos outils, espace d'administration simple pour gérer vos contenus.</p>
            </li>
            <li>
              <h3>Tests &amp; mise en ligne</h3>
              <p>Tests sur navigateurs et appareils, contrôle de vitesse, configuration du nom de domaine, du SSL, d'Analytics et de la Search Console.</p>
            </li>
            <li>
              <h3>Suivi &amp; croissance</h3>
              <p>Après la création site web Rabat : formation de vos équipes, maintenance, rapports de performance et améliorations continues basées sur les données réelles.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* INCLUS */}
      <section className="dark">
        <div className="container">
          <div className="section-head">
            <h2>Ce qui est inclus dans chaque <span className="serif">création site web Rabat</span></h2>
            <p>Des standards professionnels, quelle que soit la taille de votre projet de création site web Rabat.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <span className="num">→</span>
              <h3>Performance</h3>
              <p>Pages légères, images optimisées et hébergement rapide pour de bons scores Core Web Vitals et une expérience fluide sur la 4G.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Responsive design</h3>
              <p>Un affichage impeccable sur smartphone, tablette et ordinateur, car la majorité de vos visiteurs arrivent depuis leur mobile.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Référencement de base</h3>
              <p>Balises title et meta, structure Hn, données structurées Schema.org, sitemap XML, URL propres et maillage interne.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Sécurité</h3>
              <p>Certificat SSL, protection des formulaires, sauvegardes régulières et bonnes pratiques de protection des données personnelles.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Multilingue</h3>
              <p>Français, arabe (lecture de droite à gauche) et anglais, avec des URL dédiées et des balises hreflang correctement configurées.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Autonomie</h3>
              <p>Un back-office simple et une formation pour modifier vos textes, photos, produits ou articles sans dépendre d'un développeur.</p>
            </article>
          </div>
        </div>
      </section>

      {/* SEO LOCAL */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Être trouvé sur Google <span className="serif">à Rabat</span></h2>
            <p>Le référencement local est au cœur de notre approche de création site web Rabat.</p>
          </div>
          <div className="prose">
            <p>
              Un site invisible ne rapporte rien. C'est pourquoi chaque projet de création site web Rabat que nous menons intègre
              une stratégie de <strong>référencement local</strong> : pages optimisées pour vos services et vos quartiers,
              fiche Google Business Profile complète, cohérence de vos coordonnées sur les annuaires et contenus qui répondent
              aux vraies questions de vos clients.
            </p>
            <p>
              Notre objectif est simple : que votre entreprise apparaisse lorsqu'un prospect recherche votre service à Rabat,
              Salé ou Temara, que ce soit dans les résultats classiques ou sur Google Maps. Une création site web Rabat bien
              pensée pose ces fondations dès le premier jour, au lieu de corriger le tir des mois plus tard.
            </p>
          </div>
          <div className="tags" aria-label="Zones desservies">
            <span className="tag">Agdal</span>
            <span className="tag">Hay Riad</span>
            <span className="tag">Souissi</span>
            <span className="tag">Hassan</span>
            <span className="tag">Océan</span>
            <span className="tag">Diour Jamaa</span>
            <span className="tag">Yacoub El Mansour</span>
            <span className="tag">Temara</span>
            <span className="tag">Harhoura</span>
            <span className="tag">Salé</span>
            <span className="tag">Kénitra</span>
          </div>
        </div>
      </section>

      {/* SECTEURS + TECHNO */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Secteurs &amp; <span className="serif">technologies</span></h2>
            <p>Une création site web Rabat adaptée à des métiers très différents.</p>
          </div>
          <div className="grid grid-2">
            <article className="card">
              <h3>Secteurs accompagnés</h3>
              <p>Nous adaptons chaque création site web Rabat aux codes et aux attentes de votre secteur :</p>
              <ul>
                <li>Santé : cliniques, cabinets médicaux et dentaires</li>
                <li>Immobilier, promotion et architecture</li>
                <li>Restauration, hôtellerie et tourisme</li>
                <li>Commerce de détail et marques e-commerce</li>
                <li>Services B2B, conseil, avocats et experts-comptables</li>
                <li>Éducation, formation et associations</li>
              </ul>
            </article>
            <article className="card">
              <h3>Technologies utilisées</h3>
              <p>Nous choisissons la stack la plus adaptée à votre projet, à votre budget et à votre équipe :</p>
              <ul>
                <li>React, Next.js et Vite pour les sites rapides et modernes</li>
                <li>WordPress ou CMS headless pour l'autonomie éditoriale</li>
                <li>Shopify, WooCommerce ou solution e-commerce sur mesure</li>
                <li>Node.js, API et automatisations pour les intégrations</li>
                <li>Hébergement cloud et CDN Cloudflare</li>
                <li>Google Analytics 4, Search Console et Tag Manager</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* POURQUOI NEXSUS */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Pourquoi choisir <span className="serif">NEXSUS</span> ?</h2>
            <p>Une agence locale, une approche d'ingénieur, un interlocuteur unique.</p>
          </div>
          <ul className="checklist">
            <li><strong>Une équipe proche de vous :</strong> basés à Temara, nous nous déplaçons pour chaque atelier de création site web Rabat.</li>
            <li><strong>Du sur-mesure réel :</strong> chaque création site web Rabat est conçue pour votre marque, jamais copiée d'un modèle générique.</li>
            <li><strong>Une vision business :</strong> nous mesurons le succès en demandes, ventes et rendez-vous, pas en pages.</li>
            <li><strong>Au-delà du site :</strong> automatisation, données et intégrations grâce à l'expertise NEXSUS Technology.</li>
            <li><strong>Transparence :</strong> devis détaillé, planning clair et points d'avancement réguliers.</li>
            <li><strong>Propriété totale :</strong> votre nom de domaine, vos contenus et votre code vous appartiennent.</li>
          </ul>
        </div>
      </section>

      {/* TARIFS */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Quel budget pour une <span className="serif">création site web Rabat</span> ?</h2>
            <p>Un devis de création site web Rabat gratuit, précis et sans engagement.</p>
          </div>
          <div className="prose">
            <p>
              Le prix d'une création site web Rabat dépend de plusieurs facteurs : le type de site (vitrine, e-commerce ou
              plateforme), le nombre de pages, le nombre de langues, la rédaction des contenus, les fonctionnalités spécifiques
              (réservation, paiement en ligne, espace client) et les intégrations avec vos outils.
            </p>
            <p>
              Plutôt que d'imposer des forfaits rigides, nous construisons une proposition adaptée à votre besoin réel, avec la
              possibilité de lancer une première version rapidement puis de la faire évoluer. Décrivez-nous votre projet de
              création site web Rabat et recevez votre devis détaillé sous 48 heures.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Questions <span className="serif">fréquentes</span></h2>
            <p>Tout ce qu'il faut savoir avant de lancer votre projet.</p>
          </div>
          <div className="faq">
            <details open>
              <summary>Combien coûte une création site web Rabat ?</summary>
              <p>Le prix dépend du type de site, du nombre de pages, des langues, des fonctionnalités et des intégrations. Un site vitrine simple coûte bien moins qu'une boutique e-commerce ou une plateforme métier. Nous fournissons un devis gratuit et détaillé après un premier échange sur votre projet.</p>
            </details>
            <details>
              <summary>Quel est le prix d'une création site web Rabat pour un site vitrine ?</summary>
              <p>Pour un site vitrine de 5 à 10 pages, comptez à partir de [XXXX] MAD HT. Ce prix comprend le design sur mesure, la version mobile, l'optimisation SEO de base, le formulaire de contact et la mise en ligne. Le tarif final de votre création site web Rabat varie selon le nombre de pages, de langues et la rédaction des contenus.</p>
            </details>
            <details>
              <summary>Quel budget prévoir pour un site e-commerce à Rabat ?</summary>
              <p>Une boutique en ligne démarre à partir de [XXXX] MAD HT. Le prix dépend du nombre de produits, du paiement en ligne (CMI, carte bancaire, paiement à la livraison), de la gestion des stocks et des intégrations avec vos transporteurs ou votre logiciel de gestion. Une plateforme sur mesure fait l'objet d'un devis de création site web Rabat spécifique.</p>
            </details>
            <details>
              <summary>Que comprend le prix d'une création site web Rabat ?</summary>
              <p>Chaque devis détaille clairement ce qui est inclus : cadrage, maquettes, développement, intégration des contenus, optimisation SEO, tests, mise en ligne et formation à l'administration. Le nom de domaine, l'hébergement et la maintenance sont indiqués à part ou inclus selon la formule choisie, pour que vous sachiez exactement ce que vous payez.</p>
            </details>
            <details>
              <summary>Y a-t-il des frais après la mise en ligne ?</summary>
              <p>Les seuls frais récurrents sont le renouvellement annuel du nom de domaine et l'hébergement. La maintenance (mises à jour, sauvegardes, sécurité, petites évolutions) est proposée en option sous forme de forfait mensuel ou annuel. Aucun frais caché : tout est précisé dans le devis de votre création site web Rabat.</p>
            </details>
            <details>
              <summary>Le devis est-il gratuit et sans engagement ?</summary>
              <p>Oui. Après un premier échange sur vos besoins, nous vous envoyons sous 48 heures un devis de création site web Rabat gratuit, détaillé et sans engagement, avec le planning et les options possibles.</p>
            </details>
            <details>
              <summary>Quel est le délai pour une création site web Rabat ?</summary>
              <p>Comptez généralement 2 à 4 semaines pour un site vitrine, 4 à 8 semaines pour un site e-commerce et davantage pour une plateforme sur mesure. Le planning exact est fixé dès le cadrage et dépend aussi de la disponibilité des contenus.</p>
            </details>
            <details>
              <summary>Mon site sera-t-il bien référencé sur Google ?</summary>
              <p>Chaque site est livré avec des bases SEO solides : structure Hn, balises, données structurées, vitesse, version mobile, plan de site et fiche Google Business Profile. Le positionnement dépend ensuite de la concurrence et du travail de contenu, que nous pouvons prendre en charge.</p>
            </details>
            <details>
              <summary>Pouvez-vous créer un site en français, en arabe et en anglais ?</summary>
              <p>Oui. Nous concevons des sites multilingues avec une vraie prise en charge de l'arabe (lecture de droite à gauche), des URL dédiées par langue et des balises hreflang pour le référencement.</p>
            </details>
            <details>
              <summary>Pourrai-je modifier mon site moi-même ?</summary>
              <p>Oui. Selon le projet, nous intégrons un espace d'administration simple pour modifier textes, images, produits ou articles, et nous vous formons à son utilisation lors de la mise en ligne.</p>
            </details>
            <details>
              <summary>Travaillez-vous uniquement avec des entreprises de Rabat ?</summary>
              <p>Nous sommes basés à Temara et accompagnons en priorité les entreprises de Rabat, Salé, Temara et Kénitra, mais nous travaillons aussi à distance avec des clients partout au Maroc et à l'étranger.</p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="dark cta">
        <div className="container">
          <p className="eyebrow">Parlons de votre projet</p>
          <h2>Prêt à lancer votre <span className="serif">création site web Rabat</span> ?</h2>
          <p className="muted">
            Présentez-nous votre activité et vos objectifs. Nous revenons vers vous avec des recommandations concrètes pour votre création site web Rabat
            et un devis gratuit sous 48 heures.
          </p>
          <div className="hero-actions">
            <a href="mailto:contact@nexsus.ma?subject=Devis%20cr%C3%A9ation%20site%20web%20Rabat" className="btn btn-white">contact@nexsus.ma</a>
            <a href="https://wa.me/212708019109" className="btn btn-light">WhatsApp : +212 708 019 109</a>
          </div>
        </div>
      </section>
    </main>
  );
}

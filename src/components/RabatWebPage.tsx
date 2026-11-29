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
            <div><strong>FR · AR · EN</strong><span>Options multilingues</span></div>
            <div><strong>SEO technique</strong><span>Les bases incluses</span></div>
            <div><strong>2 jours ouvrés</strong><span>Premier retour</span></div>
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
            <p>
              Votre entreprise utilise déjà Instagram ou WhatsApp pour communiquer avec ses clients ? Un site internet professionnel
              peut compléter ces canaux en structurant votre offre, en renforçant votre visibilité sur Google et en facilitant les demandes commerciales.{' '}
              <a className="underline underline-offset-4" href="/fr/insights/pourquoi-site-web-entreprise-instagram">
                Découvrez pourquoi une entreprise a intérêt à disposer de son propre site web, même lorsqu'elle bénéficie déjà d'une présence active sur les réseaux sociaux.
              </a>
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
            <p>
              Un site vitrine peut constituer un véritable outil de développement commercial lorsqu'il associe présentation
              de l'entreprise, référencement naturel et génération de prospects.{' '}
              <a className="underline underline-offset-4" href="/fr/insights/creation-site-vitrine-maroc">
                Découvrez comment évaluer les avantages et la rentabilité d'un site vitrine professionnel au Maroc.
              </a>
            </p>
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
              <p>
                Votre entreprise dispose déjà d'un site internet, mais celui-ci ne répond plus à vos objectifs commerciaux ?
                Notre guide consacré à la{' '}
                <a className="underline underline-offset-4" href="/fr/insights/refonte-site-internet-maroc">refonte de sites web</a>{' '}
                explique comment identifier les limitations de votre plateforme et choisir entre une optimisation ciblée et une reconstruction complète.
              </p>
            </article>
            <article className="card">
              <span className="num">05</span>
              <h3>Landing pages &amp; campagnes</h3>
              <p>Des pages d'atterrissage rapides et orientées conversion pour vos campagnes Google Ads, Meta ou vos lancements de produits.</p>
            </article>
            <article className="card">
              <span className="num">06</span>
              <h3>SEO local &amp; maintenance</h3>
              <p>Selon vos besoins, le devis peut inclure le référencement local, la gestion de votre fiche Google Business Profile, l’hébergement, les sauvegardes et la maintenance.</p>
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
              <p>Après la mise en ligne, le devis peut prévoir la formation de vos équipes, la maintenance et le suivi des performances.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* INCLUS */}
      <section className="dark">
        <div className="container">
          <div className="section-head">
            <h2>Les bases du projet et les <span className="serif">options sur devis</span></h2>
            <p>Le cadrage, le design adapté aux mobiles, le développement, les bases du référencement technique, les tests et la mise en ligne sont inclus dans chaque projet.</p>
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
              <p>Certificat SSL, protection des formulaires et bonnes pratiques de protection des données personnelles. Le devis précise les modalités de sauvegarde.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Multilingue</h3>
              <p>Selon les langues retenues au devis, votre site peut être proposé en français, en arabe (de droite à gauche) et en anglais, avec des URL dédiées et les balises hreflang adaptées.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Autonomie</h3>
              <p>Le devis peut inclure un back-office et une formation pour vous permettre de modifier vos textes, photos, produits ou articles.</p>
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
              Chaque projet comprend les bases du référencement technique. Selon vos objectifs, le devis peut aussi prévoir une stratégie
              de <strong>référencement local</strong>, avec des pages adaptées à vos services et quartiers, la gestion de votre fiche Google
              Business Profile et la mise à jour de vos coordonnées dans les annuaires.
            </p>
            <p>
              Notre objectif est simple : que votre entreprise apparaisse lorsqu'un prospect recherche votre service à Rabat,
              Salé ou Temara, que ce soit dans les résultats classiques ou sur Google Maps. Une création site web Rabat bien
              pensée pose ces fondations dès le premier jour, au lieu de corriger le tir des mois plus tard.
            </p>
            <p>
              Votre entreprise dispose déjà d'un site internet, mais celui-ci reste difficile à trouver sur Google ? Découvrez les{' '}
              <a className="underline underline-offset-4" href="/fr/insights/pourquoi-site-web-napparait-pas-sur-google">
                principales causes d'un manque de visibilité
              </a>{' '}
              et les solutions permettant d'améliorer son référencement naturel.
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
            <li><strong>Droits et licences :</strong> le nom de domaine est enregistré à votre nom. Les droits sur les livrables et les licences tierces sont précisés dans le devis.</li>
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
              possibilité de lancer une première version puis de la faire évoluer. Décrivez-nous votre projet. Nous vous répondons
              sous deux jours ouvrés pour faire le point sur vos besoins.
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
              <p>Un site vitrine de 5 à 10 pages fait l’objet d’un devis gratuit et sans engagement. Le budget dépend du nombre de pages, des langues, des contenus à préparer et des fonctionnalités souhaitées.</p>
            </details>
            <details>
              <summary>Quel budget prévoir pour un site e-commerce à Rabat ?</summary>
              <p>Le prix d’une boutique en ligne est établi sur devis. Il dépend notamment de la taille du catalogue, des modes de paiement et de livraison, ainsi que des intégrations nécessaires, par exemple avec votre outil de gestion des stocks.</p>
            </details>
            <details>
              <summary>Que comprend le prix d'une création site web Rabat ?</summary>
              <p>Chaque projet comprend le cadrage, le design adapté aux mobiles, le développement, les bases du référencement technique, les tests et la mise en ligne. Le devis précise les options selon le projet, comme la rédaction, les langues supplémentaires, la fiche Google Business Profile, le back-office et la formation, ainsi que l’hébergement, les sauvegardes et la maintenance. Le nom de domaine est enregistré à votre nom. Les droits sur les livrables et les licences tierces sont précisés dans le devis.</p>
            </details>
            <details>
              <summary>Y a-t-il des frais après la mise en ligne ?</summary>
              <p>Le devis précise les frais récurrents applicables à votre projet, comme le renouvellement du nom de domaine, l’hébergement, les licences tierces et la maintenance si vous choisissez cette option.</p>
            </details>
            <details>
              <summary>Le devis est-il gratuit et sans engagement ?</summary>
              <p>Oui. Nous vous répondons sous deux jours ouvrés pour faire le point sur votre projet. Après ce premier échange, nous vous transmettons un devis détaillé, gratuit et sans engagement.</p>
            </details>
            <details>
              <summary>Quel est le délai pour une création site web Rabat ?</summary>
              <p>À titre indicatif, prévoyez 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique en ligne, à compter de la validation du périmètre et de la réception des contenus nécessaires. Le planning d’une plateforme sur mesure est défini au cadrage.</p>
            </details>
            <details>
              <summary>Mon site sera-t-il bien référencé sur Google ?</summary>
              <p>Chaque site comprend les bases du référencement technique, comme la structure des titres, les balises, la performance et le sitemap. Le référencement local et la fiche Google Business Profile peuvent être prévus au devis. Le positionnement dépend aussi des contenus et de la concurrence.</p>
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
            Présentez-nous votre activité et vos objectifs. Nous vous répondons sous deux jours ouvrés pour faire le point sur votre projet,
            puis nous vous transmettons un devis gratuit et sans engagement après ce premier échange.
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

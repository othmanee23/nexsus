import { ServiceContact } from './ServiceContact';

export function MoroccoCrmContent() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <p className="eyebrow">NEXSUS Technology · Logiciel de gestion client</p>
          <h1>CRM Maroc, <span className="serif">construit autour de votre façon de vendre.</span></h1>
          <p className="lead">
            NEXSUS conçoit, intègre et automatise des solutions CRM Maroc pour les PME, les réseaux commerciaux et les grandes
            entreprises. Centralisez vos clients, suivez chaque opportunité, automatisez vos relances et connectez votre CRM
            à WhatsApp, à votre site web et à vos outils de facturation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-dark">Demander une démo →</a>
            <a href="#tarifs" className="btn btn-light">Voir les tarifs</a>
          </div>
          <div className="hero-facts">
            <div><strong>Sur mesure</strong><span>Adapté à vos processus</span></div>
            <div><strong>FR · AR · EN</strong><span>Interface multilingue</span></div>
            <div><strong>WhatsApp</strong><span>Intégré à votre CRM Maroc</span></div>
            <div><strong>Accès par rôle</strong><span>Droits selon les responsabilités</span></div>
          </div>
        </div>
      </section>

      <ServiceContact />

      {/* INTRO */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Pourquoi un <span className="serif">CRM Maroc</span> adapté à votre entreprise ?</h2>
            <p>Fichiers Excel dispersés, prospects oubliés, relances faites de mémoire : c'est là que se perdent les ventes.</p>
          </div>
          <div className="prose">
            <p>
              Un CRM (Customer Relationship Management) est le logiciel qui centralise toutes les informations sur vos clients
              et prospects : coordonnées, échanges, devis, commandes, rendez-vous et historique. Il permet à vos équipes de
              savoir à tout moment où en est chaque affaire et quelle est la prochaine action à mener.
            </p>
            <p>
              Beaucoup de logiciels étrangers sont puissants mais mal adaptés au terrain marocain. Un <strong>CRM Maroc</strong>
              doit prendre en compte la place centrale de WhatsApp dans la relation client, le travail en français, en arabe et
              parfois en anglais, les habitudes de paiement locales, les équipes commerciales mobiles et vos exigences en matière de protection des données.
            </p>
            <p>
              Chez NEXSUS, nous construisons chaque projet CRM Maroc autour de vos processus réels. Nous commençons par
              comprendre comment vous prospectez, vendez et fidélisez, puis nous mettons en place une solution que vos équipes
              utilisent vraiment, au lieu d'un outil de plus qui reste vide.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="container">
          <div className="section-head">
            <h2>Nos solutions CRM Maroc</h2>
            <p>Du CRM sur mesure à l'intégration d'un logiciel existant, nous choisissons l'approche qui sert vos objectifs.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <span className="num">01</span>
              <h3>CRM sur mesure</h3>
              <p>Un CRM Maroc développé pour votre métier : champs, étapes de vente, tableaux de bord et droits d'accès conçus exactement selon votre organisation.</p>
            </article>
            <article className="card">
              <span className="num">02</span>
              <h3>Intégration de CRM existant</h3>
              <p>Vous utilisez déjà HubSpot, Zoho, Odoo ou Salesforce ? Nous étudions les options de configuration et de connexion à vos outils, selon votre abonnement et les intégrations disponibles.</p>
            </article>
            <article className="card">
              <span className="num">03</span>
              <h3>Automatisation commerciale</h3>
              <p>Relances automatiques, attribution des leads, rappels de rendez-vous, envoi de devis et notifications : votre CRM Maroc travaille à la place de vos tableurs.</p>
            </article>
            <article className="card">
              <span className="num">04</span>
              <h3>WhatsApp &amp; multicanal</h3>
              <p>Centralisez les conversations WhatsApp Business, e-mails, appels et formulaires du site dans une fiche client unique, accessible à toute l'équipe.</p>
            </article>
            <article className="card">
              <span className="num">05</span>
              <h3>Migration des données</h3>
              <p>Import propre de vos fichiers Excel, anciens logiciels et contacts, avec dédoublonnage et nettoyage pour démarrer sur une base fiable.</p>
            </article>
            <article className="card">
              <span className="num">06</span>
              <h3>Reporting &amp; tableaux de bord</h3>
              <p>Chiffre d'affaires prévisionnel, taux de conversion, performance par commercial et par région du Maroc, en temps réel.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FONCTIONNALITES */}
      <section className="dark">
        <div className="container">
          <div className="section-head">
            <h2>Les fonctionnalités clés <span className="serif">d'un CRM Maroc</span></h2>
            <p>Tout ce dont vos équipes commerciales et service client ont besoin au quotidien dans un CRM Maroc.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <span className="num">→</span>
              <h3>Gestion des contacts</h3>
              <p>Fiches clients complètes avec historique des échanges, documents, commandes et notes partagées.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Pipeline de ventes</h3>
              <p>Visualisez chaque opportunité par étape, de la prise de contact à la signature, et identifiez les affaires bloquées.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Devis &amp; factures</h3>
              <p>Création de devis en dirhams en quelques clics, conversion en commande et liaison avec votre outil de facturation.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Application mobile</h3>
              <p>Vos commerciaux terrain à Casablanca, Rabat, Tanger ou Marrakech accèdent à leur CRM Maroc depuis leur smartphone.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Service client</h3>
              <p>Tickets, réclamations et demandes de SAV suivis jusqu'à leur résolution, avec délais et responsables clairs.</p>
            </article>
            <article className="card">
              <span className="num">→</span>
              <h3>Sécurité &amp; droits</h3>
              <p>Accès par rôle, journal des actions, sauvegardes et hébergement choisi selon vos exigences de confidentialité.</p>
            </article>
          </div>
        </div>
      </section>

      {/* METHODE */}
      <section id="methode">
        <div className="container">
          <div className="section-head">
            <h2>Notre méthode, <span className="serif">étape par étape</span></h2>
            <p>Un déploiement CRM Maroc progressif, pensé pour l'adoption par vos équipes.</p>
          </div>
          <ol className="steps">
            <li>
              <h3>Analyse des processus</h3>
              <p>Ateliers avec la direction et les équipes pour cartographier votre cycle de vente, vos sources de leads et vos points de friction.</p>
            </li>
            <li>
              <h3>Choix de la solution</h3>
              <p>CRM sur mesure ou logiciel existant : nous recommandons l'option la plus adaptée à votre budget, à votre taille et à vos projets.</p>
            </li>
            <li>
              <h3>Configuration &amp; développement</h3>
              <p>Mise en place des étapes de vente, des champs, des automatisations et des tableaux de bord de votre CRM Maroc.</p>
            </li>
            <li>
              <h3>Intégrations</h3>
              <p>Connexion avec WhatsApp Business, votre site web, votre messagerie, votre ERP, votre logiciel comptable et vos outils marketing.</p>
            </li>
            <li>
              <h3>Migration &amp; formation</h3>
              <p>Import de vos données, formation des utilisateurs en français ou en darija et guides pratiques pour chaque rôle.</p>
            </li>
            <li>
              <h3>Suivi &amp; évolutions</h3>
              <p>Support, maintenance et améliorations continues de votre CRM Maroc à mesure que votre entreprise grandit.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* SECTEURS + INTEGRATIONS */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Secteurs &amp; <span className="serif">intégrations</span></h2>
            <p>Un CRM Maroc qui parle le langage de votre métier et de vos outils.</p>
          </div>
          <div className="grid grid-2">
            <article className="card">
              <h3>Secteurs accompagnés</h3>
              <p>Chaque secteur a son propre cycle de vente. Nous adaptons votre CRM Maroc en conséquence :</p>
              <ul>
                <li>Immobilier et promotion : suivi des acquéreurs et des réservations</li>
                <li>Distribution et négoce : commerciaux terrain et commandes</li>
                <li>Santé et cliniques : patients, rendez-vous et relances</li>
                <li>Éducation et formation : inscriptions et suivi des candidats</li>
                <li>Services B2B : appels d'offres, devis et contrats</li>
                <li>Automobile, assurance et tourisme</li>
              </ul>
            </article>
            <article className="card">
              <h3>Intégrations possibles</h3>
              <p>Votre CRM devient le centre de votre activité commerciale :</p>
              <ul>
                <li>WhatsApp Business API et messagerie</li>
                <li>Site web, landing pages et formulaires</li>
                <li>Meta Ads et Google Ads pour la remontée des leads</li>
                <li>Odoo, Sage ou ERP sur mesure</li>
                <li>Google Workspace et Microsoft 365</li>
                <li>Téléphonie et centres d'appels</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* POURQUOI NEXSUS */}
      <section>
        <div className="container">
          <div className="section-head">
            <h2>Pourquoi choisir <span className="serif">NEXSUS</span> pour votre CRM Maroc ?</h2>
            <p>Une équipe d'ingénieurs locale, un interlocuteur unique, une vision globale de vos systèmes.</p>
          </div>
          <ul className="checklist">
            <li><strong>Contexte local :</strong> un CRM Maroc pensé pour WhatsApp, le multilingue et vos méthodes de vente.</li>
            <li><strong>Sur mesure réel :</strong> l'outil s'adapte à vos processus, pas l'inverse.</li>
            <li><strong>Intégration complète :</strong> CRM, site web, ERP, automatisation et données reliés entre eux.</li>
            <li><strong>Adoption :</strong> formation et accompagnement pour que vos équipes utilisent vraiment l'outil.</li>
            <li><strong>Propriété :</strong> sur un CRM sur mesure, vos données et votre code vous appartiennent.</li>
            <li><strong>Proximité :</strong> basés à Temara, nous intervenons à Rabat, Casablanca et partout au Maroc.</li>
          </ul>
        </div>
      </section>

      {/* TARIFS */}
      <section id="tarifs">
        <div className="container">
          <div className="section-head">
            <h2>Tarifs <span className="serif">CRM Maroc</span></h2>
            <p>Des formules CRM Maroc claires, adaptées à votre taille. Prix indicatifs, ajustés après l'analyse de vos besoins.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <h3>Intégration CRM</h3>
              <p>Pour mettre en place un CRM Maroc existant (HubSpot, Zoho, Odoo…) adapté à votre activité.</p>
              <span className="price"><small>À partir de</small>3 000 MAD</span>
              <span className="price-note">HT · mise en place, hors licences</span>
              <ul>
                <li>Analyse de votre cycle de vente</li>
                <li>Configuration du pipeline et des champs</li>
                <li>Import de vos contacts</li>
                <li>Automatisations de base</li>
                <li>Formation des utilisateurs</li>
              </ul>
              <a href="#contact" className="btn btn-light">Demander un devis</a>
            </article>
            <article className="card plan-featured">
              <span className="plan-badge">Recommandé</span>
              <h3>CRM Connecté</h3>
              <p>Pour les PME qui veulent un CRM Maroc relié à WhatsApp, au site web et à leurs outils de gestion.</p>
              <span className="price"><small>À partir de</small>9 000 MAD</span>
              <span className="price-note">HT · mise en place</span>
              <ul>
                <li>Tout le contenu de la formule Intégration</li>
                <li>Intégration WhatsApp Business, selon éligibilité</li>
                <li>Connexion site web et publicités</li>
                <li>Automatisations avancées et relances</li>
                <li>Tableaux de bord sur mesure</li>
              </ul>
              <a href="#contact" className="btn btn-white">Demander une démo</a>
            </article>
            <article className="card">
              <h3>CRM Sur Mesure</h3>
              <p>Pour les entreprises aux processus spécifiques qui veulent un outil 100 % adapté et sans licence par utilisateur.</p>
              <span className="price">Sur devis</span>
              <span className="price-note">HT · selon le périmètre</span>
              <ul>
                <li>Développement selon vos processus</li>
                <li>Application web et mobile</li>
                <li>Intégration ERP et comptabilité</li>
                <li>Droits d'accès et sécurité avancés</li>
                <li>Code et données vous appartenant</li>
              </ul>
              <a href="#contact" className="btn btn-light">Discuter du projet</a>
            </article>
          </div>
          <p className="pricing-foot">
            Le budget final dépend du nombre d'utilisateurs, des intégrations, du volume de données à migrer et des
            développements spécifiques. Les licences des logiciels tiers sont facturées par leurs éditeurs. Une maintenance
            mensuelle sur devis est disponible pour faire évoluer votre CRM Maroc en continu.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Questions <span className="serif">fréquentes</span></h2>
            <p>Tout ce qu'il faut savoir avant de choisir votre CRM Maroc.</p>
          </div>
          <div className="faq">
            <details open={true}>
              <summary>Combien coûte un CRM Maroc ?</summary>
              <p>La mise en place d'un CRM existant démarre à partir de 3 000 MAD HT, hors licences. Un CRM connecté à WhatsApp et à vos outils démarre à partir de 9 000 MAD HT. Un CRM sur mesure fait l'objet d'un devis selon le nombre d'utilisateurs, de modules et d'intégrations.</p>
            </details>
            <details>
              <summary>Vaut-il mieux un CRM sur mesure ou un logiciel existant ?</summary>
              <p>Un logiciel existant est plus rapide à déployer et convient bien aux processus standards. Un CRM sur mesure coûte plus au départ mais évite les licences par utilisateur et s'adapte parfaitement à vos méthodes. Nous vous conseillons objectivement selon votre situation.</p>
            </details>
            <details>
              <summary>Y a-t-il des frais mensuels ?</summary>
              <p>Pour un logiciel existant, l'éditeur facture généralement un abonnement par utilisateur. Pour un CRM sur mesure, l’hébergement, les intégrations tierces et la maintenance peuvent entraîner des frais récurrents. La maintenance est sur devis. Tous les coûts sont détaillés dans le devis de votre CRM Maroc.</p>
            </details>
            <details>
              <summary>Combien de temps prend la mise en place d'un CRM Maroc ?</summary>
              <p>Comptez généralement quelques semaines pour l'intégration d'un CRM existant et quelques mois pour un CRM sur mesure complet. Nous pouvons aussi livrer une première version rapidement, puis l'enrichir par étapes.</p>
            </details>
            <details>
              <summary>Mon CRM peut-il être connecté à WhatsApp ?</summary>
              <p>Oui. Grâce à l'API WhatsApp Business, les conversations peuvent être enregistrées dans la fiche client, et certains messages comme les rappels ou confirmations peuvent être envoyés automatiquement.</p>
            </details>
            <details>
              <summary>Mes données clients sont-elles protégées ?</summary>
              <p>Nous appliquons des accès par rôle, le chiffrement des connexions et des sauvegardes régulières, selon le périmètre du projet. Les exigences de protection des données sont précisées lors du cadrage.</p>
            </details>
            <details>
              <summary>Pouvez-vous récupérer nos fichiers Excel ?</summary>
              <p>Oui. Nous importons vos fichiers Excel, exports d'anciens logiciels et listes de contacts, avec nettoyage et dédoublonnage, pour que votre CRM Maroc démarre sur une base fiable.</p>
            </details>
            <details>
              <summary>Travaillez-vous partout au Maroc ?</summary>
              <p>Oui. Nous sommes basés à Temara, près de Rabat, et accompagnons des entreprises dans tout le Maroc, sur place ou à distance.</p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dark cta">
        <div className="container">
          <p className="eyebrow">Parlons de votre projet</p>
          <h2>Prêt à structurer vos ventes avec un <span className="serif">CRM Maroc</span> ?</h2>
          <p className="muted">
            Décrivez-nous votre activité et vos outils actuels. Nous étudions les solutions et intégrations adaptées à votre organisation.
          </p>
          <div className="hero-actions">
            <a href="mailto:contact@nexsus.ma?subject=Projet%20CRM%20Maroc" className="btn btn-white">contact@nexsus.ma</a>
            <a href="https://wa.me/212708019109" className="btn btn-light">WhatsApp : +212 708 019 109</a>
          </div>
        </div>
      </section>
    </>
  );
}

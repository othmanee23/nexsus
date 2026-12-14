import { CONTACT_EMAIL, CONTACT_PHONE } from '../../config';
import { RABAT_WEB_ROUTE, TEMARA_SEO_ROUTE } from '../../serviceRoutes';
import { ServiceContact } from './ServiceContact';

const offers = [
  ['Site vitrine professionnel', 'Présentez vos prestations, vos réalisations et votre zone d’intervention. Donnez à vos clients un moyen simple de demander un devis, d’appeler ou de préparer leur visite depuis un téléphone.'],
  ['Boutique en ligne', 'Organisez votre catalogue et prévoyez le paiement, la livraison ou le retrait selon votre fonctionnement. Le parcours de commande est testé sur mobile avant la mise en ligne.'],
  ['Plateforme web sur mesure', 'Créez un espace client, un portail B2B ou un parcours de réservation. Nous étudions les intégrations avec les outils que votre équipe utilise déjà.'],
  ['Refonte de site existant', 'Modernisez un site difficile à utiliser ou à mettre à jour. Nous recensons les pages utiles et préparons les redirections nécessaires lorsque leurs adresses changent.'],
];

const steps = [
  ['Cadrage', 'Nous définissons le public, les actions que le site doit faciliter et les éléments à préparer avant le lancement.'],
  ['Structure et maquettes', 'Nous organisons les pages et validons les parcours sur mobile avant le développement.'],
  ['Développement et intégrations', 'Nous construisons le site et configurons les fonctions retenues au devis.'],
  ['Tests et mise en ligne', 'Nous vérifions les formulaires, les liens, les pages et leurs métadonnées avant la publication.'],
];

const faqs = [
  ['Combien coûte la création d’un site web à Témara ?', 'Le devis dépend du nombre de pages, des langues, des contenus et des fonctionnalités. Une boutique avec paiement et livraison demande un périmètre différent d’un site vitrine. Le devis est gratuit et sans engagement.'],
  ['Quel délai prévoir ?', 'Le calendrier est défini au cadrage. Il dépend notamment de la disponibilité des contenus, des validations et des intégrations nécessaires avant la mise en ligne.'],
  ['Puis-je conserver mon nom de domaine ?', 'Oui. Si vous avez déjà un domaine, nous étudions son raccordement au nouveau site et planifions la bascule en tenant compte de la messagerie existante.'],
  ['Le site peut-il être multilingue ?', 'Oui. Selon le périmètre, nous pouvons prévoir des versions en français, en arabe ou en anglais, avec une structure de navigation et des URL adaptées.'],
  ['Puis-je mettre à jour mon contenu après la mise en ligne ?', 'Le devis peut prévoir un espace d’administration et une prise en main pour modifier vos textes, vos photos ou votre catalogue.'],
  ['Le référencement et la maintenance sont-ils inclus ?', 'Les bases du SEO technique font partie du projet. Le référencement local, l’hébergement, la maintenance et les sauvegardes sont précisés dans le devis selon vos besoins.'],
];

export function TemaraWebContent({ prerender = false }: { prerender?: boolean }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">NEXSUS Technology · Agence web à Témara</p>
          <h1>Création de site web à Témara, <span className="serif">pensée pour votre activité.</span></h1>
          <p className="lead">Site vitrine, boutique en ligne ou plateforme métier. Notre équipe basée à Témara conçoit des sites sur mesure pour présenter votre offre, faciliter la prise de contact et simplifier le travail de votre équipe.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-dark">Demander un devis gratuit →</a>
            <a href="#services" className="btn btn-light">Voir nos offres</a>
          </div>
        </div>
      </section>

      <ServiceContact prerender={prerender} heading="Demander un devis gratuit" />

      <section>
        <div className="container">
          <div className="section-head"><h2>Un site adapté à votre activité à Témara</h2></div>
          <div className="prose">
            <p>Un commerce qui accueille des clients à Témara a besoin d’horaires, d’un itinéraire et d’un catalogue consultables sur mobile. Un artisan qui se déplace à Harhoura, Aïn Atiq ou Skhirat doit expliquer ses prestations et indiquer où il intervient. Pour une entreprise B2B, le site peut présenter des références et aider les prospects à préparer une demande de devis.</p>
            <p>Lors du cadrage, nous partons de ces parcours pour déterminer les pages à créer et les outils à relier. Si vous utilisez déjà WhatsApp pour répondre aux clients, le site peut présenter vos services en amont et faciliter la prise de contact.</p>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <div className="section-head"><h2>Nos offres de création de sites web</h2></div>
          <div className="grid grid-2">
            {offers.map(([title, description]) => (
              <article className="card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Notre méthode de création</h2></div>
          <ol className="steps">
            {steps.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="section-head"><h2>Les bases du projet et les options sur devis</h2></div>
          <div className="grid grid-2">
            <article className="card">
              <h3>Inclus dans le projet</h3>
              <p>Cadrage, design adapté aux mobiles, développement, bases du référencement technique, tests et mise en ligne.</p>
            </article>
            <article className="card">
              <h3>Selon vos besoins</h3>
              <p>Rédaction, gestion des contenus, versions multilingues, intégrations métier, hébergement, sauvegardes et maintenance.</p>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Être trouvé sur Google à Témara</h2></div>
          <div className="prose">
            <p>Les pages présentent vos prestations et votre zone réelle d’intervention. Nous travaillons la structure des titres, les métadonnées et l’affichage mobile dès la création du site.</p>
            <p>Si votre site est déjà en ligne ou si vous souhaitez approfondir votre visibilité locale, découvrez notre <a className="underline underline-offset-4" href={TEMARA_SEO_ROUTE}>accompagnement en référencement naturel à Témara</a>. Pour un projet situé dans la capitale, consultez notre offre de <a className="underline underline-offset-4" href={RABAT_WEB_ROUTE}>création de site web à Rabat</a>.</p>
          </div>
        </div>
      </section>

      <section id="tarifs">
        <div className="container">
          <div className="section-head"><h2>Quel budget prévoir ?</h2></div>
          <div className="prose">
            <p>Le devis distingue la conception, le développement, les options et les frais récurrents éventuels. Indiquez-nous les pages dont vous avez besoin, les contenus déjà disponibles et les fonctions attendues pour obtenir une proposition chiffrée.</p>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="container">
          <div className="section-head"><h2>Questions fréquentes</h2></div>
          <div className="faq">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary><h3>{question}</h3></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="dark cta">
        <div className="container">
          <h2>Parlons de votre site web</h2>
          <p className="muted">Présentez-nous votre activité, votre site actuel si vous en avez un et ce que vous souhaitez améliorer.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-white">Demander un devis</a>
            <a href={'mailto:' + CONTACT_EMAIL} className="btn btn-light">Nous écrire</a>
            <a href={'https://wa.me/' + CONTACT_PHONE.slice(1)} className="btn btn-light">Discuter sur WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

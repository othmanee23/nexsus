import { CONTACT_PHONE } from '../../config';
import { dentalSeoInsight } from '../../dentalSeoInsight';
import { ecommerceInsight } from '../../ecommerceInsight';
import { googleVisibilityInsight } from '../../googleVisibilityInsight';
import { getInsightPath } from '../../insights';
import { RABAT_SEO_ROUTE, RABAT_WEB_ROUTE } from '../../serviceRoutes';
import { showcaseWebsiteInsight } from '../../showcaseWebsiteInsight';
import { websiteInstagramInsight } from '../../websiteInstagramInsight';
import { websiteRedesignInsight } from '../../websiteRedesignInsight';
import { InsightCard } from '../InsightCard';
import { ServiceContact } from './ServiceContact';

export const temaraRelatedInsights = [
  googleVisibilityInsight,
  showcaseWebsiteInsight,
  websiteRedesignInsight,
  ecommerceInsight,
  websiteInstagramInsight,
];

export function TemaraSeoContent({ prerender = false }: { prerender?: boolean }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">NEXSUS TECHNOLOGY — RÉFÉRENCEMENT NATUREL</p>
          <h1>Agence SEO à Témara : <span className="serif">développez votre visibilité sur Google</span></h1>
          <p className="lead">Votre entreprise mérite d'être visible lorsque vos clients recherchent vos produits ou vos services.</p>
          <div className="prose">
            <p>NEXSUS accompagne les entreprises de Témara dans leur stratégie de référencement naturel, en associant expertise technique, optimisation des contenus, référencement local et analyse des performances.</p>
            <p>Notre objectif est de construire une présence digitale durable, adaptée à votre activité et à vos ambitions commerciales.</p>
          </div>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-dark">Demander un audit SEO</a>
            <a href="/fr/contact" className="btn btn-light">Discuter de votre projet</a>
          </div>
        </div>
      </section>

      <ServiceContact prerender={prerender} />

      <section>
        <div className="container">
          <div className="section-head"><h2>Votre partenaire SEO à Témara</h2></div>
          <div className="prose">
            <p>Être présent sur Internet ne suffit pas pour être trouvé par ses clients.</p>
            <p>Une entreprise peut disposer d'un site professionnel, proposer des prestations de qualité et bénéficier d'une excellente réputation locale sans apparaître suffisamment sur Google.</p>
            <p>Le référencement naturel permet de travailler sur cette visibilité en améliorant la structure du site, la pertinence de ses contenus et sa capacité à répondre aux recherches des internautes.</p>
            <p>Implantée à Témara, <a className="underline underline-offset-4" href="/fr/technology">NEXSUS Technology</a> accompagne les entreprises dans l'identification des obstacles qui limitent leur visibilité et dans la mise en œuvre d'une stratégie SEO adaptée à leurs besoins.</p>
            <p>Notre approche ne repose pas uniquement sur l'ajout de mots-clés. Elle associe développement web, analyse technique, stratégie éditoriale et compréhension des objectifs commerciaux.</p>
            <p>Que vous disposiez d'un site vitrine, d'une boutique e-commerce ou d'une plateforme développée sur mesure, nous étudions les leviers permettant d'améliorer votre présence organique.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Pourquoi investir dans le référencement naturel à Témara ?</h2></div>
          <div className="prose">
            <p>Témara accueille des entreprises de services, des commerces, des PME et des professionnels intervenant sur des marchés locaux, régionaux ou nationaux.</p>
            <p>Lorsqu'un client recherche un prestataire, compare plusieurs entreprises ou souhaite obtenir des informations avant une décision, Google peut constituer un point d'entrée important.</p>
            <p>Une stratégie SEO locale permet de travailler sur les recherches associées à une activité et à une zone géographique précise.</p>
            <p>Pour une entreprise implantée à Témara, cela peut notamment concerner les recherches effectuées dans la ville, à Harhoura, à Aïn Atiq, à Skhirat ou dans les zones environnantes, lorsque celles-ci correspondent réellement à son périmètre d'intervention.</p>
            <p>L'objectif n'est pas simplement d'augmenter le nombre de visiteurs, mais d'améliorer la pertinence du trafic et de faciliter la découverte de l'entreprise par les personnes recherchant ses prestations.</p>
            <p>Contrairement à une campagne publicitaire dont la diffusion dépend directement d'un budget média, le référencement naturel repose sur un travail progressif d'amélioration du site et de sa présence digitale.</p>
            <p>Les résultats ne sont ni immédiats ni garantis, mais une stratégie cohérente peut contribuer à construire un canal d'acquisition durable.</p>
            <p>Si votre site est déjà en ligne, découvrez <a className="underline underline-offset-4" href={getInsightPath(googleVisibilityInsight)}>pourquoi il peut rester invisible sur Google</a> et quelles vérifications effectuer en priorité.</p>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <div className="section-head"><h2>Nos prestations SEO à Témara</h2></div>
          <div className="grid grid-3">
            <article className="card">
              <span className="num" aria-hidden="true">01</span>
              <h3>Audit SEO</h3>
              <p>Nous analysons l'état actuel de votre site internet afin d'identifier les difficultés techniques, éditoriales et structurelles susceptibles de limiter sa visibilité.</p>
              <p>L'audit permet notamment d'examiner l'indexation, les erreurs d'exploration, les performances, les métadonnées, le maillage interne et la pertinence des pages existantes.</p>
              <p>Les recommandations sont ensuite organisées selon leur priorité et leur impact potentiel.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">02</span>
              <h3>Référencement naturel</h3>
              <p>Nous construisons une stratégie SEO adaptée à votre activité, à votre environnement concurrentiel et aux recherches effectuées par vos clients potentiels.</p>
              <p>Cette démarche associe optimisation des pages, amélioration de l'architecture, développement de contenus pertinents et suivi des performances organiques.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">03</span>
              <h3>Référencement local à Témara</h3>
              <p>Nous accompagnons les entreprises souhaitant renforcer leur visibilité sur les recherches géolocalisées et améliorer la cohérence de leur présence professionnelle sur Internet.</p>
              <p>Le travail peut notamment porter sur les pages de services locales, les informations de contact, la structure du site et les profils professionnels éligibles.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">04</span>
              <h3>Optimisation Google Business Profile</h3>
              <p>Nous accompagnons les entreprises éligibles dans l'amélioration de leur fiche Google Business Profile.</p>
              <p>Cette intervention peut concerner l'exactitude des informations, les catégories professionnelles, les services proposés, la cohérence des coordonnées et l'organisation de la présence locale.</p>
              <p>Les recommandations doivent respecter les règles de Google et les éventuelles restrictions propres à l'activité de l'entreprise.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">05</span>
              <h3>SEO technique</h3>
              <p>Nous intervenons directement sur les éléments techniques qui influencent l'exploration, l'indexation et la compréhension des sites internet.</p>
              <p>Notre expertise couvre notamment les architectures modernes, les sites WordPress, les applications JavaScript, les redirections, les balises canoniques, les sitemaps XML et les configurations multilingues.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">06</span>
              <h3>Stratégie de contenu SEO</h3>
              <p>Nous identifions les intentions de recherche pertinentes pour votre entreprise et définissons une architecture éditoriale permettant d'y répondre.</p>
              <p>Les pages commerciales, les guides, les articles et les contenus spécialisés doivent former un ensemble cohérent, utile aux visiteurs et compréhensible par les moteurs de recherche.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">07</span>
              <h3>SEO e-commerce</h3>
              <p>Nous accompagnons les boutiques en ligne dans l'optimisation de leurs catégories, de leurs fiches produits, de leur architecture et de leurs performances techniques.</p>
              <p>Le référencement naturel doit être associé à une réflexion sur l'expérience utilisateur et le parcours d'achat afin que la visibilité puisse contribuer aux objectifs commerciaux de la boutique.</p>
              <p>Consultez notre guide sur <a className="underline underline-offset-4" href={getInsightPath(ecommerceInsight)}>la création d’un site e-commerce et l’optimisation des conversions</a>.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">08</span>
              <h3>Optimisation des performances web</h3>
              <p>Nous analysons les facteurs susceptibles de ralentir votre site et identifions les améliorations adaptées à son architecture.</p>
              <p>L'optimisation peut notamment concerner les images, les ressources JavaScript, les polices, la mise en cache, le rendu des pages et les Core Web Vitals.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">09</span>
              <h3>Refonte de site web et migration SEO</h3>
              <p>Nous accompagnons les entreprises qui souhaitent moderniser leur site internet sans négliger les acquis de leur référencement naturel.</p>
              <p>La préparation de la migration peut inclure l'inventaire des URL, la conservation des contenus utiles, les redirections permanentes et la vérification des configurations d'indexation.</p>
              <p>Découvrez <a className="underline underline-offset-4" href={getInsightPath(websiteRedesignInsight)}>quand envisager une refonte de site</a>.</p>
            </article>
            <article className="card">
              <span className="num" aria-hidden="true">10</span>
              <h3>Suivi et reporting SEO</h3>
              <p>Nous définissons des indicateurs permettant d'évaluer l'évolution de votre présence organique.</p>
              <p>Le suivi peut notamment porter sur les impressions, les clics, les recherches associées au site, l'indexation, les performances techniques et les conversions mesurables.</p>
              <p>Les recommandations évoluent en fonction des données observées et des objectifs de l'entreprise.</p>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Une expertise SEO adaptée aux entreprises de Témara</h2></div>
          <div className="prose">
            <p>Les besoins en référencement naturel varient selon le secteur d'activité, le modèle commercial et les attentes des clients.</p>
            <p>Une entreprise de construction ne cible pas nécessairement les mêmes recherches qu'une boutique en ligne, un cabinet de conseil ou un prestataire informatique.</p>
            <p>NEXSUS adapte sa démarche aux caractéristiques de chaque activité.</p>
          </div>
          <div className="grid grid-2 sector-grid">
            <article className="card">
              <h3>PME et entreprises de services</h3>
              <p>Nous travaillons sur la visibilité des prestations, la structure des pages commerciales et les parcours permettant de générer des demandes de renseignements ou de devis.</p>
            </article>
            <article className="card">
              <h3>Commerces et entreprises locales</h3>
              <p>Nous étudions les recherches géographiques pertinentes, la cohérence des informations professionnelles et les possibilités de renforcer la présence locale sur Google.</p>
            </article>
            <article className="card">
              <h3>Boutiques e-commerce</h3>
              <p>Nous associons référencement naturel, optimisation technique et expérience utilisateur afin d'améliorer les conditions de découverte et d'achat des produits.</p>
            </article>
            <article className="card">
              <h3>Entreprises B2B et industrielles</h3>
              <p>Nous structurons les contenus autour des expertises, des solutions et des besoins spécifiques des décideurs professionnels.</p>
            </article>
            <article className="card">
              <h3>Professions réglementées</h3>
              <p>Nous pouvons étudier les besoins techniques des professionnels exerçant dans des secteurs soumis à des obligations déontologiques particulières.</p>
              <p>Les interventions doivent être adaptées aux informations dont la diffusion est admise, aux exigences de confidentialité et aux règles professionnelles applicables.</p>
              <p>Le référencement naturel ne doit pas être présenté comme un moyen de contourner les restrictions publicitaires propres à certaines professions.</p>
              <p>Pour les cabinets dentaires, notre guide traite du <a className="underline underline-offset-4" href={getInsightPath(dentalSeoInsight)}>référencement naturel et de ses limites déontologiques</a>.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="methode">
        <div className="container">
          <div className="section-head"><h2>Notre méthodologie SEO</h2></div>
          <ol className="steps">
            <li>
              <h3>Diagnostic initial</h3>
              <div>
                <p>Nous commençons par comprendre votre activité, vos prestations, vos clients, votre zone d'intervention et vos objectifs.</p>
                <p>Cette phase permet d'évaluer votre présence digitale actuelle et d'identifier les principaux enjeux du projet.</p>
              </div>
            </li>
            <li>
              <h3>Audit technique et éditorial</h3>
              <div>
                <p>Nous examinons l'architecture du site, son accessibilité aux moteurs de recherche, ses contenus, ses performances et ses configurations SEO.</p>
                <p>L'objectif est de distinguer les obstacles prioritaires des optimisations secondaires.</p>
              </div>
            </li>
            <li>
              <h3>Analyse des recherches et de la concurrence</h3>
              <div>
                <p>Nous étudions les intentions de recherche pertinentes, les pages existantes et l'environnement concurrentiel afin de déterminer les opportunités adaptées à votre activité.</p>
                <p>Les décisions doivent reposer sur des données et non sur une simple accumulation de mots-clés.</p>
              </div>
            </li>
            <li>
              <h3>Définition de la stratégie</h3>
              <div>
                <p>Nous construisons une feuille de route associant les corrections techniques, l'optimisation des pages, le développement de contenus et les actions locales pertinentes.</p>
                <p>Chaque intervention doit répondre à un objectif identifiable.</p>
              </div>
            </li>
            <li>
              <h3>Mise en œuvre</h3>
              <div>
                <p>Nous réalisons les optimisations définies dans le périmètre du projet, en tenant compte de l'architecture existante et des contraintes techniques.</p>
                <p>Les modifications sont vérifiées avant leur mise en production.</p>
              </div>
            </li>
            <li>
              <h3>Mesure et amélioration continue</h3>
              <div>
                <p>Nous analysons les résultats disponibles afin d'identifier les évolutions, les nouvelles opportunités et les prochaines améliorations.</p>
                <p>Le référencement naturel est une démarche progressive qui nécessite un suivi adapté à la situation du site.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>SEO et développement web : une approche intégrée</h2></div>
          <div className="prose">
            <p>Le référencement naturel ne devrait pas être séparé des décisions techniques prises lors de la création d'un site internet.</p>
            <p>Une architecture mal conçue, une gestion incorrecte des URL ou des problèmes de rendu peuvent limiter l'efficacité d'une stratégie SEO.</p>
            <p>NEXSUS Technology associe expertise en développement web et référencement naturel afin d'intervenir directement sur les éléments techniques qui influencent la visibilité d'une plateforme.</p>
            <p>Cette approche permet d'aller au-delà des recommandations théoriques et d'étudier les corrections adaptées à l'environnement réel du site.</p>
            <p>Lorsqu'une entreprise souhaite créer une nouvelle plateforme ou moderniser son site existant, notre expertise en <a className="underline underline-offset-4" href={RABAT_WEB_ROUTE}>création de sites web professionnels</a> permet d'intégrer les enjeux SEO dès la conception.</p>
            <p>Pour les entreprises qui souhaitent présenter leurs services en ligne, notre guide explique <a className="underline underline-offset-4" href={getInsightPath(showcaseWebsiteInsight)}>pourquoi investir dans un site vitrine au Maroc</a>.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Pourquoi choisir NEXSUS comme agence SEO à Témara ?</h2></div>
          <div className="prose">
            <p>NEXSUS Technology adopte une approche associant stratégie digitale, développement technique et compréhension des enjeux commerciaux.</p>
            <p>Notre implantation à Témara nous permet de proposer un accompagnement de proximité aux entreprises locales, tout en intervenant sur des projets à l'échelle régionale et nationale selon les besoins.</p>
            <p>Nous privilégions une analyse structurée de chaque projet afin de déterminer les interventions réellement nécessaires.</p>
            <p>Notre approche repose sur la transparence des recommandations, la qualité de l'implémentation et le suivi des performances.</p>
            <p>Nous ne promettons pas de première position sur Google ni de résultats immédiats. Nous construisons des stratégies adaptées aux objectifs de l'entreprise, à son environnement concurrentiel et à l'état réel de son site internet.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Une présence locale, une expertise à l'échelle du Maroc</h2></div>
          <div className="prose">
            <p>NEXSUS accompagne les entreprises implantées à Témara et peut également étudier les besoins de structures situées dans les zones environnantes.</p>
            <p>Les entreprises de Harhoura, Aïn Atiq, Skhirat et de la région Rabat-Salé-Kénitra peuvent bénéficier d'un accompagnement adapté à leurs objectifs et à leur périmètre d'activité.</p>
            <p>Pour les entreprises recherchant spécifiquement un accompagnement dans la capitale, découvrez également notre <a className="underline underline-offset-4" href={RABAT_SEO_ROUTE}>agence SEO à Rabat</a>.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head"><h2>Nos ressources sur le référencement naturel et la création de sites web</h2></div>
          <div className="resource-grid">
            {temaraRelatedInsights.map((insight) => <InsightCard key={insight.slug} insight={insight} headingLevel={3} />)}
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="container">
          <div className="section-head"><h2>Questions fréquentes sur le référencement naturel à Témara</h2></div>
          <div className="faq">
            <details>
              <summary><h3>Qu'est-ce qu'une agence SEO à Témara ?</h3></summary>
              <p>Une agence SEO accompagne les entreprises dans l'amélioration de leur visibilité organique sur les moteurs de recherche. Ses interventions peuvent concerner l'audit technique, l'optimisation des contenus, la structure du site, le référencement local et le suivi des performances.</p>
            </details>
            <details>
              <summary><h3>Pourquoi faire appel à une agence SEO locale à Témara ?</h3></summary>
              <p>Un accompagnement local peut faciliter les échanges, la compréhension de l'activité et l'analyse des besoins géographiques de l'entreprise. Le choix d'un prestataire doit toutefois reposer sur ses compétences techniques, sa méthodologie, sa transparence et sa capacité à répondre aux objectifs du projet.</p>
            </details>
            <details>
              <summary><h3>Combien coûte une prestation SEO à Témara ?</h3></summary>
              <p>Le coût dépend de la taille du site, de son état technique, du niveau de concurrence et du périmètre de l'accompagnement. Un audit ponctuel, une optimisation technique et une stratégie SEO mensuelle ne nécessitent pas les mêmes ressources. NEXSUS établit une proposition adaptée après analyse des besoins.</p>
            </details>
            <details>
              <summary><h3>Combien de temps faut-il pour obtenir des résultats SEO ?</h3></summary>
              <p>Les délais varient selon l'état initial du site, la concurrence, les interventions réalisées et la manière dont Google traite les modifications. Certaines corrections peuvent être prises en compte rapidement, tandis qu'une progression significative du positionnement peut nécessiter plusieurs mois. Aucun délai précis ne peut être garanti.</p>
            </details>
            <details>
              <summary><h3>Pouvez-vous garantir la première position sur Google ?</h3></summary>
              <p>Non. Aucun prestataire ne contrôle les systèmes de classement de Google. Une stratégie SEO professionnelle repose sur des améliorations mesurables, une méthodologie transparente et un suivi régulier des performances.</p>
            </details>
            <details>
              <summary><h3>Quelle est la différence entre SEO local et référencement naturel classique ?</h3></summary>
              <p>Le référencement local se concentre davantage sur les recherches associées à une zone géographique et sur la présence professionnelle locale. Le référencement naturel peut également cibler des recherches régionales, nationales ou internationales. Les deux approches peuvent être complémentaires.</p>
            </details>
            <details>
              <summary><h3>Pouvez-vous optimiser ma fiche Google Business Profile à Témara ?</h3></summary>
              <p>Oui, lorsque votre entreprise respecte les conditions d'éligibilité de Google. L'accompagnement peut porter sur l'exactitude des informations, les catégories, les services et la cohérence de votre présence locale, dans le respect des règles applicables.</p>
            </details>
            <details>
              <summary><h3>Mon site internet existe déjà. Puis-je améliorer son SEO sans le refaire ?</h3></summary>
              <p>Oui. Certaines difficultés peuvent être résolues par des corrections ciblées concernant l'indexation, les contenus, les métadonnées, le maillage interne ou les performances. Une refonte complète n'est nécessaire que lorsque les limitations de la plateforme le justifient.</p>
            </details>
            <details>
              <summary><h3>Proposez-vous le référencement SEO pour les sites WordPress ?</h3></summary>
              <p>Oui, sous réserve des capacités techniques et des accès disponibles. L'accompagnement peut concerner la configuration SEO, l'architecture des pages, les extensions, les performances et l'optimisation des contenus.</p>
            </details>
            <details>
              <summary><h3>Pouvez-vous optimiser un site développé sur mesure ?</h3></summary>
              <p>Oui. NEXSUS Technology associe développement web et expertise SEO pour analyser les architectures personnalisées, les applications JavaScript, les configurations de rendu et les problématiques d'indexation.</p>
            </details>
            <details>
              <summary><h3>Le SEO est-il adapté aux petites entreprises de Témara ?</h3></summary>
              <p>Une stratégie SEO peut être adaptée aux besoins et aux ressources d'une petite entreprise. Il est généralement préférable de commencer par les pages prioritaires, les corrections techniques essentielles et les recherches les plus pertinentes pour son activité.</p>
            </details>
            <details>
              <summary><h3>Proposez-vous des prestations SEO pour les boutiques en ligne ?</h3></summary>
              <p>Oui. L'accompagnement peut porter sur l'architecture du catalogue, les catégories, les fiches produits, les données structurées, les performances et les configurations d'indexation.</p>
            </details>
            <details>
              <summary><h3>Pouvez-vous accompagner les cabinets dentaires et les professions réglementées ?</h3></summary>
              <p>Nous pouvons étudier leurs besoins en matière d'accessibilité, d'architecture web, de sécurité et d'optimisation technique. Les interventions doivent respecter les règles déontologiques et les restrictions publicitaires propres à chaque profession. Le SEO ne constitue pas automatiquement une alternative autorisée à une publicité interdite.</p>
            </details>
            <details>
              <summary><h3>Intervenez-vous uniquement à Témara ?</h3></summary>
              <p>Non. NEXSUS est implantée à Témara et peut accompagner des entreprises situées à Rabat, dans les zones environnantes et ailleurs au Maroc, selon les besoins du projet.</p>
            </details>
            <details>
              <summary><h3>Comment commencer un accompagnement SEO avec NEXSUS ?</h3></summary>
              <p>La première étape consiste à comprendre votre activité, votre site existant et vos objectifs. Cette analyse permet de définir les interventions prioritaires et de préparer une proposition adaptée à votre situation.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="dark cta">
        <div className="container">
          <h2>Votre entreprise est-elle suffisamment visible sur Google ?</h2>
          <p className="muted">Que votre site internet rencontre des difficultés d'indexation, manque de visibilité locale ou nécessite une stratégie de référencement plus structurée, NEXSUS Technology vous accompagne dans l'identification des améliorations adaptées à votre activité.</p>
          <p className="muted">Construisons ensemble une présence digitale cohérente, performante et adaptée aux objectifs de votre entreprise.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-white">Demander un audit SEO</a>
            <a href="/fr/contact" className="btn btn-light">Contacter NEXSUS</a>
            <a href={'https://wa.me/' + CONTACT_PHONE.slice(1)} className="btn btn-light">Discuter sur WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

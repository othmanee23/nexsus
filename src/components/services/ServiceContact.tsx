import { ContactForm } from '../ContactForm';

export function ServiceContact({ prerender = false }: { prerender?: boolean } = {}) {
  return (
    <section id="contact" aria-labelledby="service-contact-heading">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <h2 id="service-contact-heading" className="mb-8">Parlons de votre projet</h2>
          {prerender
            ? <a href="/fr/contact" className="btn btn-dark">Contacter NEXSUS</a>
            : <ContactForm language="fr" initialDivision="technology" />}
        </div>
      </div>
    </section>
  );
}

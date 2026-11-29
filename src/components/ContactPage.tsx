import type { FC } from 'react';
import { Instagram, Phone } from 'lucide-react';
import {
  AMARIS_INSTAGRAM_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FORMATTED_PHONE,
  FORMATTED_SECONDARY_PHONE,
  INSTAGRAM_URL,
  SECONDARY_PHONE,
} from '../config';
import { copy, Language } from '../i18n';
import { ContactForm } from './ContactForm';

interface ContactPageProps {
  language: Language;
}

export const ContactPage: FC<ContactPageProps> = ({ language }) => {
  const t = copy[language];

  return (
    <main className="flex-1 bg-white px-4 py-16 text-black sm:px-8 sm:py-20 lg:px-12">
      <section className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-black/50">
            Contact
          </div>
          <h1 className="mt-4 text-4xl font-medium uppercase leading-[0.98] tracking-tight sm:text-6xl">
            {t.startConversation}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-black/60">
            {t.contactIntro}
          </p>

          <div className="mt-10 space-y-3 border-t border-black/10 pt-6 text-sm text-black/75">
            <a className="block hover:text-black" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL.toUpperCase()}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-black" href={`tel:${CONTACT_PHONE}`}>
              <Phone className="h-4 w-4" />
              {FORMATTED_PHONE}
            </a>
            <a className="flex items-center gap-2 hover:text-black" href={`tel:${SECONDARY_PHONE}`}>
              <Phone className="h-4 w-4" />
              {FORMATTED_SECONDARY_PHONE}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-black" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" />
              @the_nexsus_
            </a>
            <a className="flex items-center gap-2 hover:text-black" href={AMARIS_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" />
              @amaris_from_nexsus
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm language={language} />
        </div>
      </section>
    </main>
  );
};

export default ContactPage;

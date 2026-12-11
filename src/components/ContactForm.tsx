import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { copy, type Language } from '../i18n';
import type { DivisionSlug } from '../insights';

interface ContactFormProps {
  language: Language;
  fixedDivision?: DivisionSlug;
}

export function ContactForm({ language, fixedDivision }: ContactFormProps) {
  const t = copy[language];
  const [division, setDivision] = useState('group');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ division: fixedDivision ?? division, name, organization, email, message, website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || t.contactError);

      setStatus(t.sentBody);
      setName('');
      setOrganization('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.contactError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="contact-page-website">
        Leave this field empty
      </label>
      <input
        id="contact-page-website"
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="space-y-7">
        {!fixedDivision && (
          <div>
            <label className="text-[11px] font-sans uppercase tracking-wider text-black">
              {t.selectDivision}
            </label>
            <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {[
                { id: 'projects', label: '01 / PROJECTS' },
                { id: 'technology', label: '02 / TECHNOLOGY & SOLUTIONS' },
                { id: 'amaris', label: '03 / AMARIS' },
                { id: 'ventures', label: '04 / VENTURES' },
                { id: 'group', label: t.groupLevel.toUpperCase() },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDivision(item.id)}
                  className={`border px-4 py-3 text-left uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    division === item.id
                      ? 'border-black bg-black text-white'
                      : 'border-black/20 text-black/70 hover:border-black hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-[11px] font-sans uppercase tracking-wider text-black/60">{t.nameLabel}</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border border-black/30 px-4 py-3 text-sm focus:outline-none focus:border-black" />
          </label>
          <label className="block">
            <span className="text-[11px] font-sans uppercase tracking-wider text-black/60">{t.organizationLabel}</span>
            <input value={organization} onChange={(e) => setOrganization(e.target.value)} className="mt-2 w-full border border-black/30 px-4 py-3 text-sm focus:outline-none focus:border-black" />
          </label>
        </div>

        <label className="block">
          <span className="text-[11px] font-sans uppercase tracking-wider text-black/60">{t.emailLabel}</span>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full border border-black/30 px-4 py-3 text-sm focus:outline-none focus:border-black" />
        </label>

        <label className="block">
          <span className="text-[11px] font-sans uppercase tracking-wider text-black/60">{t.messageLabel}</span>
          <textarea required minLength={2} rows={7} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-2 w-full resize-none border border-black/30 px-4 py-3 text-sm focus:outline-none focus:border-black" />
        </label>

        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {status ? <p className="text-sm text-black">{status}</p> : null}

        <p className="max-w-xl text-xs leading-relaxed text-black/55">
          {t.privacyNotice}{' '}
          <a className="underline underline-offset-2 hover:text-black" href="/privacy">
            {t.privacyPolicy}
          </a>
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 bg-black px-6 py-4 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-black/85 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          <span>{submitting ? t.submitting : t.submit}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

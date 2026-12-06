import { useEffect } from 'react';
import { getSettings } from '@/settings';
import { useLang } from '@/LanguageContext';

export default function PrivacyPage() {
  const { lang, t } = useLang();
  const settings = getSettings(lang);
  const privacy = settings.privacy;

  useEffect(() => { document.title = `${privacy.title} · La Favola`; }, [privacy.title]);

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="relative max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-bronze-400" />
            <span className="text-bronze-300 text-sm tracking-[0.3em] uppercase font-light">{t.nav.privacy}</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-bronze-400" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-light text-gradient-gold">{privacy.title}</h1>
        </div>
        <p className="text-bronze-200/70 leading-relaxed mb-12">{privacy.intro}</p>
        <div className="space-y-10">
          {privacy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl text-bronze-100 mb-4">{section.heading}</h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="whitespace-pre-line text-bronze-200/60 leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <a href="/impressum" className="mt-14 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-bronze-300 hover:text-bronze-100">{t.nav.impressum}</a>
      </div>
    </main>
  );
}

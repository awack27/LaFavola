import { useState } from 'react';
import { Cookie } from 'lucide-react';
import { useLang } from '@/LanguageContext';

const COOKIE_NAME = 'lafavola_cookie_ok';

export const hasCookieConsent = () => document.cookie.split('; ').some((c) => c.startsWith(`${COOKIE_NAME}=`));

export default function CookieBanner() {
  const { t } = useLang();
  const [visible, setVisible] = useState(() => !hasCookieConsent());
  if (!visible) return null;

  const accept = () => {
    document.cookie = `${COOKIE_NAME}=1; max-age=31536000; path=/; SameSite=Lax`;
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] p-4 md:p-6">
      <div className="mx-auto max-w-3xl rounded-2xl border border-bronze-400/20 bg-charcoal-950/95 backdrop-blur-md p-5 md:p-6 shadow-bronze-glow">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="w-5 h-5 mt-0.5 shrink-0 text-bronze-300" strokeWidth={1.5} />
            <p className="text-sm text-bronze-100/80 leading-relaxed">
              {t.privacyBanner.text}{' '}
              <a href="/datenschutz" className="underline underline-offset-2 text-bronze-300 hover:text-bronze-100">{t.privacyBanner.link}</a>
            </p>
          </div>
          <button onClick={accept} className="shrink-0 rounded-full bg-gradient-to-r from-bronze-300 via-gold-300 to-bronze-400 px-6 py-2.5 text-sm font-medium uppercase tracking-wider text-charcoal-950 transition-all hover:scale-105 hover:shadow-bronze-glow">
            {t.privacyBanner.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

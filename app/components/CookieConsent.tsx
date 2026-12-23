'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  getCookieConsent,
  OPEN_COOKIE_SETTINGS,
  saveCookieConsent,
} from '@/lib/cookie-consent';
import { useTranslation } from '@/lib/i18n';
import { localePath } from '@/lib/paths';

const Analytics = dynamic(() => import('./Analytics'), { ssr: false });

export default function CookieConsent() {
  const { t, locale } = useTranslation();
  const [consent, setConsent] = useState<boolean | null>();
  const [editing, setEditing] = useState(false);
  const open = consent === null || editing;

  const applyConsent = useCallback((next: boolean | null) => {
    if (consent && !next) {
      // Removing script tags alone cannot stop trackers already running.
      window.location.reload();
      return;
    }
    setConsent(next);
  }, [consent]);

  useEffect(() => {
    const sync = () => applyConsent(getCookieConsent());
    const show = () => setEditing(true);
    if (consent === undefined) sync();

    // Recheck the cookie after switching tabs or restoring a cached page.
    window.addEventListener('focus', sync);
    window.addEventListener('pageshow', sync);
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    return () => {
      window.removeEventListener('focus', sync);
      window.removeEventListener('pageshow', sync);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, show);
    };
  }, [applyConsent, consent]);

  function choose(accepted: boolean) {
    saveCookieConsent(accepted);
    setEditing(false);
    applyConsent(accepted);
  }

  return (
    <>
      {consent === true && <Analytics />}
      <section
        aria-label={t.cookieConsent.settings}
        className={`fixed inset-x-0 bottom-4 z-50 px-4 transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-lg sm:flex-row sm:items-center sm:gap-5 sm:rounded-full sm:py-3">
          <p className="grow text-sm text-[var(--muted)]">
            {t.cookieConsent.message}{' '}
            <Link href={localePath(locale, '/privacy/')} className="underline underline-offset-2">
              {t.footer.privacy}
            </Link>
          </p>
          <div className="flex shrink-0 gap-2 text-sm font-medium">
            <button
              type="button"
              className="pressable px-hover-opacity flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2.5"
              onClick={() => choose(false)}
            >
              {t.cookieConsent.reject}
            </button>
            <button
              type="button"
              className="pressable px-hover-opacity flex-1 rounded-full bg-[var(--accent)] px-4 py-2.5 text-[var(--accent-text)]"
              onClick={() => choose(true)}
            >
              {t.cookieConsent.accept}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

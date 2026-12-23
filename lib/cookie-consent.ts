import Cookies from 'js-cookie';

const CONSENT_COOKIE = 'cookie_consent_is_true';
export const OPEN_COOKIE_SETTINGS = 'promptix:open-cookie-settings';

export function getCookieConsent(): boolean | null {
  try {
    const value = Cookies.get(CONSENT_COOKIE);
    if (value === 'true') return true;
    if (value === 'false') return false;
  } catch {
    // Browsers can deny access to document.cookie.
  }
  return null;
}

export function saveCookieConsent(accepted: boolean) {
  try {
    Cookies.set(CONSENT_COOKIE, String(accepted), {
      expires: 365,
      sameSite: 'lax',
      secure: window.location.protocol === 'https:',
    });
  } catch {
    // The current page can still honor the choice without persisting it.
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

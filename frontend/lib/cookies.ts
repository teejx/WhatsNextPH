export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_KEY = 'whatsnextph_cookie_consent';
const LEGACY_CONSENT_KEY = 'nextph_cookie_consent';
export const OPEN_COOKIE_SETTINGS_EVENT = 'whatsnextph:open-cookie-settings';
export const COOKIE_CONSENT_UPDATED_EVENT = 'whatsnextph:cookie-consent-updated';

export const DEFAULT_COOKIE_PREFERENCES: Omit<CookiePreferences, 'essential' | 'updatedAt'> = {
  preferences: true,
  analytics: false,
  marketing: false,
};

/**
 * Read saved cookie preferences from localStorage (migrating legacy string values if present).
 */
export function getCookiePreferences(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
      if (typeof parsed === 'object' && parsed !== null) {
        return {
          essential: true,
          preferences: Boolean(parsed.preferences),
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        };
      }
    }

    // Migrate legacy consent value if present
    const legacy = window.localStorage.getItem(LEGACY_CONSENT_KEY);
    if (legacy === 'all' || legacy === 'essential') {
      const migrated = saveCookiePreferences({
        preferences: legacy === 'all',
        analytics: legacy === 'all',
        marketing: legacy === 'all',
      });
      window.localStorage.removeItem(LEGACY_CONSENT_KEY);
      return migrated;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Persist cookie preferences and broadcast an update event for listeners.
 */
export function saveCookiePreferences(
  input: Omit<CookiePreferences, 'essential' | 'updatedAt'>
): CookiePreferences {
  const prefs: CookiePreferences = {
    essential: true,
    preferences: Boolean(input.preferences),
    analytics: Boolean(input.analytics),
    marketing: Boolean(input.marketing),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(prefs));
      window.localStorage.removeItem(LEGACY_CONSENT_KEY);
      window.dispatchEvent(new CustomEvent<CookiePreferences>(COOKIE_CONSENT_UPDATED_EVENT, { detail: prefs }));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  return prefs;
}

/**
 * Open the Cookie Preferences modal from anywhere in the app (e.g., Footer).
 */
export function openCookieSettings(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
  }
}

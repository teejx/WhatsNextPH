/**
 * Return the normalized canonical site URL without any trailing slash.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://whatsnextph.com';
  return raw.trim().replace(/\/+$/, '');
}

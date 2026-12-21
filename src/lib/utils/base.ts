/**
 * Prefix an app-local path with Astro's configured deployment base.
 *
 * External URLs, protocol-relative URLs, and in-page fragments are left alone.
 * The helper is idempotent, so an already-prefixed path is not prefixed twice.
 */
export function withBase(path: string): string {
  if (!path) return path;

  // Preserve external schemes (https:, mailto:, tel:, data:), protocol-relative URLs,
  // and in-page fragment links.
  if (/^[a-z][a-z\d+.-]*:/i.test(path) || path.startsWith('//') || path.startsWith('#')) {
    return path;
  }

  const baseValue = import.meta.env.BASE_URL || '/';
  const base = `/${baseValue.replace(/^\/+|\/+$/g, '')}`;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  if (base === '/') return cleanPath;

  // Avoid adding the deployment prefix more than once.
  if (
    cleanPath === base ||
    cleanPath.startsWith(`${base}/`) ||
    cleanPath.startsWith(`${base}?`) ||
    cleanPath.startsWith(`${base}#`)
  ) {
    return cleanPath;
  }

  return `${base}${cleanPath}`;
}

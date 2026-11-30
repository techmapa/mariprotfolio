/**
 * Turns a public path like '/images/x.webp' into one that works wherever the site is hosted:
 * '/images/x.webp' on a custom domain, '/mariprotfolio/images/x.webp' on GitHub Pages.
 * External URLs (https://…) are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}

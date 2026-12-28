import type { AdminTab, MenuCategoryId, PageRoute } from '../types';

export interface ParsedRoute {
  page: PageRoute;
  menuCategory: MenuCategoryId | 'all';
  adminTab: AdminTab;
}

export const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export function resolveAssetPath(assetPath?: string): string | undefined {
  if (!assetPath) return assetPath;
  if (
    assetPath.startsWith('data:') ||
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('blob:')
  ) {
    return assetPath;
  }

  const normalized = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  if (BASE_URL !== '/' && assetPath.startsWith(BASE_URL)) {
    return assetPath;
  }
  return `${BASE_URL}${normalized}`;
}

export function buildPath(
  page: PageRoute,
  options?: {
    category?: MenuCategoryId | 'all';
    adminTab?: AdminTab;
    editItemId?: string | null;
  }
): string {
  switch (page) {
    case 'home':
      return `${BASE_URL}index.html`;
    case 'menu':
      if (options?.category && options.category !== 'all') {
        return `${BASE_URL}menu.html?category=${encodeURIComponent(
          options.category
        )}`;
      }
      return `${BASE_URL}menu.html`;
    case 'beans':
      return `${BASE_URL}beans.html`;
    case 'about':
      return `${BASE_URL}about.html`;
    case 'gallery':
      return `${BASE_URL}gallery.html`;
    case 'contact':
      return `${BASE_URL}contact.html`;
    case 'admin': {
      const tab = options?.adminTab ?? 'overview';
      const fileName =
        tab === 'overview' ? 'admin.html' : `admin-${tab}.html`;
      const base = `${BASE_URL}${fileName}`;
      if (options?.editItemId && tab === 'products') {
        return `${base}?edit=${encodeURIComponent(options.editItemId)}`;
      }
      return base;
    }
    default:
      return `${BASE_URL}index.html`;
  }
}

export function navigateToPage(
  page: PageRoute,
  options?: {
    category?: MenuCategoryId | 'all';
    adminTab?: AdminTab;
    editItemId?: string | null;
  }
): void {
  window.location.href = buildPath(page, options);
}

export function getQueryParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key);
}

// Allow natural browser full-page navigation on every <a> tag
export function shouldInterceptAnchorClick(
  _event: React.MouseEvent<HTMLAnchorElement>
): boolean {
  return false;
}

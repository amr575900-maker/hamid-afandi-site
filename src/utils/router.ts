import type { AdminTab, MenuCategoryId, PageRoute } from '../types';

export interface ParsedRoute {
  page: PageRoute;
  menuCategory: MenuCategoryId | 'all';
  adminTab: AdminTab;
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
      return '/index.html';
    case 'menu':
      if (options?.category && options.category !== 'all') {
        return `/menu.html?category=${encodeURIComponent(options.category)}`;
      }
      return '/menu.html';
    case 'beans':
      return '/beans.html';
    case 'about':
      return '/about.html';
    case 'gallery':
      return '/gallery.html';
    case 'contact':
      return '/contact.html';
    case 'admin': {
      const tab = options?.adminTab ?? 'overview';
      const base =
        tab === 'overview' ? '/admin.html' : `/admin-${tab}.html`;
      if (options?.editItemId && tab === 'products') {
        return `${base}?edit=${encodeURIComponent(options.editItemId)}`;
      }
      return base;
    }
    default:
      return '/index.html';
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

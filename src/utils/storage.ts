import { INITIAL_CONTENT_STATE } from '../data/brandData';
import type { SiteContentState } from '../types';
import { resolveAssetPath } from './router';

const STORAGE_KEY = 'hamid-afandi-site-content-v1';
const LANG_KEY = 'hamid-afandi-lang-v1';

export function loadLanguage(): 'ar' | 'en' {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export function saveLanguage(lang: 'ar' | 'en'): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
}

export function loadSiteContent(): SiteContentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CONTENT_STATE;
    const parsed = JSON.parse(raw) as Partial<SiteContentState>;
    const rawCategories =
      Array.isArray(parsed.categories) && parsed.categories.length > 0
        ? parsed.categories
        : INITIAL_CONTENT_STATE.categories;
    const rawMenuItems =
      Array.isArray(parsed.menuItems) && parsed.menuItems.length > 0
        ? parsed.menuItems
        : INITIAL_CONTENT_STATE.menuItems;
    const rawGalleryItems =
      Array.isArray(parsed.galleryItems) && parsed.galleryItems.length > 0
        ? parsed.galleryItems
        : INITIAL_CONTENT_STATE.galleryItems;

    return {
      settings: {
        ...INITIAL_CONTENT_STATE.settings,
        ...(parsed.settings ?? {}),
      },
      categories: rawCategories.map((cat) => ({
        ...cat,
        coverImage: resolveAssetPath(cat.coverImage),
      })),
      menuItems: rawMenuItems.map((item) => ({
        ...item,
        image: resolveAssetPath(item.image),
      })),
      galleryItems: rawGalleryItems.map((g) => ({
        ...g,
        image: resolveAssetPath(g.image),
      })),
    };
  } catch {
    return INITIAL_CONTENT_STATE;
  }
}

export function saveSiteContent(state: SiteContentState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetSiteContent(): SiteContentState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return INITIAL_CONTENT_STATE;
}

export function exportSiteContentJson(state: SiteContentState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'hamid-afandi-approved-content.json';
  anchor.click();
  URL.revokeObjectURL(url);
}

import React, { useEffect, useState } from 'react';
import type {
  AdminTab,
  BusinessSettings,
  GalleryItem,
  Language,
  MenuCategory,
  MenuCategoryId,
  MenuItem,
  PageRoute,
  SiteContentState,
} from '../types';
import { getQueryParam, navigateToPage } from '../utils/router';
import {
  loadLanguage,
  loadSiteContent,
  resetSiteContent,
  saveLanguage,
  saveSiteContent,
} from '../utils/storage';
import { AboutPage } from './AboutPage';
import { AdminDashboard } from './AdminDashboard';
import { BeansPage } from './BeansPage';
import { ContactPage } from './ContactPage';
import { Footer } from './Footer';
import { GalleryPage } from './GalleryPage';
import { Header } from './Header';
import { HomePage } from './HomePage';
import { MenuPage } from './MenuPage';

interface StandalonePageProps {
  page: PageRoute;
  adminTab?: AdminTab;
}

const ADMIN_TITLES: Record<AdminTab, { ar: string; en: string }> = {
  overview: {
    ar: 'لوحة إدارة المالك | حميد أفندي',
    en: 'Admin Overview | Hamid Afandi',
  },
  products: {
    ar: 'إدارة المنتجات والأسعار | حميد أفندي',
    en: 'Manage Products & Prices | Hamid Afandi',
  },
  categories: {
    ar: 'إدارة الأقسام | حميد أفندي',
    en: 'Manage Categories | Hamid Afandi',
  },
  contact: {
    ar: 'إدارة التواصل والسوشيال | حميد أفندي',
    en: 'Manage Contact & Social | Hamid Afandi',
  },
  brand: {
    ar: 'إدارة الشعار والخريطة والمعرض | حميد أفندي',
    en: 'Manage Logo, Map & Gallery | Hamid Afandi',
  },
};

const PAGE_TITLES: Record<PageRoute, { ar: string; en: string }> = {
  home: {
    ar: 'حميد أفندي | Hamid Afandi — أصالة القهوة في كل فنجان',
    en: 'Hamid Afandi | Turkish Coffee, Espresso & Desserts in Nabaroh',
  },
  menu: {
    ar: 'منيو حميد أفندي | القائمة الكاملة والأسعار',
    en: 'Full Menu | Hamid Afandi',
  },
  beans: {
    ar: 'البن بالوزن | حميد أفندي',
    en: 'Coffee Beans | Hamid Afandi',
  },
  about: {
    ar: 'حكاية حميد أفندي | نبروه، الدقهلية',
    en: 'About Us | Hamid Afandi',
  },
  gallery: {
    ar: 'معرض الصور | حميد أفندي',
    en: 'Gallery | Hamid Afandi',
  },
  contact: {
    ar: 'تواصل معنا والموقع | حميد أفندي',
    en: 'Contact & Location | Hamid Afandi',
  },
  admin: ADMIN_TITLES.overview,
};

export const StandalonePage: React.FC<StandalonePageProps> = ({
  page,
  adminTab = 'overview',
}) => {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [content, setContent] = useState<SiteContentState>(() =>
    loadSiteContent()
  );

  const initialCategory = (getQueryParam('category') || 'all') as
    | MenuCategoryId
    | 'all';
  const initialEditItemId = getQueryParam('edit');

  // Sync direction, language, and document title
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    saveLanguage(lang);

    document.title =
      page === 'admin' ? ADMIN_TITLES[adminTab][lang] : PAGE_TITLES[page][lang];
  }, [lang, page, adminTab]);

  // Persist content updates automatically
  useEffect(() => {
    saveSiteContent(content);
  }, [content]);

  // Keep multiple open tabs synced live
  useEffect(() => {
    const onStorage = () => {
      setContent(loadSiteContent());
      setLang(loadLanguage());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggleLang = () =>
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  const handleNavigate = (target: PageRoute, category?: MenuCategoryId) => {
    navigateToPage(target, { category });
  };

  const handleOpenAdmin = (tab: AdminTab = 'overview') => {
    navigateToPage('admin', { adminTab: tab });
  };

  const handleEditItem = (item: MenuItem) => {
    navigateToPage('admin', { adminTab: 'products', editItemId: item.id });
  };

  const handleUpdateSettings = (patch: Partial<BusinessSettings>) => {
    setContent((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleUpdateMenuItems = (menuItems: MenuItem[]) => {
    setContent((prev) => ({ ...prev, menuItems }));
  };

  const handleUpdateCategories = (categories: MenuCategory[]) => {
    setContent((prev) => ({ ...prev, categories }));
  };

  const handleUpdateGallery = (galleryItems: GalleryItem[]) => {
    setContent((prev) => ({ ...prev, galleryItems }));
  };

  const handleResetAll = () => {
    setContent(resetSiteContent());
  };

  if (page === 'admin') {
    return (
      <AdminDashboard
        lang={lang}
        onToggleLang={handleToggleLang}
        content={content}
        activeTab={adminTab}
        onChangeTab={(tab) => navigateToPage('admin', { adminTab: tab })}
        initialEditItemId={initialEditItemId}
        onUpdateSettings={handleUpdateSettings}
        onUpdateMenuItems={handleUpdateMenuItems}
        onUpdateCategories={handleUpdateCategories}
        onUpdateGallery={handleUpdateGallery}
        onResetAll={handleResetAll}
        onBackToSite={() => navigateToPage('home')}
        onClearInitialEditItem={() => {
          if (window.location.search) {
            window.history.replaceState({}, '', window.location.pathname);
          }
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5E9] text-[#171311]">
      <Header
        currentPage={page}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={handleToggleLang}
        logoDataUrl={content.settings.logoDataUrl}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            lang={lang}
            content={content}
            onNavigate={handleNavigate}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
        {page === 'menu' && (
          <MenuPage
            lang={lang}
            content={content}
            initialCategory={initialCategory}
            onEditItem={handleEditItem}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
        {page === 'beans' && (
          <BeansPage
            lang={lang}
            content={content}
            onEditItem={handleEditItem}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
        {page === 'about' && (
          <AboutPage
            lang={lang}
            logoDataUrl={content.settings.logoDataUrl}
            categories={content.categories}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'gallery' && (
          <GalleryPage
            lang={lang}
            content={content}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
        {page === 'contact' && (
          <ContactPage
            lang={lang}
            content={content}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
      </main>

      <Footer
        lang={lang}
        settings={content.settings}
        categories={content.categories}
        onNavigate={handleNavigate}
        onOpenAdmin={() => handleOpenAdmin('overview')}
      />
    </div>
  );
};

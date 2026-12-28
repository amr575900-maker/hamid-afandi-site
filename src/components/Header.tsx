import React, { useState } from 'react';
import { Globe, Menu, Settings, X } from 'lucide-react';
import type { Language, PageRoute } from '../types';
import { buildPath, shouldInterceptAnchorClick } from '../utils/router';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onToggleLang: () => void;
  logoDataUrl: string | null;
}

const NAV_ITEMS: { id: PageRoute; ar: string; en: string }[] = [
  { id: 'home', ar: 'الرئيسية', en: 'Home' },
  { id: 'menu', ar: 'المنيو', en: 'Menu' },
  { id: 'beans', ar: 'البن', en: 'Coffee Beans' },
  { id: 'about', ar: 'حكايتنا', en: 'About Us' },
  { id: 'gallery', ar: 'المعرض', en: 'Gallery' },
  { id: 'contact', ar: 'تواصل معنا', en: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  lang,
  onToggleLang,
  logoDataUrl,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute
  ) => {
    if (shouldInterceptAnchorClick(event)) {
      event.preventDefault();
      onNavigate(page);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#171311]/95 backdrop-blur-md border-b border-[#B77A45]/25 text-[#FFF5E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark */}
        <a
          href={buildPath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77A45] rounded-full"
        >
          <BrandLogo logoDataUrl={logoDataUrl} size="sm" variant="dark" />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FFF5E9] whitespace-nowrap shrink-0">
            {lang === 'ar' ? 'حميد أفندي' : 'Hamid Afandi'}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={buildPath(item.id)}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77A45] rounded ${
                  active
                    ? 'text-[#F8DFC5]'
                    : 'text-[#FFF5E9]/75 hover:text-[#FFF5E9]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-0.5 bg-[#B77A45] transition-transform duration-200 origin-center ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Admin page link + Language toggle + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildPath('admin')}
            onClick={(e) => handleLinkClick(e, 'admin')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 text-[#F8DFC5]/85 hover:text-[#FFF5E9] hover:bg-[#FFF5E9]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77A45]"
            aria-label={lang === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}
            title={lang === 'ar' ? 'لوحة إدارة المالك' : 'Owner Admin Panel'}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>{lang === 'ar' ? 'الإدارة' : 'Admin'}</span>
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium border border-[#B77A45]/50 text-[#F8DFC5] hover:bg-[#B77A45] hover:text-[#171311] transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77A45]"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F8DFC5] hover:text-[#FFF5E9] border border-[#B77A45]/35 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77A45]"
            aria-label={lang === 'ar' ? 'القائمة' : 'Toggle menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#171311] border-t border-[#B77A45]/20 px-4 py-4">
          <nav className="flex flex-col divide-y divide-[#F8DFC5]/10">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildPath(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium text-start transition-colors ${
                    active
                      ? 'text-[#B77A45] font-bold'
                      : 'text-[#FFF5E9]/85 hover:text-[#F8DFC5]'
                  }`}
                >
                  {lang === 'ar' ? item.ar : item.en}
                </a>
              );
            })}
            <a
              href={buildPath('admin')}
              onClick={(e) => handleLinkClick(e, 'admin')}
              className="py-3.5 text-base font-medium text-start transition-colors flex items-center gap-2 text-[#F8DFC5]"
            >
              <Settings className="w-4 h-4" />
              <span>{lang === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  SlidersHorizontal,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import {
  formatEgyptianPhoneForIntl,
  formatWhatsappNumber,
} from '../data/brandData';
import type {
  BusinessSettings,
  Language,
  MenuCategory,
  MenuCategoryId,
  PageRoute,
} from '../types';
import { buildPath, shouldInterceptAnchorClick } from '../utils/router';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  settings: BusinessSettings;
  categories: MenuCategory[];
  onNavigate: (page: PageRoute, category?: MenuCategoryId) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  settings,
  categories,
  onNavigate,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const confirmedPhone =
    settings.phoneConfirmed && settings.officialPhone.trim()
      ? formatEgyptianPhoneForIntl(settings.officialPhone)
      : '';
  const confirmedWa =
    settings.whatsappConfirmed && settings.officialWhatsapp.trim()
      ? formatWhatsappNumber(settings.officialWhatsapp)
      : '';

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    category?: MenuCategoryId
  ) => {
    if (shouldInterceptAnchorClick(e)) {
      e.preventDefault();
      onNavigate(page, category);
    }
  };

  return (
    <footer className="bg-[#171311] text-[#FFF5E9] border-t border-[#B77A45]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F8DFC5]/15">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo logoDataUrl={settings.logoDataUrl} size="md" variant="dark" />
              <div>
                <div className="font-display text-2xl font-bold text-[#F8DFC5] leading-tight">
                  حميد أفندي
                </div>
                <div className="text-xs tracking-[0.16em] uppercase text-[#B77A45] font-medium">
                  HAMID AFANDI
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FFF5E9]/70 max-w-xs">
              {isAr
                ? 'حميد أفندي وجهتك للاستمتاع بالقهوة التركي والمختصة والمشروبات والحلويات والبن في نبروه، الدقهلية.'
                : 'Your destination in Nabaroh, Dakahlia for Turkish coffee, specialty drinks, desserts, and coffee beans.'}
            </p>
            <a
              href={buildPath('admin')}
              onClick={(e) => {
                if (shouldInterceptAnchorClick(e)) {
                  e.preventDefault();
                  onOpenAdmin();
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F8DFC5] border border-[#B77A45]/45 hover:bg-[#B77A45] hover:text-[#171311] rounded-md transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {isAr ? 'لوحة إدارة المالك' : 'Owner Admin Panel'}
              </span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#F8DFC5] mb-4">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF5E9]/75">
              {[
                { id: 'home' as PageRoute, ar: 'الرئيسية', en: 'Home' },
                { id: 'menu' as PageRoute, ar: 'المنيو الكامل', en: 'Full Menu' },
                { id: 'beans' as PageRoute, ar: 'البن بالوزن', en: 'Coffee Beans' },
                { id: 'about' as PageRoute, ar: 'حكاية حميد أفندي', en: 'About Us' },
                { id: 'gallery' as PageRoute, ar: 'المعرض', en: 'Gallery' },
                { id: 'contact' as PageRoute, ar: 'تواصل معنا', en: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={buildPath(link.id)}
                    onClick={(e) => handleLink(e, link.id)}
                    className="hover:text-[#B77A45] transition-colors"
                  >
                    {isAr ? link.ar : link.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#F8DFC5] mb-4">
              {isAr ? 'أقسام المنيو' : 'Menu Categories'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF5E9]/75">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={buildPath('menu', { category: cat.id })}
                    onClick={(e) => handleLink(e, 'menu', cat.id)}
                    className="hover:text-[#B77A45] transition-colors text-start"
                  >
                    {isAr ? cat.nameAr : cat.nameEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Confirmed Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F8DFC5]">
              {isAr ? 'الموقع والتواصل' : 'Location & Contact'}
            </h3>
            <div className="space-y-3 text-sm text-[#FFF5E9]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B77A45] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'أمام كوبري نشا، نبروه، الدقهلية، مصر'
                    : 'In front of Nasha Bridge, Nabaroh, Dakahlia, Egypt'}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B77A45] shrink-0 mt-0.5" />
                {confirmedPhone ? (
                  <a
                    href={`tel:${confirmedPhone}`}
                    dir="ltr"
                    className="hover:text-[#B77A45] transition-colors tabular-nums"
                  >
                    {confirmedPhone}
                  </a>
                ) : (
                  <span className="text-[#F8DFC5]/60">
                    {isAr
                      ? 'رقم الهاتف بانتظار تأكيد المالك'
                      : 'Phone pending owner confirmation'}
                  </span>
                )}
              </div>

              {confirmedWa && (
                <div className="flex items-start gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#B77A45] shrink-0 mt-0.5" />
                  <a
                    href={`https://wa.me/${confirmedWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="hover:text-[#B77A45] transition-colors tabular-nums"
                  >
                    WhatsApp
                  </a>
                </div>
              )}

              {settings.businessEmail.trim() && (
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#B77A45] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${settings.businessEmail.trim()}`}
                    dir="ltr"
                    className="hover:text-[#B77A45] transition-colors break-all"
                  >
                    {settings.businessEmail.trim()}
                  </a>
                </div>
              )}

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#B77A45] hover:text-[#F8DFC5] transition-colors pt-1"
              >
                <span>{isAr ? 'احصل على الاتجاهات' : 'Get Directions'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Confirmed Social Links */}
            {(settings.facebookUrl || settings.instagramUrl || settings.tiktokUrl) && (
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#F8DFC5]/80">
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B77A45] transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B77A45] transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {settings.tiktokUrl && (
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B77A45] transition-colors"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF5E9]/55">
          <p dir="ltr">© 2026 Hamid Afandi. All Rights Reserved.</p>
          <p>
            {isAr
              ? 'نسخة جاهزة لمراجعة المالك واعتماد البيانات قبل النشر الرسمي'
              : 'Prepared for owner review and approval prior to publication'}
          </p>
        </div>
      </div>
    </footer>
  );
};

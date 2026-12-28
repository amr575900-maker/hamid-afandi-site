import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MapPin,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  formatEgyptianPhoneForIntl,
  formatPrice,
} from '../data/brandData';
import type {
  AdminTab,
  GalleryItem,
  Language,
  MenuCategoryId,
  MenuItem,
  PageRoute,
  SiteContentState,
} from '../types';
import { BrandLogo } from './BrandLogo';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  lang: Language;
  content: SiteContentState;
  onNavigate: (page: PageRoute, category?: MenuCategoryId) => void;
  onOpenAdmin: (tab?: AdminTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  content,
  onNavigate,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const { settings, categories, menuItems, galleryItems } = content;

  const getCategoryLabel = (id: MenuCategoryId) => {
    const cat = categories.find((c) => c.id === id);
    return cat ? (isAr ? cat.nameAr : cat.nameEn) : '';
  };

  const featuredCoffee = menuItems
    .filter((i) => i.categoryId === 'turkish' || i.categoryId === 'espresso')
    .filter((i) => i.featured)
    .slice(0, 4);

  const featuredDrinks = menuItems
    .filter((i) => i.categoryId === 'matcha-boba' || i.categoryId === 'hot-drinks')
    .filter((i) => i.featured || i.id === 'hot-8' || i.id === 'matcha-1')
    .slice(0, 3);

  const featuredDesserts = menuItems
    .filter((i) => i.categoryId === 'waffles-pancakes')
    .filter((i) => i.featured)
    .slice(0, 3);

  const beansList = menuItems.filter((i) => i.categoryId === 'coffee-beans');
  const previewGallery: GalleryItem[] = galleryItems.filter((g) => g.image).slice(0, 6);

  const confirmedPhone =
    settings.phoneConfirmed && settings.officialPhone.trim()
      ? formatEgyptianPhoneForIntl(settings.officialPhone)
      : '';

  return (
    <div>
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center bg-[#171311] text-[#FFF5E9] overflow-hidden">
        <img
          src={BRAND_IMAGES.hero}
          alt={
            isAr
              ? 'فنجان قهوة تركي تقليدي على طاولة خشبية بإضاءة دافئة'
              : 'Traditional Turkish coffee cup on a wooden table in warm lighting'
          }
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171311] via-[#171311]/55 to-[#171311]/45"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#171311]/90 via-[#171311]/55 to-transparent'
              : 'bg-gradient-to-r from-[#171311]/90 via-[#171311]/55 to-transparent'
          }`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
          <div className="max-w-2xl space-y-6 animate-fade-up">
            <div className="flex items-center gap-4">
              <BrandLogo logoDataUrl={settings.logoDataUrl} size="md" variant="dark" />
              <div className="text-sm text-[#F8DFC5] font-medium">
                <span>{isAr ? 'نبروه، الدقهلية' : 'Nabaroh, Dakahlia'}</span>
                <span className="mx-2 text-[#B77A45]" aria-hidden="true">
                  ·
                </span>
                <span>{isAr ? 'أمام كوبري نشا' : 'In front of Nasha Bridge'}</span>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#FFF5E9] leading-[1.2] text-balance">
              {isAr
                ? 'حميد أفندي.. أصالة القهوة في كل فنجان'
                : 'Hamid Afandi.. Heritage of Coffee in Every Cup'}
            </h1>

            <p className="text-lg sm:text-xl text-[#F8DFC5]/90 leading-relaxed max-w-xl">
              {isAr
                ? 'تجربة قهوة مميزة تجمع بين الأصالة والمذاق الفريد.'
                : 'A distinctive coffee experience uniting timeless heritage with unique flavor.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#B77A45] hover:bg-[#F8DFC5] text-[#171311] font-bold text-base rounded-md transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>{isAr ? 'اكتشف المنيو' : 'Explore Menu'}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#F8DFC5]/60 hover:bg-[#FFF5E9] hover:text-[#171311] text-[#FFF5E9] font-medium text-base rounded-md transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>{isAr ? 'تواصل معنا' : 'Contact Us'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Coffee & Espresso */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#B77A45]">
              {isAr ? 'مختارات المنيو' : 'Featured Selections'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
              {isAr
                ? 'القهوة التركي والإسبريسو'
                : 'Turkish Coffee & Espresso'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu', 'turkish')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#563522] hover:text-[#B77A45] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>{isAr ? 'عرض المنيو الكامل' : 'View Full Menu'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCoffee.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              categoryLabel={getCategoryLabel(item.categoryId)}
              lang={lang}
              settings={settings}
              onRequestWhatsappSetup={() => onOpenAdmin('contact')}
            />
          ))}
        </div>
      </section>

      {/* 3. Popular Drinks & Waffles / Desserts */}
      <section className="bg-[#F8DFC5]/55 border-y border-[#563522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
          {/* Desserts */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#B77A45]">
                  {isAr ? 'الحلويات' : 'Desserts'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
                  {isAr ? 'الوافل والبان كيك' : 'Waffles & Mini Pancakes'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu', 'waffles-pancakes')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#563522] hover:text-[#B77A45] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <span>{isAr ? 'كل الحلويات' : 'All Desserts'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredDesserts.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  categoryLabel={getCategoryLabel(item.categoryId)}
                  lang={lang}
                  settings={settings}
                  onRequestWhatsappSetup={() => onOpenAdmin('contact')}
                />
              ))}
            </div>
          </div>

          {/* Popular Hot & Cold Drinks */}
          <div className="pt-12 border-t border-[#563522]/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#B77A45]">
                  {isAr ? 'مشروبات مميزة' : 'Popular Drinks'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
                  {isAr
                    ? 'الماتشا والبوبا والمشروبات الساخنة'
                    : 'Matcha, Boba & Hot Drinks'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu', 'matcha-boba')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#563522] hover:text-[#B77A45] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <span>{isAr ? 'استعرض المشروبات' : 'Browse Drinks'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredDrinks.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  categoryLabel={getCategoryLabel(item.categoryId)}
                  lang={lang}
                  settings={settings}
                  onRequestWhatsappSetup={() => onOpenAdmin('contact')}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Coffee Beans Collection Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[340px] bg-[#171311]">
            <img
              src={BRAND_IMAGES.beans}
              alt={isAr ? 'توليفات بن حميد أفندي' : 'Hamid Afandi coffee beans'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'البن بالوزن' : 'Coffee Beans'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
                {isAr ? 'تشكيلة بن حميد أفندي' : 'Coffee Beans Collection'}
              </h2>
              <p className="text-sm text-[#563522]">
                {(isAr ? settings.beansWeightUnitAr : settings.beansWeightUnitEn) ||
                  (isAr
                    ? 'الأسعار معروضة كما وردت من القائمة — بانتظار تأكيد وحدة الوزن من المالك.'
                    : 'Prices displayed exactly as supplied — weight unit pending owner confirmation.')}
              </p>
            </div>

            <div className="divide-y divide-[#563522]/15 border-y border-[#563522]/15">
              {beansList.map((bean: MenuItem) => (
                <div
                  key={bean.id}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <span className="font-display text-xl font-bold text-[#171311]">
                    {isAr ? bean.nameAr : bean.nameEn}
                  </span>
                  <span className="text-lg font-bold text-[#563522] tabular-nums whitespace-nowrap">
                    {formatPrice(bean.price ?? 0, lang)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('beans')}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] font-medium rounded-md transition-colors cursor-pointer"
              >
                <span>{isAr ? 'تصفح صفحة البن' : 'View Coffee Beans'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. About Us Section ("حكاية حميد أفندي") */}
      <section className="bg-[#171311] text-[#FFF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <BrandLogo logoDataUrl={settings.logoDataUrl} size="lg" variant="dark" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F8DFC5] text-balance">
              {isAr ? 'حكاية حميد أفندي' : 'The Story of Hamid Afandi'}
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed text-[#FFF5E9]/85">
              {isAr
                ? 'حميد أفندي وجهتك للاستمتاع بالقهوة والمشروبات والحلويات في أجواء تجمع بين الأصالة والتميز. اكتشف تشكيلتنا من القهوة التركي والإسبريسو والمشروبات الساخنة والباردة والوافل والبان كيك.'
                : 'Hamid Afandi is your destination to enjoy coffee, drinks, and desserts in an atmosphere uniting authenticity and distinction. Discover our selection of Turkish coffee, espresso, hot and cold drinks, waffles, and pancakes.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#B77A45] hover:text-[#F8DFC5] transition-colors cursor-pointer"
              >
                <span>{isAr ? 'اقرأ المزيد عنا' : 'Learn More About Us'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#B77A45]">
              {isAr ? 'المعرض' : 'Gallery'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
              {isAr ? 'لقطات من أجواء حميد أفندي' : 'Visual Showcase'}
            </h2>
            <p className="text-xs text-[#563522]/80">
              {isAr
                ? 'صور استعراضية توضيحية إلى حين رفع الصور الحقيقية للمكان.'
                : 'Illustrative studio imagery until actual café photographs are supplied.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#563522] hover:text-[#B77A45] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>{isAr ? 'افتح المعرض' : 'Open Gallery'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {previewGallery.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onNavigate('gallery')}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F8DFC5]/50 cursor-pointer text-start"
            >
              <img
                src={g.image}
                alt={isAr ? g.titleAr : g.titleEn}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ objectPosition: g.imagePosition ?? 'center center' }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171311]/80 via-transparent to-transparent flex items-end p-4">
                <span className="font-display text-base sm:text-lg font-bold text-[#FFF5E9]">
                  {isAr ? g.titleAr : g.titleEn}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Location & Contact Preview */}
      <section className="bg-[#F8DFC5]/60 border-t border-[#563522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'زورونا' : 'Visit Us'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
                {isAr ? 'موقعنا والتواصل معنا' : 'Location & Contact'}
              </h2>
              <div className="space-y-2 text-[#563522] text-base">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'أمام كوبري نشا، نبروه، الدقهلية، مصر'
                      : 'In front of Nasha Bridge, Nabaroh, Dakahlia, Egypt'}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-5 h-5 text-[#B77A45] shrink-0" />
                  {confirmedPhone ? (
                    <a
                      href={`tel:${confirmedPhone}`}
                      dir="ltr"
                      className="font-bold text-[#171311] hover:text-[#B77A45] tabular-nums"
                    >
                      {confirmedPhone}
                    </a>
                  ) : (
                    <span className="text-sm text-[#563522]/85">
                      {isAr
                        ? 'أرقام التواصل بانتظار اعتماد المالك الرسمي قبل النشر.'
                        : 'Official contact numbers pending owner verification.'}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] font-medium rounded-md transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'احصل على الاتجاهات' : 'Get Directions'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#563522]/40 hover:bg-[#FFF5E9] text-[#171311] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{isAr ? 'صفحة التواصل والخريطة' : 'Contact & Map'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAdmin('brand')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#563522] hover:text-[#171311] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{isAr ? 'لوحة إدارة المالك ورفع الشعار' : 'Owner Admin Panel'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

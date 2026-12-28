import React, { useMemo, useState } from 'react';
import { Camera, ImagePlus, X } from 'lucide-react';
import type { AdminTab, GalleryCategoryId, GalleryItem, Language, SiteContentState } from '../types';

interface GalleryPageProps {
  lang: Language;
  content: SiteContentState;
  onOpenAdmin: (tab?: AdminTab) => void;
}

const GALLERY_TABS: { id: GalleryCategoryId; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'coffee', ar: 'القهوة', en: 'Coffee' },
  { id: 'hot-drinks', ar: 'المشروبات الساخنة', en: 'Hot Drinks' },
  { id: 'cold-drinks', ar: 'المشروبات الباردة', en: 'Cold Drinks' },
  { id: 'waffles-pancakes', ar: 'الوافل والبان كيك', en: 'Waffles & Pancakes' },
  { id: 'coffee-beans', ar: 'البن', en: 'Coffee Beans' },
  { id: 'interior', ar: 'المكان من الداخل', en: 'Café Interior' },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  lang,
  content,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategoryId>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    return content.galleryItems.filter(
      (item) => selectedCategory === 'all' || item.category === selectedCategory
    );
  }, [content.galleryItems, selectedCategory]);

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Banner */}
      <section className="bg-[#171311] text-[#FFF5E9] border-b border-[#B77A45]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'معرض الصور' : 'Photo Gallery'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F8DFC5]">
                {isAr ? 'معرض حميد أفندي' : 'Hamid Afandi Gallery'}
              </h1>
              <p className="text-sm sm:text-base text-[#FFF5E9]/75 leading-relaxed">
                {isAr
                  ? 'الصور الحالية صور استعراضية توضيحية مؤقتة لحين تزويد الموقع بالصور الحقيقية من داخل حميد أفندي.'
                  : 'Current imagery consists of illustrative studio previews until actual photographs of Hamid Afandi are uploaded.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAdmin('brand')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#B77A45] text-[#171311] hover:bg-[#F8DFC5] rounded-md transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span>{isAr ? 'رفع صور المكان الحقيقية' : 'Upload Actual Photos'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="border-b border-[#563522]/15 bg-[#FFF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          {GALLERY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-[#171311] text-[#FFF5E9]'
                  : 'bg-[#F8DFC5]/60 text-[#563522] hover:bg-[#F8DFC5]'
              }`}
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group bg-[#FFF5E9] border border-[#563522]/15 rounded-xl overflow-hidden flex flex-col"
            >
              {item.image ? (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8DFC5]/50 cursor-pointer block"
                >
                  <img
                    src={item.image}
                    alt={isAr ? item.titleAr : item.titleEn}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.imagePosition ?? 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAdmin('brand')}
                  className="aspect-[4/3] w-full bg-[#F8DFC5]/60 flex flex-col items-center justify-center p-6 text-center text-[#563522] hover:bg-[#F8DFC5] transition-colors cursor-pointer"
                >
                  <Camera className="w-10 h-10 mb-3 opacity-70" strokeWidth={1.5} />
                  <span className="font-display text-xl font-bold text-[#171311]">
                    {isAr ? 'مساحة مخصصة لصورة المكان' : 'Interior Photo Slot'}
                  </span>
                  <span className="text-xs mt-1.5 underline underline-offset-4">
                    {isAr ? 'اضغط لرفع صورة حقيقية' : 'Click to upload a real photo'}
                  </span>
                </button>
              )}

              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#B77A45] font-medium">
                  {item.isActualPhoto
                    ? isAr
                      ? 'صورة رسمية معتمدة'
                      : 'Official café photo'
                    : isAr
                      ? 'صورة استعراضية مؤقتة'
                      : 'Illustrative preview'}
                </p>
                <h2 className="font-display text-xl font-bold text-[#171311]">
                  {isAr ? item.titleAr : item.titleEn}
                </h2>
                <p className="text-sm text-[#563522]">
                  {isAr ? item.captionAr : item.captionEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxItem && lightboxItem.image && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#171311]/90 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#171311] rounded-2xl overflow-hidden border border-[#B77A45]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 end-3 z-10 w-10 h-10 rounded-full bg-[#171311]/80 text-[#FFF5E9] hover:bg-[#B77A45] hover:text-[#171311] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={isAr ? lightboxItem.titleAr : lightboxItem.titleEn}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#171311]"
            />
            <div className="p-5 text-[#FFF5E9] border-t border-[#F8DFC5]/10">
              <h3 className="font-display text-2xl font-bold text-[#F8DFC5]">
                {isAr ? lightboxItem.titleAr : lightboxItem.titleEn}
              </h3>
              <p className="text-sm text-[#FFF5E9]/75 mt-1">
                {isAr ? lightboxItem.captionAr : lightboxItem.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

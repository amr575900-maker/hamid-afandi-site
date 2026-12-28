import React, { useMemo, useState } from 'react';
import { Pencil, Search, X } from 'lucide-react';
import type {
  AdminTab,
  Language,
  MenuCategoryId,
  MenuItem,
  SiteContentState,
} from '../types';
import { ProductCard } from './ProductCard';

interface MenuPageProps {
  lang: Language;
  content: SiteContentState;
  initialCategory?: MenuCategoryId | 'all';
  onEditItem: (item: MenuItem) => void;
  onOpenAdmin: (tab?: AdminTab) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  lang,
  content,
  initialCategory = 'all',
  onEditItem,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [editMode, setEditMode] = useState(false);

  // Sync if user clicked a footer category shortcut
  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return content.categories
      .filter(
        (cat) => selectedCategory === 'all' || cat.id === selectedCategory
      )
      .map((cat) => {
        const items = content.menuItems.filter((item) => {
          if (item.categoryId !== cat.id) return false;
          if (!query) return true;
          return (
            item.nameAr.toLowerCase().includes(query) ||
            item.nameEn.toLowerCase().includes(query) ||
            cat.nameAr.toLowerCase().includes(query) ||
            cat.nameEn.toLowerCase().includes(query)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [content.categories, content.menuItems, searchQuery, selectedCategory]);

  const totalMatches = filteredCategories.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Header banner */}
      <section className="bg-[#171311] text-[#FFF5E9] border-b border-[#B77A45]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#B77A45]">
                {isAr ? 'القائمة الكاملة' : 'Complete Menu'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F8DFC5]">
                {isAr ? 'منيو حميد أفندي' : 'Hamid Afandi Menu'}
              </h1>
              <p className="text-base text-[#FFF5E9]/75 leading-relaxed">
                {isAr
                  ? `جميع الأقسام (${content.categories.length}) والأسعار بالجنيه المصري.`
                  : `All ${content.categories.length} categories displayed with prices in Egyptian Pounds (EGP).`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer ${
                editMode
                  ? 'bg-[#B77A45] border-[#B77A45] text-[#171311]'
                  : 'border-[#B77A45]/50 text-[#F8DFC5] hover:bg-[#B77A45]/15'
              }`}
            >
              <Pencil className="w-4 h-4" />
              <span>
                {editMode
                  ? isAr
                    ? 'إيقاف وضع تعديل الأسعار'
                    : 'Exit Price Edit Mode'
                  : isAr
                    ? 'تعديل الأسعار والأصناف'
                    : 'Edit Prices & Items'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Search & Category Tabs */}
      <div className="sticky top-16 sm:top-[72px] z-30 bg-[#FFF5E9]/95 backdrop-blur-md border-b border-[#563522]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Search input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-[#563522]/60 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث عن مشروب أو حلوى أو نوع بن...'
                    : 'Search coffee, drinks, waffles, or beans...'
                }
                aria-label={isAr ? 'بحث في المنيو' : 'Search menu'}
                className="w-full ps-10 pe-9 py-2.5 text-sm bg-[#F8DFC5]/50 border border-[#563522]/20 rounded-lg text-[#171311] placeholder:text-[#563522]/55 focus:outline-none focus:ring-2 focus:ring-[#B77A45] focus:bg-[#FFF5E9]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#563522]/60 hover:text-[#171311] cursor-pointer"
                  aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-[#563522]/75 tabular-nums whitespace-nowrap">
              {isAr
                ? `${totalMatches} صنف معروض`
                : `${totalMatches} items shown`}
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#171311] text-[#FFF5E9]'
                  : 'bg-[#F8DFC5]/60 text-[#563522] hover:bg-[#F8DFC5]'
              }`}
            >
              {isAr ? 'كل الأقسام' : 'All Categories'}
            </button>
            {content.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#171311] text-[#FFF5E9]'
                    : 'bg-[#F8DFC5]/60 text-[#563522] hover:bg-[#F8DFC5]'
                }`}
              >
                {isAr ? cat.nameAr : cat.nameEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="font-display text-2xl font-bold text-[#171311]">
              {isAr ? 'لا توجد أصناف مطابقة للبحث' : 'No matching items found'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 text-sm font-medium bg-[#171311] text-[#FFF5E9] rounded-md hover:bg-[#563522] transition-colors cursor-pointer"
            >
              {isAr ? 'إعادة عرض المنيو بالكامل' : 'Show All Menu Items'}
            </button>
          </div>
        ) : (
          filteredCategories.map(({ category, items }) => (
            <section
              key={category.id}
              id={`category-${category.id}`}
              className="scroll-mt-44"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-7 border-b border-[#563522]/20">
                <div className="space-y-1.5">
                  <h2 className="font-display text-3xl font-bold text-[#171311]">
                    {isAr ? category.nameAr : category.nameEn}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr ? category.descriptionAr : category.descriptionEn}
                  </p>
                </div>
                <span className="text-xs text-[#563522]/75 tabular-nums whitespace-nowrap">
                  {isAr ? `${items.length} أصناف` : `${items.length} items`}
                </span>
              </div>

              {category.id === 'coffee-beans' && (
                <div className="mb-6 px-4 py-3 rounded-lg bg-[#F8DFC5]/60 text-sm text-[#563522] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span>
                    {(isAr
                      ? content.settings.beansWeightUnitAr
                      : content.settings.beansWeightUnitEn) ||
                      (isAr
                        ? 'ملاحظة: أسعار البن معروضة كما وردت دون افتراض وحدة وزن حتى يؤكدها مالك النشاط.'
                        : 'Note: Coffee bean prices are shown exactly as supplied without assuming a weight unit until confirmed by the owner.')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenAdmin('brand')}
                    className="text-xs font-bold text-[#171311] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    {isAr ? 'تحديد وحدة الوزن' : 'Set Weight Unit'}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    categoryLabel={isAr ? category.nameAr : category.nameEn}
                    lang={lang}
                    settings={content.settings}
                    showEditButton={editMode}
                    onEditItem={onEditItem}
                    onRequestWhatsappSetup={() => onOpenAdmin('contact')}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
};

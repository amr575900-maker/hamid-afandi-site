import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/brandData';
import type { Language, MenuCategory, MenuCategoryId, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface AboutPageProps {
  lang: Language;
  logoDataUrl: string | null;
  categories: MenuCategory[];
  onNavigate: (page: PageRoute, category?: MenuCategoryId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  lang,
  logoDataUrl,
  categories,
  onNavigate,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Dark editorial header */}
      <section className="bg-[#171311] text-[#FFF5E9] py-16 sm:py-24 border-b border-[#B77A45]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center">
            <BrandLogo logoDataUrl={logoDataUrl} size="xl" variant="dark" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F8DFC5] text-balance">
            {isAr ? 'حكاية حميد أفندي' : 'The Story of Hamid Afandi'}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-[#FFF5E9]/85">
            {isAr
              ? 'حميد أفندي وجهتك للاستمتاع بالقهوة والمشروبات والحلويات في أجواء تجمع بين الأصالة والتميز. اكتشف تشكيلتنا من القهوة التركي والإسبريسو والمشروبات الساخنة والباردة والوافل والبان كيك.'
              : 'Hamid Afandi is your destination to enjoy coffee, drinks, and desserts in an atmosphere uniting authenticity and distinction. Discover our selection of Turkish coffee, espresso, hot and cold drinks, waffles, and pancakes.'}
          </p>
          <p className="text-sm text-[#B77A45]">
            {isAr
              ? 'أمام كوبري نشا · نبروه · الدقهلية · مصر'
              : 'In front of Nasha Bridge · Nabaroh · Dakahlia · Egypt'}
          </p>
        </div>
      </section>

      {/* Editorial visual split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
          <div className="rounded-2xl overflow-hidden bg-[#171311] min-h-[340px]">
            <img
              src={BRAND_IMAGES.turkish}
              alt={isAr ? 'القهوة التركي من حميد أفندي' : 'Turkish coffee showcase'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171311]">
              {isAr ? 'أقسام المنيو' : 'Menu Categories'}
            </h2>
            <p className="text-base text-[#563522] leading-relaxed">
              {isAr
                ? 'نجمع بين القهوة التركي والفرنساوي والإسبريسو والماتشا والبوبا والمشروبات الساخنة والغازية والوافل والبان كيك والبن بالوزن.'
                : 'Explore Turkish and French coffees, espresso classics, matcha and boba, hot drinks, sodas, waffles and mini pancakes, add-ons, and coffee beans.'}
            </p>

            <div className="divide-y divide-[#563522]/15 border-y border-[#563522]/15">
              {categories.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigate('menu', cat.id)}
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-start group cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-medium text-[#B77A45] tabular-nums w-6">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="font-display text-lg font-bold text-[#171311] group-hover:text-[#B77A45] transition-colors">
                      {isAr ? cat.nameAr : cat.nameEn}
                    </span>
                  </span>
                  <ArrowIcon className="w-4 h-4 text-[#563522]/60 group-hover:text-[#B77A45] transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

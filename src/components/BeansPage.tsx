import React from 'react';
import { MessageCircle, Pencil, Scale } from 'lucide-react';
import {
  BRAND_IMAGES,
  formatPrice,
  formatWhatsappNumber,
} from '../data/brandData';
import type { AdminTab, Language, MenuItem, SiteContentState } from '../types';

interface BeansPageProps {
  lang: Language;
  content: SiteContentState;
  onEditItem: (item: MenuItem) => void;
  onOpenAdmin: (tab?: AdminTab) => void;
}

export const BeansPage: React.FC<BeansPageProps> = ({
  lang,
  content,
  onEditItem,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const { settings, menuItems } = content;
  const beans = menuItems.filter((item) => item.categoryId === 'coffee-beans');

  const weightUnit = isAr
    ? settings.beansWeightUnitAr.trim()
    : settings.beansWeightUnitEn.trim();

  const confirmedWa =
    settings.whatsappConfirmed && settings.officialWhatsapp.trim()
      ? formatWhatsappNumber(settings.officialWhatsapp)
      : '';

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Hero */}
      <section className="relative bg-[#171311] text-[#FFF5E9] overflow-hidden">
        <img
          src={BRAND_IMAGES.beans}
          alt={isAr ? 'حبوب بن حميد أفندي' : 'Hamid Afandi roasted coffee beans'}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171311] via-[#171311]/70 to-[#171311]/55"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium text-[#B77A45]">
              {isAr ? 'قسم البن' : 'Coffee Beans Collection'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F8DFC5]">
              {isAr ? 'البن بالوزن' : 'Specialty Coffee Beans'}
            </h1>
            <p className="text-base sm:text-lg text-[#FFF5E9]/85 leading-relaxed">
              {isAr
                ? 'استعرض توليفات بن حميد وبن كولومبي عضوي بالأسعار الرسمية المعتمدة.'
                : 'Explore Hamid plain and spiced blends alongside organic Colombian beans at exact listed prices.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        {/* Weight unit clarification */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-xl bg-[#F8DFC5]/65 border border-[#563522]/15">
          <div className="flex items-start gap-3">
            <Scale className="w-5 h-5 text-[#563522] shrink-0 mt-0.5" />
            <div className="text-sm text-[#171311]">
              <p className="font-bold">
                {weightUnit
                  ? isAr
                    ? `وحدة الوزن المعتمدة: ${weightUnit}`
                    : `Confirmed weight unit: ${weightUnit}`
                  : isAr
                    ? 'وحدة الوزن غير محددة بعد'
                    : 'Weight unit pending owner confirmation'}
              </p>
              <p className="text-[#563522] mt-0.5">
                {isAr
                  ? 'الأسعار معروضة بدقة كما وردت في قائمة حميد أفندي دون افتراض وحدة وزن حتى تأكيد المالك.'
                  : 'Prices are displayed verbatim as supplied without assuming a package weight until confirmed by the owner.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenAdmin('brand')}
            className="text-xs sm:text-sm font-bold text-[#563522] hover:text-[#171311] underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            {isAr ? 'تحديد وحدة الوزن' : 'Edit Weight Unit'}
          </button>
        </div>

        {/* Beans grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {beans.map((bean) => {
            const title = isAr ? bean.nameAr : bean.nameEn;
            const priceLabel = formatPrice(bean.price ?? 0, lang);
            const waText = isAr
              ? `مرحباً حميد أفندي، أود الاستفسار عن ${bean.nameAr} (${priceLabel})`
              : `Hello Hamid Afandi, I would like to inquire about ${bean.nameEn} (${priceLabel})`;

            return (
              <article
                key={bean.id}
                className="flex flex-col bg-[#FFF5E9] border border-[#563522]/15 rounded-xl overflow-hidden hover:border-[#B77A45]/60 transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#171311]/10">
                  <img
                    src={bean.image ?? BRAND_IMAGES.beans}
                    alt={title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: bean.imagePosition ?? 'center center' }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#563522]/75 font-medium">
                      {isAr ? 'البن بالوزن' : 'Coffee Beans'}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#171311]">
                      {title}
                    </h2>
                  </div>

                  <div className="mt-auto pt-4 border-t border-[#563522]/12 space-y-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-2xl font-bold text-[#171311] tabular-nums">
                        {priceLabel}
                      </span>
                      <span className="text-xs text-[#563522]">
                        {weightUnit ||
                          (isAr ? 'حسب تأكيد المالك' : 'Unit TBD')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {confirmedWa ? (
                        <a
                          href={`https://wa.me/${confirmedWa}?text=${encodeURIComponent(
                            waText
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#563522] hover:bg-[#171311] text-[#FFF5E9] rounded-md transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>{isAr ? 'استفسار عبر واتساب' : 'WhatsApp Inquiry'}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenAdmin('contact')}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#563522] border border-[#563522]/30 hover:bg-[#F8DFC5] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>
                            {isAr ? 'واتساب (تأكيد الرقم)' : 'WhatsApp (Confirm #)'}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onEditItem(bean)}
                        className="inline-flex items-center justify-center w-10 h-10 border border-[#563522]/25 text-[#563522] hover:bg-[#F8DFC5] rounded-md transition-colors cursor-pointer"
                        aria-label={isAr ? `تعديل ${bean.nameAr}` : `Edit ${bean.nameEn}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

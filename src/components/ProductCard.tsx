import React, { useState } from 'react';
import {
  Coffee,
  Droplets,
  Flame,
  MessageCircle,
  Pencil,
  PlusCircle,
} from 'lucide-react';
import { formatPrice, formatWhatsappNumber } from '../data/brandData';
import type { BusinessSettings, Language, MenuItem } from '../types';

interface ProductCardProps {
  item: MenuItem;
  categoryLabel: string;
  lang: Language;
  settings: BusinessSettings;
  onEditItem?: (item: MenuItem) => void;
  onRequestWhatsappSetup?: () => void;
  showEditButton?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  categoryLabel,
  lang,
  settings,
  onEditItem,
  onRequestWhatsappSetup,
  showEditButton = false,
}) => {
  const isAr = lang === 'ar';
  const [imgFailed, setImgFailed] = useState(false);

  const confirmedWa =
    settings.whatsappConfirmed && settings.officialWhatsapp.trim()
      ? formatWhatsappNumber(settings.officialWhatsapp)
      : '';

  const productTitle = isAr ? item.nameAr : item.nameEn;
  const priceText =
    item.priceMedium !== undefined && item.priceLarge !== undefined
      ? isAr
        ? `وسط ${formatPrice(item.priceMedium, lang)} / كبير ${formatPrice(
            item.priceLarge,
            lang
          )}`
        : `M ${formatPrice(item.priceMedium, lang)} / L ${formatPrice(
            item.priceLarge,
            lang
          )}`
      : formatPrice(item.price ?? 0, lang);

  const waMessage = isAr
    ? `مرحباً حميد أفندي، أود الاستفسار عن: ${item.nameAr} (${priceText})`
    : `Hello Hamid Afandi, I would like to inquire about: ${item.nameEn} (${priceText})`;

  const showImage = Boolean(item.image && !imgFailed);

  const FallbackIcon =
    item.visualVariant === 'soda'
      ? Droplets
      : item.visualVariant === 'addon'
        ? PlusCircle
        : item.visualVariant === 'hot'
          ? Flame
          : Coffee;

  const isBeans = item.categoryId === 'coffee-beans';
  const weightUnitLabel = isAr
    ? settings.beansWeightUnitAr.trim()
    : settings.beansWeightUnitEn.trim();

  return (
    <article className="group flex flex-col bg-[#FFF5E9] border border-[#563522]/15 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B77A45]/50">
      {/* Visual header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8DFC5]/60">
        {showImage ? (
          <img
            src={item.image}
            alt={productTitle}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ objectPosition: item.imagePosition ?? 'center center' }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F8DFC5] via-[#F2D2B1] to-[#E6BE94] text-[#563522] p-6 text-center">
            <FallbackIcon className="w-10 h-10 mb-3 opacity-80" strokeWidth={1.5} />
            <span className="font-display text-lg font-bold text-[#171311]/90 leading-snug max-w-[18ch]">
              {productTitle}
            </span>
          </div>
        )}

        {showEditButton && onEditItem && (
          <button
            type="button"
            onClick={() => onEditItem(item)}
            className="absolute top-3 end-3 inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#171311]/90 text-[#F8DFC5] rounded-md hover:bg-[#B77A45] hover:text-[#171311] transition-colors cursor-pointer"
            aria-label={isAr ? `تعديل ${item.nameAr}` : `Edit ${item.nameEn}`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>{isAr ? 'تعديل' : 'Edit'}</span>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="space-y-1">
          <p className="text-xs text-[#563522]/75 font-medium">{categoryLabel}</p>
          <h3 className="font-display text-xl font-bold text-[#171311] leading-snug">
            {productTitle}
          </h3>
        </div>

        <div className="mt-auto pt-3 border-t border-[#563522]/12 space-y-3">
          {/* Dual prices for Turkish Coffee or single price */}
          {item.priceMedium !== undefined && item.priceLarge !== undefined ? (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-[#F8DFC5]/55 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <span className="text-[#563522] font-medium">
                  {isAr ? 'وسط' : 'Medium'}
                </span>
                <span className="font-bold text-[#171311] tabular-nums whitespace-nowrap">
                  {formatPrice(item.priceMedium, lang)}
                </span>
              </div>
              <div className="bg-[#F8DFC5]/55 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <span className="text-[#563522] font-medium">
                  {isAr ? 'كبير' : 'Large'}
                </span>
                <span className="font-bold text-[#171311] tabular-nums whitespace-nowrap">
                  {formatPrice(item.priceLarge, lang)}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-bold text-[#171311] tabular-nums">
                {formatPrice(item.price ?? 0, lang)}
              </span>
              {isBeans && (
                <span className="text-xs text-[#563522]/80">
                  {weightUnitLabel ||
                    (isAr ? 'وحدة الوزن بانتظار التأكيد' : 'Weight unit TBD')}
                </span>
              )}
            </div>
          )}

          {/* Action button */}
          <div className="flex items-center justify-between gap-2">
            {confirmedWa ? (
              <a
                href={`https://wa.me/${confirmedWa}?text=${encodeURIComponent(
                  waMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFF5E9] bg-[#563522] hover:bg-[#171311] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'استفسر عبر واتساب' : 'Inquire via WhatsApp'}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onRequestWhatsappSetup}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#563522] border border-[#563522]/30 hover:bg-[#F8DFC5] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>
                  {isAr ? 'واتساب (يتطلب تأكيد الرقم)' : 'WhatsApp (Confirm #)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

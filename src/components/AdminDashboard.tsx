import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Share2,
  Star,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  DEFAULT_MAPS_DIRECTIONS_URL,
  UNVERIFIED_PHONE_CANDIDATES,
  formatEgyptianPhoneForIntl,
} from '../data/brandData';
import type {
  AdminTab,
  BusinessSettings,
  GalleryItem,
  Language,
  MenuCategory,
  MenuItem,
  SiteContentState,
} from '../types';
import { buildPath, shouldInterceptAnchorClick } from '../utils/router';
import { exportSiteContentJson } from '../utils/storage';
import { BrandLogo } from './BrandLogo';

interface AdminDashboardProps {
  lang: Language;
  onToggleLang: () => void;
  content: SiteContentState;
  activeTab: AdminTab;
  onChangeTab: (tab: AdminTab) => void;
  initialEditItemId?: string | null;
  onUpdateSettings: (patch: Partial<BusinessSettings>) => void;
  onUpdateMenuItems: (items: MenuItem[]) => void;
  onUpdateCategories: (categories: MenuCategory[]) => void;
  onUpdateGallery: (items: GalleryItem[]) => void;
  onResetAll: () => void;
  onBackToSite: () => void;
  onClearInitialEditItem: () => void;
}

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

function sanitizeOptionalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  onToggleLang,
  content,
  activeTab,
  onChangeTab,
  initialEditItemId = null,
  onUpdateSettings,
  onUpdateMenuItems,
  onUpdateCategories,
  onUpdateGallery,
  onResetAll,
  onBackToSite,
  onClearInitialEditItem,
}) => {
  const isAr = lang === 'ar';
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const { settings, categories, menuItems, galleryItems } = content;

  const [statusMessage, setStatusMessage] = useState<string>('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Products tab state
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<string>('all');
  const [editingItemId, setEditingItemId] = useState<string | null>(
    initialEditItemId
  );
  const [deleteItemConfirmId, setDeleteItemConfirmId] = useState<string | null>(
    null
  );
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<{
    nameAr: string;
    nameEn: string;
    categoryId: string;
    dualPrice: boolean;
    price: string;
    priceMedium: string;
    priceLarge: string;
  }>({
    nameAr: '',
    nameEn: '',
    categoryId: categories[0]?.id ?? 'turkish',
    dualPrice: false,
    price: '',
    priceMedium: '',
    priceLarge: '',
  });

  // Categories tab state
  const [newCatAr, setNewCatAr] = useState('');
  const [newCatEn, setNewCatEn] = useState('');
  const [newCatDescAr, setNewCatDescAr] = useState('');
  const [newCatDescEn, setNewCatDescEn] = useState('');
  const [deleteCatConfirmId, setDeleteCatConfirmId] = useState<string | null>(
    null
  );

  // Gallery new photo state
  const [newGalCategory, setNewGalCategory] =
    useState<GalleryItem['category']>('interior');
  const [newGalTitleAr, setNewGalTitleAr] = useState('');
  const [newGalTitleEn, setNewGalTitleEn] = useState('');

  const logoInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (initialEditItemId) {
      setEditingItemId(initialEditItemId);
    }
  }, [initialEditItemId]);

  const handleTabLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: AdminTab
  ) => {
    if (shouldInterceptAnchorClick(e)) {
      e.preventDefault();
      onChangeTab(tab);
    }
  };

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  // Filtered products
  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (productCatFilter !== 'all' && item.categoryId !== productCatFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q)
      );
    });
  }, [menuItems, productCatFilter, productSearch]);

  // Checklist calculations
  const socialCount = [
    settings.facebookUrl,
    settings.instagramUrl,
    settings.tiktokUrl,
  ].filter((u) => Boolean(u.trim())).length;

  const checklist = [
    {
      done: Boolean(settings.logoDataUrl),
      labelAr: 'رفع شعار حميد أفندي الأصلي الدائري',
      labelEn: 'Upload original circular Hamid Afandi logo',
      tab: 'brand' as AdminTab,
    },
    {
      done: settings.phoneConfirmed && Boolean(settings.officialPhone.trim()),
      labelAr: 'تأكيد رقم الهاتف الرسمي',
      labelEn: 'Confirm official phone number',
      tab: 'contact' as AdminTab,
    },
    {
      done:
        settings.whatsappConfirmed && Boolean(settings.officialWhatsapp.trim()),
      labelAr: 'تأكيد رقم واتساب الرسمي',
      labelEn: 'Confirm official WhatsApp number',
      tab: 'contact' as AdminTab,
    },
    {
      done: socialCount > 0,
      labelAr: 'إضافة روابط حسابات التواصل الاجتماعي الرسمية',
      labelEn: 'Add official social media links',
      tab: 'contact' as AdminTab,
    },
    {
      done: Boolean(
        settings.beansWeightUnitAr.trim() || settings.beansWeightUnitEn.trim()
      ),
      labelAr: 'تأكيد وحدة وزن أسعار البن',
      labelEn: 'Confirm coffee beans weight unit',
      tab: 'brand' as AdminTab,
    },
    {
      done: settings.mapPinVerified && Boolean(settings.mapsEmbedUrl.trim()),
      labelAr: 'تأكيد رابط تضمين خريطة جوجل الرسمي',
      labelEn: 'Verify official Google Maps embed pin',
      tab: 'brand' as AdminTab,
    },
  ];
  const completedCount = checklist.filter((c) => c.done).length;

  // Product helpers
  const patchProduct = (id: string, patch: Partial<MenuItem>) => {
    onUpdateMenuItems(
      menuItems.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    flashStatus(isAr ? 'تم حفظ تعديل الصنف' : 'Product updated');
  };

  const handleToggleDualPrice = (item: MenuItem) => {
    if (item.priceMedium !== undefined || item.priceLarge !== undefined) {
      const base = item.priceMedium ?? item.priceLarge ?? 0;
      patchProduct(item.id, {
        price: base,
        priceMedium: undefined,
        priceLarge: undefined,
      });
    } else {
      const base = item.price ?? 0;
      patchProduct(item.id, {
        price: undefined,
        priceMedium: base,
        priceLarge: base + 5,
      });
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.nameAr.trim() && !newProduct.nameEn.trim()) return;

    const item: MenuItem = {
      id: `item-${Date.now()}`,
      categoryId: newProduct.categoryId,
      nameAr: newProduct.nameAr.trim() || newProduct.nameEn.trim(),
      nameEn: newProduct.nameEn.trim() || newProduct.nameAr.trim(),
      ...(newProduct.dualPrice
        ? {
            priceMedium: Number(newProduct.priceMedium) || 0,
            priceLarge: Number(newProduct.priceLarge) || 0,
          }
        : {
            price: Number(newProduct.price) || 0,
          }),
    };

    onUpdateMenuItems([item, ...menuItems]);
    setNewProduct({
      nameAr: '',
      nameEn: '',
      categoryId: categories[0]?.id ?? 'turkish',
      dualPrice: false,
      price: '',
      priceMedium: '',
      priceLarge: '',
    });
    setShowAddProduct(false);
    flashStatus(isAr ? 'تمت إضافة الصنف الجديد' : 'New product added');
  };

  const handleDeleteProduct = (id: string) => {
    onUpdateMenuItems(menuItems.filter((item) => item.id !== id));
    setDeleteItemConfirmId(null);
    if (editingItemId === id) {
      setEditingItemId(null);
      onClearInitialEditItem();
    }
    flashStatus(isAr ? 'تم حذف الصنف' : 'Product deleted');
  };

  const handleProductPhotoUpload = async (itemId: string, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      patchProduct(itemId, { image: dataUrl, visualVariant: 'photo' });
    } catch {
      flashStatus(isAr ? 'تعذر قراءة الصورة' : 'Could not load image');
    }
  };

  // Category helpers
  const patchCategory = (id: string, patch: Partial<MenuCategory>) => {
    onUpdateCategories(
      categories.map((cat) => (cat.id === id ? { ...cat, ...patch } : cat))
    );
    flashStatus(isAr ? 'تم تحديث القسم' : 'Category updated');
  };

  const moveCategory = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= categories.length) return;
    const next = [...categories];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onUpdateCategories(next);
    flashStatus(isAr ? 'تم تغيير ترتيب الأقسام' : 'Category order updated');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatAr.trim() && !newCatEn.trim()) return;
    const slug = `cat-${Date.now()}`;
    const created: MenuCategory = {
      id: slug,
      nameAr: newCatAr.trim() || newCatEn.trim(),
      nameEn: newCatEn.trim() || newCatAr.trim(),
      descriptionAr: newCatDescAr.trim(),
      descriptionEn: newCatDescEn.trim(),
      accentIcon: 'coffee',
    };
    onUpdateCategories([...categories, created]);
    setNewCatAr('');
    setNewCatEn('');
    setNewCatDescAr('');
    setNewCatDescEn('');
    flashStatus(isAr ? 'تمت إضافة القسم الجديد' : 'New category added');
  };

  const handleDeleteCategory = (id: string) => {
    const count = menuItems.filter((item) => item.categoryId === id).length;
    if (count > 0) {
      flashStatus(
        isAr
          ? 'انقل أو احذف الأصناف داخل القسم أولاً'
          : 'Move or delete items inside this category first'
      );
      return;
    }
    onUpdateCategories(categories.filter((c) => c.id !== id));
    setDeleteCatConfirmId(null);
    flashStatus(isAr ? 'تم حذف القسم' : 'Category deleted');
  };

  // Logo & Gallery helpers
  const handleLogoUpload = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      onUpdateSettings({ logoDataUrl: dataUrl });
      flashStatus(
        isAr ? 'تم رفع الشعار الأصلي بنجاح' : 'Original logo uploaded'
      );
    } catch {
      flashStatus(isAr ? 'تعذر رفع الشعار' : 'Failed to upload logo');
    }
  };

  const handleReplaceGalleryPhoto = async (galId: string, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      onUpdateGallery(
        galleryItems.map((g) =>
          g.id === galId ? { ...g, image: dataUrl, isActualPhoto: true } : g
        )
      );
      flashStatus(
        isAr ? 'تم تحديث صورة المعرض' : 'Gallery photo updated'
      );
    } catch {
      flashStatus(isAr ? 'تعذر قراءة الصورة' : 'Could not load image');
    }
  };

  const handleAddGalleryPhoto = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      const item: GalleryItem = {
        id: `gal-${Date.now()}`,
        category: newGalCategory,
        titleAr: newGalTitleAr.trim() || 'صورة من حميد أفندي',
        titleEn: newGalTitleEn.trim() || 'Hamid Afandi Photo',
        captionAr: 'صورة رسمية مرفوعة من مالك المكان.',
        captionEn: 'Official café photo uploaded by the owner.',
        image: dataUrl,
        isActualPhoto: true,
      };
      onUpdateGallery([item, ...galleryItems]);
      setNewGalTitleAr('');
      setNewGalTitleEn('');
      flashStatus(isAr ? 'تمت إضافة الصورة للمعرض' : 'Photo added to gallery');
    } catch {
      flashStatus(isAr ? 'تعذر قراءة الصورة' : 'Could not load image');
    }
  };

  const navTabs: {
    id: AdminTab;
    ar: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', ar: 'نظرة عامة', en: 'Overview', icon: LayoutDashboard },
    {
      id: 'products',
      ar: 'المنتجات والأسعار',
      en: 'Products & Prices',
      icon: UtensilsCrossed,
    },
    { id: 'categories', ar: 'الأقسام', en: 'Categories', icon: FolderKanban },
    {
      id: 'contact',
      ar: 'التواصل والسوشيال',
      en: 'Contact & Social',
      icon: Share2,
    },
    {
      id: 'brand',
      ar: 'الشعار والخريطة والمعرض',
      en: 'Logo, Map & Gallery',
      icon: ImageIcon,
    },
  ];

  return (
    <div className="bg-[#FFF5E9] min-h-screen">
      {/* Standalone Admin Top Header */}
      <header className="sticky top-0 z-40 bg-[#171311] text-[#FFF5E9] border-b border-[#B77A45]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandLogo logoDataUrl={settings.logoDataUrl} size="sm" variant="dark" />
            <div>
              <p className="text-[11px] text-[#B77A45] font-medium">
                {isAr ? 'لوحة تحكم المالك المستقلة' : 'Standalone Admin Portal'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F8DFC5] leading-tight">
                {isAr ? 'إدارة موقع حميد أفندي' : 'Hamid Afandi Admin'}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {statusMessage && (
              <span
                role="status"
                className="text-xs font-medium text-[#F8DFC5] px-2.5 py-1"
              >
                {statusMessage}
              </span>
            )}

            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#B77A45]/45 text-[#F8DFC5] hover:bg-[#B77A45] hover:text-[#171311] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => exportSiteContentJson(content)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#B77A45]/45 text-[#F8DFC5] hover:bg-[#B77A45] hover:text-[#171311] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
            </button>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    flashStatus(
                      isAr
                        ? 'تمت إعادة ضبط البيانات الافتراضية'
                        : 'Defaults restored'
                    );
                  }}
                  className="px-3 py-2 text-xs font-bold bg-red-700 text-white rounded-md hover:bg-red-800 cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'تأكيد إعادة الضبط' : 'Confirm Reset'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-2 text-xs text-[#F8DFC5] border border-[#F8DFC5]/25 rounded-md cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FFF5E9]/75 hover:text-[#FFF5E9] border border-[#FFF5E9]/20 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            )}

            <a
              href={buildPath('home')}
              onClick={(e) => {
                if (shouldInterceptAnchorClick(e)) {
                  e.preventDefault();
                  onClearInitialEditItem();
                  onBackToSite();
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#B77A45] text-[#171311] hover:bg-[#F8DFC5] rounded-md transition-colors whitespace-nowrap"
            >
              <BackIcon className="w-3.5 h-3.5" />
              <span>{isAr ? 'عرض الموقع' : 'View Website'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation (separate /admin/* page links) */}
        <aside className="lg:col-span-3">
          <nav
            aria-label={isAr ? 'صفحات لوحة الإدارة' : 'Admin Pages'}
            className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 lg:sticky lg:top-28"
          >
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={buildPath('admin', { adminTab: tab.id })}
                  onClick={(e) => handleTabLink(e, tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors text-start ${
                    active
                      ? 'bg-[#171311] text-[#F8DFC5]'
                      : 'text-[#563522] hover:bg-[#F8DFC5]/75 hover:text-[#171311]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? tab.ar : tab.en}</span>
                </a>
              );
            })}
          </nav>
        </aside>

        {/* Tab Workspace */}
        <main className="lg:col-span-9 min-w-0 space-y-6">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#F8DFC5]/55 border border-[#563522]/15 rounded-xl p-5">
                  <p className="text-xs text-[#563522] font-medium">
                    {isAr ? 'إجمالي الأصناف' : 'Total Products'}
                  </p>
                  <p className="text-3xl font-bold text-[#171311] tabular-nums mt-2">
                    {menuItems.length}
                  </p>
                </div>
                <div className="bg-[#F8DFC5]/55 border border-[#563522]/15 rounded-xl p-5">
                  <p className="text-xs text-[#563522] font-medium">
                    {isAr ? 'الأقسام' : 'Categories'}
                  </p>
                  <p className="text-3xl font-bold text-[#171311] tabular-nums mt-2">
                    {categories.length}
                  </p>
                </div>
                <div className="bg-[#F8DFC5]/55 border border-[#563522]/15 rounded-xl p-5">
                  <p className="text-xs text-[#563522] font-medium">
                    {isAr ? 'حسابات السوشيال المفعّلة' : 'Active Social Links'}
                  </p>
                  <p className="text-3xl font-bold text-[#171311] tabular-nums mt-2">
                    {socialCount}/3
                  </p>
                </div>
                <div className="bg-[#F8DFC5]/55 border border-[#563522]/15 rounded-xl p-5">
                  <p className="text-xs text-[#563522] font-medium">
                    {isAr ? 'قائمة الجاهزية للنشر' : 'Publish Readiness'}
                  </p>
                  <p className="text-3xl font-bold text-[#171311] tabular-nums mt-2">
                    {completedCount}/{checklist.length}
                  </p>
                </div>
              </div>

              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr
                      ? 'قائمة مراجعة المالك قبل النشر الرسمي'
                      : 'Owner Pre-Publication Checklist'}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr
                      ? 'يتم حفظ جميع التعديلات تلقائياً داخل المتصفح، ويمكنك تصدير نسخة JSON عند الاعتماد.'
                      : 'All changes save automatically in your browser. Export JSON once everything is approved.'}
                  </p>
                </div>

                <div className="divide-y divide-[#563522]/12 border-t border-[#563522]/12">
                  {checklist.map((row, idx) => (
                    <div
                      key={idx}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        {row.done ? (
                          <CheckCircle2 className="w-5 h-5 text-[#563522] shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#B77A45] shrink-0" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            row.done
                              ? 'text-[#563522] line-through opacity-75'
                              : 'text-[#171311]'
                          }`}
                        >
                          {isAr ? row.labelAr : row.labelEn}
                        </span>
                      </div>
                      <a
                        href={buildPath('admin', { adminTab: row.tab })}
                        onClick={(e) => handleTabLink(e, row.tab)}
                        className="text-xs font-bold text-[#563522] hover:text-[#171311] underline underline-offset-4 whitespace-nowrap"
                      >
                        {row.done
                          ? isAr
                            ? 'تعديل'
                            : 'Edit'
                          : isAr
                            ? 'استكمال'
                            : 'Complete'}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTS & PRICES */}
          {activeTab === 'products' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr ? 'إدارة المنتجات والأسعار' : 'Products & Prices'}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr
                      ? 'حدّث الأسعار مباشرة من الجدول أو اضغط تعديل لتغيير الاسم أو القسم أو الصورة.'
                      : 'Update prices inline or click edit to adjust name, category, pricing mode, or photo.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddProduct((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md transition-colors whitespace-nowrap self-start cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة صنف جديد' : 'Add New Product'}</span>
                </button>
              </div>

              {/* Add Product Form */}
              {showAddProduct && (
                <form
                  onSubmit={handleAddProduct}
                  className="bg-[#F8DFC5]/55 border border-[#563522]/20 rounded-xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-[#171311]">
                      {isAr ? 'صنف جديد' : 'New Menu Item'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddProduct(false)}
                      className="text-[#563522] hover:text-[#171311] cursor-pointer"
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder={isAr ? 'الاسم بالعربية' : 'Arabic Name'}
                      value={newProduct.nameAr}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, nameAr: e.target.value })
                      }
                      className="px-3.5 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    />
                    <input
                      type="text"
                      placeholder={isAr ? 'الاسم بالإنجليزية' : 'English Name'}
                      value={newProduct.nameEn}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, nameEn: e.target.value })
                      }
                      className="px-3.5 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    />
                    <select
                      value={newProduct.categoryId}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          categoryId: e.target.value,
                        })
                      }
                      className="px-3.5 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {isAr ? cat.nameAr : cat.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <label className="inline-flex items-center gap-2 text-sm text-[#171311] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newProduct.dualPrice}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            dualPrice: e.target.checked,
                          })
                        }
                        className="accent-[#563522]"
                      />
                      <span>
                        {isAr ? 'سعران (وسط / كبير)' : 'Dual price (M / L)'}
                      </span>
                    </label>

                    {newProduct.dualPrice ? (
                      <>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          required
                          placeholder={isAr ? 'سعر الوسط' : 'Medium Price'}
                          value={newProduct.priceMedium}
                          onChange={(e) =>
                            setNewProduct({
                              ...newProduct,
                              priceMedium: e.target.value,
                            })
                          }
                          className="w-36 px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm tabular-nums"
                        />
                        <input
                          type="number"
                          min="0"
                          step="1"
                          required
                          placeholder={isAr ? 'سعر الكبير' : 'Large Price'}
                          value={newProduct.priceLarge}
                          onChange={(e) =>
                            setNewProduct({
                              ...newProduct,
                              priceLarge: e.target.value,
                            })
                          }
                          className="w-36 px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm tabular-nums"
                        />
                      </>
                    ) : (
                      <input
                        type="number"
                        min="0"
                        step="1"
                        required
                        placeholder={isAr ? 'السعر (ج.م)' : 'Price (EGP)'}
                        value={newProduct.price}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, price: e.target.value })
                        }
                        className="w-36 px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm tabular-nums"
                      />
                    )}

                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#563522] hover:bg-[#171311] text-[#FFF5E9] text-sm font-bold rounded-md cursor-pointer"
                    >
                      {isAr ? 'حفظ الصنف' : 'Save Item'}
                    </button>
                  </div>
                </form>
              )}

              {/* Search & Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#563522]/60 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder={
                      isAr ? 'بحث باسم الصنف...' : 'Search by product name...'
                    }
                    className="w-full ps-10 pe-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/20 rounded-lg text-sm"
                  />
                </div>
                <select
                  value={productCatFilter}
                  onChange={(e) => setProductCatFilter(e.target.value)}
                  className="px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/20 rounded-lg text-sm"
                >
                  <option value="all">
                    {isAr ? 'كل الأقسام' : 'All Categories'}
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {isAr ? cat.nameAr : cat.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Products list with instant inline price edits */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-xl divide-y divide-[#563522]/12 overflow-hidden">
                {filteredProducts.map((item) => {
                  const isDual =
                    item.priceMedium !== undefined ||
                    item.priceLarge !== undefined;
                  const isExpanded = editingItemId === item.id;
                  const catObj = categories.find(
                    (c) => c.id === item.categoryId
                  );

                  return (
                    <div key={item.id} className="p-4 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-display text-lg font-bold text-[#171311] truncate">
                              {isAr ? item.nameAr : item.nameEn}
                            </p>
                            {item.featured && (
                              <Star
                                className="w-4 h-4 text-[#B77A45] fill-[#B77A45] shrink-0"
                                aria-label={isAr ? 'مميز' : 'Featured'}
                              />
                            )}
                          </div>
                          <p className="text-xs text-[#563522]/80">
                            {catObj
                              ? isAr
                                ? catObj.nameAr
                                : catObj.nameEn
                              : item.categoryId}
                          </p>
                        </div>

                        {/* Quick inline price fields */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {isDual ? (
                            <>
                              <label className="inline-flex items-center gap-1.5 text-xs text-[#563522]">
                                <span>{isAr ? 'وسط' : 'M'}</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={item.priceMedium ?? 0}
                                  onChange={(e) =>
                                    patchProduct(item.id, {
                                      priceMedium: Number(e.target.value) || 0,
                                    })
                                  }
                                  className="w-20 px-2.5 py-1.5 bg-[#F8DFC5]/50 border border-[#563522]/25 rounded text-sm font-bold text-[#171311] tabular-nums"
                                />
                              </label>
                              <label className="inline-flex items-center gap-1.5 text-xs text-[#563522]">
                                <span>{isAr ? 'كبير' : 'L'}</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={item.priceLarge ?? 0}
                                  onChange={(e) =>
                                    patchProduct(item.id, {
                                      priceLarge: Number(e.target.value) || 0,
                                    })
                                  }
                                  className="w-20 px-2.5 py-1.5 bg-[#F8DFC5]/50 border border-[#563522]/25 rounded text-sm font-bold text-[#171311] tabular-nums"
                                />
                              </label>
                            </>
                          ) : (
                            <label className="inline-flex items-center gap-1.5 text-xs text-[#563522]">
                              <span>{isAr ? 'ج.م' : 'EGP'}</span>
                              <input
                                type="number"
                                min="0"
                                value={item.price ?? 0}
                                onChange={(e) =>
                                  patchProduct(item.id, {
                                    price: Number(e.target.value) || 0,
                                  })
                                }
                                className="w-24 px-2.5 py-1.5 bg-[#F8DFC5]/50 border border-[#563522]/25 rounded text-sm font-bold text-[#171311] tabular-nums"
                              />
                            </label>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setEditingItemId(isExpanded ? null : item.id)
                            }
                            className="px-3 py-1.5 text-xs font-medium border border-[#563522]/30 text-[#171311] hover:bg-[#F8DFC5] rounded cursor-pointer"
                          >
                            {isExpanded
                              ? isAr
                                ? 'إخفاء التفاصيل'
                                : 'Close'
                              : isAr
                                ? 'تعديل'
                                : 'Edit'}
                          </button>
                        </div>
                      </div>

                      {/* Expanded edit controls */}
                      {isExpanded && (
                        <div className="pt-4 border-t border-[#563522]/12 bg-[#F8DFC5]/35 -mx-4 px-4 pb-2 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-[#563522]">
                                {isAr ? 'الاسم بالعربية' : 'Arabic Name'}
                              </label>
                              <input
                                type="text"
                                value={item.nameAr}
                                onChange={(e) =>
                                  patchProduct(item.id, {
                                    nameAr: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded text-sm"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-[#563522]">
                                {isAr ? 'الاسم بالإنجليزية' : 'English Name'}
                              </label>
                              <input
                                type="text"
                                value={item.nameEn}
                                onChange={(e) =>
                                  patchProduct(item.id, {
                                    nameEn: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded text-sm"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-[#563522]">
                                {isAr ? 'القسم' : 'Category'}
                              </label>
                              <select
                                value={item.categoryId}
                                onChange={(e) =>
                                  patchProduct(item.id, {
                                    categoryId: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded text-sm"
                              >
                                {categories.map((cat) => (
                                  <option key={cat.id} value={cat.id}>
                                    {isAr ? cat.nameAr : cat.nameEn}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-4">
                              <button
                                type="button"
                                onClick={() => handleToggleDualPrice(item)}
                                className="text-xs font-medium text-[#563522] underline underline-offset-4 cursor-pointer"
                              >
                                {isDual
                                  ? isAr
                                    ? 'تحويل إلى سعر واحد'
                                    : 'Switch to single price'
                                  : isAr
                                    ? 'تحويل إلى وسط / كبير'
                                    : 'Switch to Medium / Large'}
                              </button>

                              <label className="inline-flex items-center gap-1.5 text-xs text-[#171311] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={Boolean(item.featured)}
                                  onChange={(e) =>
                                    patchProduct(item.id, {
                                      featured: e.target.checked,
                                    })
                                  }
                                  className="accent-[#563522]"
                                />
                                <span>
                                  {isAr
                                    ? 'عرض في الرئيسية'
                                    : 'Featured on Home'}
                                </span>
                              </label>

                              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#563522] hover:text-[#171311] cursor-pointer">
                                <Upload className="w-3.5 h-3.5" />
                                <span>
                                  {isAr ? 'رفع صورة مخصصة' : 'Upload Photo'}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) =>
                                    handleProductPhotoUpload(
                                      item.id,
                                      e.target.files?.[0]
                                    )
                                  }
                                />
                              </label>
                            </div>

                            {deleteItemConfirmId === item.id ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProduct(item.id)}
                                  className="px-3 py-1.5 text-xs font-bold bg-red-700 text-white rounded cursor-pointer"
                                >
                                  {isAr ? 'تأكيد الحذف' : 'Confirm Delete'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteItemConfirmId(null)}
                                  className="px-2.5 py-1.5 text-xs text-[#563522] cursor-pointer"
                                >
                                  {isAr ? 'إلغاء' : 'Cancel'}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteItemConfirmId(item.id)}
                                className="inline-flex items-center gap-1 text-xs font-medium text-red-800 hover:underline cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{isAr ? 'حذف الصنف' : 'Delete'}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#171311]">
                  {isAr ? 'إدارة أقسام المنيو' : 'Manage Categories'}
                </h2>
                <p className="text-sm text-[#563522]">
                  {isAr
                    ? 'عدّل أسماء الأقسام وأوصافها وأعد ترتيبها أو أضف قسماً جديداً.'
                    : 'Rename categories, edit descriptions, reorder sections, or add new categories.'}
                </p>
              </div>

              {/* Add Category */}
              <form
                onSubmit={handleAddCategory}
                className="bg-[#F8DFC5]/55 border border-[#563522]/15 rounded-xl p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-bold text-[#171311]">
                  {isAr ? 'إضافة قسم جديد' : 'Add New Category'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder={isAr ? 'اسم القسم بالعربية' : 'Arabic Name'}
                    value={newCatAr}
                    onChange={(e) => setNewCatAr(e.target.value)}
                    className="px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                  />
                  <input
                    type="text"
                    placeholder={isAr ? 'اسم القسم بالإنجليزية' : 'English Name'}
                    value={newCatEn}
                    onChange={(e) => setNewCatEn(e.target.value)}
                    className="px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                  />
                  <input
                    type="text"
                    placeholder={isAr ? 'وصف مختصر بالعربية' : 'Arabic Description'}
                    value={newCatDescAr}
                    onChange={(e) => setNewCatDescAr(e.target.value)}
                    className="px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                  />
                  <input
                    type="text"
                    placeholder={isAr ? 'وصف مختصر بالإنجليزية' : 'English Description'}
                    value={newCatDescEn}
                    onChange={(e) => setNewCatDescEn(e.target.value)}
                    className="px-3.5 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة القسم' : 'Add Category'}</span>
                </button>
              </form>

              {/* Category List */}
              <div className="space-y-4">
                {categories.map((cat, index) => {
                  const itemCount = menuItems.filter(
                    (i) => i.categoryId === cat.id
                  ).length;

                  return (
                    <div
                      key={cat.id}
                      className="bg-[#FFF5E9] border border-[#563522]/15 rounded-xl p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs text-[#563522]">
                          <span className="font-bold text-[#B77A45] tabular-nums">
                            {String(index + 1).padStart(2, '0')}.
                          </span>
                          <span className="tabular-nums">
                            {isAr
                              ? `${itemCount} أصناف`
                              : `${itemCount} items`}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moveCategory(index, -1)}
                            className="p-1.5 border border-[#563522]/20 rounded hover:bg-[#F8DFC5] disabled:opacity-35 cursor-pointer"
                            aria-label={isAr ? 'تحريك لأعلى' : 'Move up'}
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={index === categories.length - 1}
                            onClick={() => moveCategory(index, 1)}
                            className="p-1.5 border border-[#563522]/20 rounded hover:bg-[#F8DFC5] disabled:opacity-35 cursor-pointer"
                            aria-label={isAr ? 'تحريك لأسفل' : 'Move down'}
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          {itemCount === 0 &&
                            (deleteCatConfirmId === cat.id ? (
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
                                className="px-2.5 py-1 text-xs font-bold bg-red-700 text-white rounded cursor-pointer"
                              >
                                {isAr ? 'تأكيد' : 'Confirm'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteCatConfirmId(cat.id)}
                                className="p-1.5 text-red-800 hover:bg-red-50 rounded cursor-pointer"
                                aria-label={isAr ? 'حذف القسم' : 'Delete category'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs text-[#563522]">
                            {isAr ? 'الاسم بالعربية' : 'Arabic Name'}
                          </label>
                          <input
                            type="text"
                            value={cat.nameAr}
                            onChange={(e) =>
                              patchCategory(cat.id, { nameAr: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#F8DFC5]/35 border border-[#563522]/20 rounded text-sm font-medium"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-[#563522]">
                            {isAr ? 'الاسم بالإنجليزية' : 'English Name'}
                          </label>
                          <input
                            type="text"
                            value={cat.nameEn}
                            onChange={(e) =>
                              patchCategory(cat.id, { nameEn: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#F8DFC5]/35 border border-[#563522]/20 rounded text-sm font-medium"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-[#563522]">
                            {isAr ? 'الوصف بالعربية' : 'Arabic Description'}
                          </label>
                          <input
                            type="text"
                            value={cat.descriptionAr}
                            onChange={(e) =>
                              patchCategory(cat.id, {
                                descriptionAr: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 bg-[#FFF5E9] border border-[#563522]/20 rounded text-sm"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-[#563522]">
                            {isAr ? 'الوصف بالإنجليزية' : 'English Description'}
                          </label>
                          <input
                            type="text"
                            value={cat.descriptionEn}
                            onChange={(e) =>
                              patchCategory(cat.id, {
                                descriptionEn: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 bg-[#FFF5E9] border border-[#563522]/20 rounded text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. CONTACT & SOCIAL MEDIA */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              {/* Phone & WhatsApp Card */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#B77A45]">
                    <Phone className="w-4 h-4" />
                    <span className="text-xs font-medium">
                      {isAr ? 'يتطلب تأكيد المالك' : 'Owner Verification Required'}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr
                      ? 'أرقام الهاتف وواتساب الرسمية'
                      : 'Official Phone & WhatsApp'}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr
                      ? 'لا يتم نشر الأرقام الموجودة في الأدلة الخارجية كأرقام رسمية إلا بعد تأكيد المالك.'
                      : 'Directory candidate numbers remain unpublished until explicitly confirmed by the owner.'}
                  </p>
                </div>

                {/* Unverified Directory Candidates */}
                <div className="bg-[#F8DFC5]/55 rounded-xl p-4 space-y-2.5">
                  <p className="text-xs font-bold text-[#563522]">
                    {isAr
                      ? 'أرقام محتملة غير مؤكدة (مرجع فقط للمالك لاختيار الصحيح):'
                      : 'Unverified online directory candidates (owner reference only):'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {UNVERIFIED_PHONE_CANDIDATES.map((cand) => (
                      <button
                        key={cand}
                        type="button"
                        onClick={() => {
                          onUpdateSettings({
                            officialPhone: cand,
                            phoneConfirmed: false,
                          });
                          flashStatus(
                            isAr
                              ? 'تم وضع الرقم للمراجعة — فعّل خيار التأكيد لنشره'
                              : 'Loaded for review — toggle confirm to publish'
                          );
                        }}
                        dir="ltr"
                        className="px-3.5 py-1.5 text-sm font-bold bg-[#FFF5E9] border border-[#563522]/25 hover:border-[#B77A45] text-[#171311] rounded-md tabular-nums cursor-pointer"
                      >
                        {cand}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Official Phone */}
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-[#171311]">
                      {isAr ? 'رقم الهاتف الرسمي' : 'Official Phone Number'}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={settings.officialPhone}
                      onChange={(e) => {
                        onUpdateSettings({ officialPhone: e.target.value });
                      }}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm tabular-nums"
                    />
                    {settings.officialPhone.trim() && (
                      <p className="text-xs text-[#563522] tabular-nums" dir="ltr">
                        International:{' '}
                        {formatEgyptianPhoneForIntl(settings.officialPhone)}
                      </p>
                    )}
                    <label className="inline-flex items-center gap-2 text-sm text-[#171311] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.phoneConfirmed}
                        onChange={(e) => {
                          onUpdateSettings({
                            phoneConfirmed: e.target.checked,
                          });
                          flashStatus(
                            e.target.checked
                              ? isAr
                                ? 'تم تأكيد رقم الهاتف ونشره'
                                : 'Official phone confirmed & published'
                              : isAr
                                ? 'تم إخفاء الرقم عن العرض الرسمي'
                                : 'Phone set back to pending'
                          );
                        }}
                        className="accent-[#563522] w-4 h-4"
                      />
                      <span>
                        {isAr
                          ? 'تأكيد واعتماد هذا الرقم للنشر الرسمي'
                          : 'Confirm this number as official'}
                      </span>
                    </label>
                  </div>

                  {/* Official WhatsApp */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-sm font-bold text-[#171311]">
                        {isAr ? 'رقم واتساب الرسمي' : 'Official WhatsApp Number'}
                      </label>
                      {settings.officialPhone.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings({
                              officialWhatsapp: settings.officialPhone,
                            });
                            flashStatus(
                              isAr ? 'تم نسخ رقم الهاتف' : 'Copied from phone'
                            );
                          }}
                          className="text-xs text-[#563522] underline underline-offset-4 cursor-pointer"
                        >
                          {isAr ? 'نفس رقم الهاتف' : 'Same as phone'}
                        </button>
                      )}
                    </div>
                    <input
                      type="tel"
                      dir="ltr"
                      value={settings.officialWhatsapp}
                      onChange={(e) =>
                        onUpdateSettings({ officialWhatsapp: e.target.value })
                      }
                      placeholder="01XXXXXXXXX"
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm tabular-nums"
                    />
                    <label className="inline-flex items-center gap-2 text-sm text-[#171311] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.whatsappConfirmed}
                        onChange={(e) => {
                          onUpdateSettings({
                            whatsappConfirmed: e.target.checked,
                          });
                          flashStatus(
                            e.target.checked
                              ? isAr
                                ? 'تم تأكيد رقم واتساب وتفعيل الأزرار'
                                : 'WhatsApp confirmed & buttons enabled'
                              : isAr
                                ? 'تم إيقاف أزرار واتساب مؤقتاً'
                                : 'WhatsApp set back to pending'
                          );
                        }}
                        className="accent-[#563522] w-4 h-4"
                      />
                      <span>
                        {isAr
                          ? 'تأكيد واعتماد واتساب وتفعيل أزرار التواصل'
                          : 'Confirm WhatsApp & enable buttons'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2 pt-3 border-t border-[#563522]/12">
                  <label className="block text-sm font-bold text-[#171311]">
                    {isAr ? 'البريد الإلكتروني الرسمي' : 'Business Email'}
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={settings.businessEmail}
                    onChange={(e) =>
                      onUpdateSettings({ businessEmail: e.target.value })
                    }
                    placeholder="info@example.com"
                    className="w-full max-w-md px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Social Media Card */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr ? 'روابط التواصل الاجتماعي' : 'Social Media Links'}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr
                      ? 'أضف الروابط الرسمية المعتمدة فقط — لا يتم عرض أي رابط فارغ.'
                      : 'Add confirmed official URLs only — empty fields remain hidden publicly.'}
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      key: 'facebookUrl' as const,
                      label: 'Facebook URL',
                      placeholder: 'https://facebook.com/...',
                    },
                    {
                      key: 'instagramUrl' as const,
                      label: 'Instagram URL',
                      placeholder: 'https://instagram.com/...',
                    },
                    {
                      key: 'tiktokUrl' as const,
                      label: 'TikTok URL',
                      placeholder: 'https://tiktok.com/@...',
                    },
                  ].map((field) => (
                    <div key={field.key} className="space-y-1.5">
                      <label className="block text-sm font-bold text-[#171311]">
                        {field.label}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          dir="ltr"
                          value={settings[field.key]}
                          onChange={(e) =>
                            onUpdateSettings({ [field.key]: e.target.value })
                          }
                          onBlur={(e) =>
                            onUpdateSettings({
                              [field.key]: sanitizeOptionalUrl(e.target.value),
                            })
                          }
                          placeholder={field.placeholder}
                          className="flex-1 px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                        />
                        {settings[field.key] && (
                          <a
                            href={settings[field.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-10 h-10 border border-[#563522]/25 rounded-lg text-[#563522] hover:bg-[#F8DFC5]"
                            aria-label={`Open ${field.label}`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. BRAND, LOGO, MAP & GALLERY */}
          {activeTab === 'brand' && (
            <div className="space-y-6">
              {/* Original Logo Upload */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#171311]">
                    {isAr
                      ? 'شعار حميد أفندي الأصلي'
                      : 'Original Hamid Afandi Logo'}
                  </h2>
                  <p className="text-sm text-[#563522]">
                    {isAr
                      ? 'ارفع ملف الشعار الأصلي المعتمد (PNG / JPG / SVG / WebP) ليظهر في الهيدر والرئيسية والفوتر دون أي تعديل أو إعادة رسم.'
                      : 'Upload the exact original circular Hamid Afandi logo file. It displays unaltered across the site.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-[#171311]">
                    <BrandLogo
                      logoDataUrl={settings.logoDataUrl}
                      size="lg"
                      variant="dark"
                    />
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F8DFC5]">
                    <BrandLogo
                      logoDataUrl={settings.logoDataUrl}
                      size="lg"
                      variant="light"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                    />
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171311] hover:bg-[#563522] text-[#FFF5E9] text-sm font-bold rounded-md cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>
                        {settings.logoDataUrl
                          ? isAr
                            ? 'تحديث ملف الشعار'
                            : 'Replace Logo File'
                          : isAr
                            ? 'رفع الشعار الأصلي'
                            : 'Upload Original Logo'}
                      </span>
                    </button>
                    {settings.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => onUpdateSettings({ logoDataUrl: null })}
                        className="text-xs text-red-800 hover:underline text-start cursor-pointer"
                      >
                        {isAr ? 'إزالة الشعار المرفوع' : 'Remove uploaded logo'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Coffee Beans Weight Unit */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#171311]">
                  {isAr
                    ? 'وحدة وزن أسعار البن'
                    : 'Coffee Beans Weight Unit'}
                </h2>
                <p className="text-sm text-[#563522]">
                  {isAr
                    ? 'اترك الحقل فارغاً إذا لم يتم تأكيد وحدة الوزن بعد (مثال: للكيلو / 500 جرام / 250 جرام).'
                    : 'Leave blank until confirmed by the owner (e.g., per 1 kg, per 500 g, per 250 g).'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder={isAr ? 'مثال: للكيلو (بالعربية)' : 'Arabic unit label'}
                    value={settings.beansWeightUnitAr}
                    onChange={(e) =>
                      onUpdateSettings({ beansWeightUnitAr: e.target.value })
                    }
                    className="px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    placeholder="e.g., per 1 kg (English)"
                    value={settings.beansWeightUnitEn}
                    onChange={(e) =>
                      onUpdateSettings({ beansWeightUnitEn: e.target.value })
                    }
                    className="px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Google Maps Settings */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#B77A45]">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    {isAr
                      ? 'أمام كوبري نشا، نبروه، الدقهلية'
                      : 'In front of Nasha Bridge, Nabaroh'}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#171311]">
                  {isAr
                    ? 'إعدادات خرائط جوجل'
                    : 'Google Maps Settings'}
                </h2>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#171311]">
                      {isAr
                        ? 'رابط تضمين الخريطة (Google Maps Embed src URL)'
                        : 'Google Maps Embed URL'}
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={settings.mapsEmbedUrl}
                      onChange={(e) =>
                        onUpdateSettings({ mapsEmbedUrl: e.target.value })
                      }
                      placeholder="https://www.google.com/maps/embed?pb=..."
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold text-[#171311]">
                        {isAr
                          ? 'رابط الاتجاهات (احصل على الاتجاهات)'
                          : 'Directions Link URL'}
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSettings({
                            mapsDirectionsUrl: DEFAULT_MAPS_DIRECTIONS_URL,
                          })
                        }
                        className="text-xs text-[#563522] underline underline-offset-4 cursor-pointer"
                      >
                        {isAr ? 'استعادة البحث الافتراضي' : 'Reset search link'}
                      </button>
                    </div>
                    <input
                      type="url"
                      dir="ltr"
                      value={settings.mapsDirectionsUrl}
                      onChange={(e) =>
                        onUpdateSettings({ mapsDirectionsUrl: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-[#FFF5E9] border border-[#563522]/25 rounded-lg text-sm"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm text-[#171311] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.mapPinVerified}
                      onChange={(e) =>
                        onUpdateSettings({ mapPinVerified: e.target.checked })
                      }
                      className="accent-[#563522] w-4 h-4"
                    />
                    <span>
                      {isAr
                        ? 'تأكيد أن الدبوس المضاف هو الموقع الرسمي الدقيق للمكان'
                        : 'Mark this map pin as verified by owner'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Gallery Manager */}
              <div className="bg-[#FFF5E9] border border-[#563522]/15 rounded-2xl p-6 space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#171311]">
                  {isAr ? 'إدارة صور المعرض' : 'Gallery Photo Manager'}
                </h2>

                <div className="bg-[#F8DFC5]/55 rounded-xl p-4 space-y-3">
                  <p className="text-xs font-bold text-[#563522]">
                    {isAr
                      ? 'إضافة صورة حقيقية جديدة من المكان:'
                      : 'Add a new official café photograph:'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={newGalCategory}
                      onChange={(e) =>
                        setNewGalCategory(
                          e.target.value as GalleryItem['category']
                        )
                      }
                      className="px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    >
                      <option value="interior">
                        {isAr ? 'المكان من الداخل' : 'Café Interior'}
                      </option>
                      <option value="coffee">
                        {isAr ? 'القهوة' : 'Coffee'}
                      </option>
                      <option value="hot-drinks">
                        {isAr ? 'المشروبات الساخنة' : 'Hot Drinks'}
                      </option>
                      <option value="cold-drinks">
                        {isAr ? 'المشروبات الباردة' : 'Cold Drinks'}
                      </option>
                      <option value="waffles-pancakes">
                        {isAr ? 'الوافل والبان كيك' : 'Waffles & Pancakes'}
                      </option>
                      <option value="coffee-beans">
                        {isAr ? 'البن' : 'Coffee Beans'}
                      </option>
                    </select>
                    <input
                      type="text"
                      placeholder={isAr ? 'عنوان الصورة (عربي)' : 'Arabic Title'}
                      value={newGalTitleAr}
                      onChange={(e) => setNewGalTitleAr(e.target.value)}
                      className="px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    />
                    <input
                      type="text"
                      placeholder="English Title"
                      value={newGalTitleEn}
                      onChange={(e) => setNewGalTitleEn(e.target.value)}
                      className="px-3 py-2 bg-[#FFF5E9] border border-[#563522]/25 rounded-md text-sm"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#171311] text-[#FFF5E9] text-xs font-bold rounded-md hover:bg-[#563522] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isAr ? 'اختيار صورة وإضافتها' : 'Select & Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleAddGalleryPhoto(e.target.files?.[0])
                      }
                    />
                  </label>
                </div>

                <div className="divide-y divide-[#563522]/12 border-t border-[#563522]/12">
                  {galleryItems.map((g) => (
                    <div
                      key={g.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-16 h-12 rounded-md overflow-hidden bg-[#F8DFC5] shrink-0 flex items-center justify-center">
                          {g.image ? (
                            <img
                              src={g.image}
                              alt={isAr ? g.titleAr : g.titleEn}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-[#563522]/60" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[#171311] truncate">
                            {isAr ? g.titleAr : g.titleEn}
                          </p>
                          <p className="text-xs text-[#563522]">
                            {g.isActualPhoto
                              ? isAr
                                ? 'صورة رسمية معتمدة'
                                : 'Official photo'
                              : isAr
                                ? 'صورة استعراضية مؤقتة'
                                : 'Placeholder preview'}
                          </p>
                        </div>
                      </div>

                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#563522]/25 rounded-md text-[#171311] hover:bg-[#F8DFC5] cursor-pointer whitespace-nowrap self-start sm:self-auto">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {isAr ? 'استبدال بصورة حقيقية' : 'Replace Photo'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleReplaceGalleryPhoto(g.id, e.target.files?.[0])
                          }
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

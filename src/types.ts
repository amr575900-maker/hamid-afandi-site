export type Language = 'ar' | 'en';

export type PageRoute =
  | 'home'
  | 'menu'
  | 'beans'
  | 'about'
  | 'gallery'
  | 'contact'
  | 'admin';

export type MenuCategoryId =
  | 'turkish'
  | 'espresso'
  | 'hot-drinks'
  | 'matcha-boba'
  | 'sodas-water'
  | 'waffles-pancakes'
  | 'add-ons'
  | 'coffee-beans'
  | (string & {});

export interface MenuCategory {
  id: MenuCategoryId;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  coverImage?: string;
  coverPosition?: string;
  accentIcon: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  nameAr: string;
  nameEn: string;
  price?: number;
  priceMedium?: number;
  priceLarge?: number;
  image?: string;
  imagePosition?: string;
  visualVariant?: 'photo' | 'soda' | 'addon' | 'hot';
  featured?: boolean;
  notesAr?: string;
  notesEn?: string;
}

export type GalleryCategoryId =
  | 'all'
  | 'coffee'
  | 'hot-drinks'
  | 'cold-drinks'
  | 'waffles-pancakes'
  | 'coffee-beans'
  | 'interior';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  titleAr: string;
  titleEn: string;
  captionAr: string;
  captionEn: string;
  image?: string;
  imagePosition?: string;
  isActualPhoto?: boolean;
}

export interface BusinessSettings {
  logoDataUrl: string | null;
  officialPhone: string;
  phoneConfirmed: boolean;
  officialWhatsapp: string;
  whatsappConfirmed: boolean;
  businessEmail: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  mapPinVerified: boolean;
  beansWeightUnitAr: string;
  beansWeightUnitEn: string;
}

export type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'contact'
  | 'brand';

export interface SiteContentState {
  settings: BusinessSettings;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  galleryItems: GalleryItem[];
}

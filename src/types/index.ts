export type ProductCategory = 'hidratacio' | 'acne' | 'packs';

export type ProductSizeOption = {
  size: string;
  price: number;
  label: string;
  isMini?: boolean;
};

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'hidratacio' | 'acne';
  containerShape: 'rounded' | 'square';
  basePrice: number;
  exactSize: string;
  hasMiniOption?: boolean;
  sizeOptions?: ProductSizeOption[];
  description: string;
  benefits: string[];
  keyIngredients: string[];
  howToUse: string;
  image: string;
  rating: number;
  reviewsCount: number;
  accentColor: string;
  stepLabel: string;
}

export interface PackRoutine {
  id: string;
  name: string;
  subtitle: string;
  category: 'hidratacio' | 'acne' | 'combo';
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  savings: number;
  productIds: string[];
  productNames: string[];
  description: string;
  image: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  selectedSize: string;
  price: number;
  quantity: number;
  image: string;
  category: 'hidratacio' | 'acne' | 'pack';
  isMini?: boolean;
  isPack?: boolean;
}

export interface VideoSubtitle {
  startSec: number;
  endSec: number;
  text: string;
}

export type SceneVisualType =
  | 'botanical'
  | 'lab'
  | 'ph'
  | 'packaging'
  | 'order'
  | 'compatible'
  | 'incompatible';

export interface VideoScene {
  id: string;
  title: string;
  timeRangeLabel: string;
  startSec: number;
  endSec: number;
  image: string;
  onScreenHeadline: string;
  onScreenBadge: string;
  onScreenPoints: string[];
  visualType: SceneVisualType;
  subtitles: VideoSubtitle[];
}

export interface InteractiveVideo {
  id: string;
  title: string;
  category: string;
  durationLabel: string;
  totalSeconds: number;
  summary: string;
  scenes: VideoScene[];
}

export type GiftOption = 'patches' | 'eye_cream' | null;
export type LegalDocType = 'avis' | 'privacitat' | 'cookies' | null;

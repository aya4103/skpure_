import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, PackRoutine, CartItem, GiftOption, LegalDocType } from '../types';

export function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/index.html') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

interface StoreContextValue {
  pathname: string;
  navigate: (to: string) => void;
  cartItems: CartItem[];
  totalCartCount: number;
  addToCart: (product: Product, size?: string, price?: number, isMini?: boolean) => void;
  addPackToCart: (pack: PackRoutine) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  showPromoBanner: boolean;
  dismissPromoBanner: () => void;
  isPromosModalOpen: boolean;
  setIsPromosModalOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  selectedGift: GiftOption;
  setSelectedGift: (gift: GiftOption) => void;
  legalDoc: LegalDocType;
  setLegalDoc: (doc: LegalDocType) => void;
  toastMessage: string | null;
  prefilledContactProduct: string;
  requestProductInfo: (productName: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    // Support legacy hash URLs on first load if someone bookmarks #seguiment, etc.
    const hash = window.location.hash;
    const current = normalizePathname(window.location.pathname);
    if (current === '/' && hash) {
      if (hash === '#seguiment') return '/tracking';
      if (hash === '#cataleg' || hash === '#packs' || hash === '#hidratacio' || hash === '#acne') return '/cataleg';
      if (hash === '#qui-som') return '/qui-som';
      if (hash === '#blog') return '/blog';
      if (hash === '#contacte') return '/contacte';
    }
    return current;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const [isPromosModalOpen, setIsPromosModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedGift, setSelectedGift] = useState<GiftOption>('patches');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [prefilledContactProduct, setPrefilledContactProduct] = useState<string>('');

  const scrollToHashOrTop = useCallback((hash: string) => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;

      const [rawPath, rawHash] = to.split('#');
      const targetPath = normalizePathname(rawPath || '/');
      const targetHash = rawHash ? `#${rawHash}` : '';
      const fullUrl = `${targetPath}${targetHash}`;

      if (window.location.pathname !== targetPath || window.location.hash !== targetHash) {
        window.history.pushState(null, '', fullUrl);
      }

      setPathname(targetPath);
      scrollToHashOrTop(targetHash);
    },
    [scrollToHashOrTop]
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setPathname(nextPath);
      scrollToHashOrTop(window.location.hash);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToHashOrTop]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, size?: string, price?: number, isMini?: boolean) => {
      const targetSize = size || product.exactSize;
      const targetPrice = price !== undefined ? price : product.basePrice;
      const cartItemId = `${product.id}-${targetSize}`;

      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === cartItemId);
        if (existing) {
          return prev.map((item) =>
            item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: cartItemId,
            productId: product.id,
            name: product.name,
            selectedSize: targetSize,
            price: targetPrice,
            quantity: 1,
            image: product.image,
            category: product.category,
            isMini: isMini || false,
            isPack: false
          }
        ];
      });

      showToast(`Afegit al carret: ${product.name} (${targetSize})`);
    },
    [showToast]
  );

  const addPackToCart = useCallback(
    (pack: PackRoutine) => {
      const cartItemId = `pack-${pack.id}`;

      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === cartItemId);
        if (existing) {
          return prev.map((item) =>
            item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: cartItemId,
            productId: pack.id,
            name: pack.name,
            selectedSize: `Pack Estalvi (-${pack.discountPercentage}%) · ${pack.productNames.length} productes`,
            price: pack.discountedPrice,
            quantity: 1,
            image: pack.image,
            category: 'pack',
            isMini: false,
            isPack: true
          }
        ];
      });

      showToast(`Pack amb ${pack.discountPercentage}% d'estalvi afegit al carret`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const requestProductInfo = useCallback(
    (productName: string) => {
      setPrefilledContactProduct(productName);
      navigate('/contacte');
    },
    [navigate]
  );

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        pathname,
        navigate,
        cartItems,
        totalCartCount,
        addToCart,
        addPackToCart,
        updateQuantity,
        removeItem,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        showPromoBanner,
        dismissPromoBanner: () => setShowPromoBanner(false),
        isPromosModalOpen,
        setIsPromosModalOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        quickViewProduct,
        setQuickViewProduct,
        selectedGift,
        setSelectedGift,
        legalDoc,
        setLegalDoc,
        toastMessage,
        prefilledContactProduct,
        requestProductInfo
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}

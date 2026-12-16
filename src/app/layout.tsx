import React from 'react';
import { Check } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { PromotionsModal } from '../components/PromotionsModal';
import { QuickViewModal } from '../components/QuickViewModal';
import { CheckoutModal } from '../components/CheckoutModal';
import { LegalModal } from '../components/LegalModal';
import { useStore } from '../context/StoreContext';

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const {
    pathname,
    navigate,
    cartItems,
    totalCartCount,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    isCartOpen,
    setIsCartOpen,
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
    toastMessage
  } = useStore();

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-['Plus_Jakarta_Sans']">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#074F57] text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-white/15">
          <span className="w-6 h-6 rounded-full bg-[#74A57F] text-black flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-xs font-bold text-[#74A57F] hover:text-white underline ml-1 cursor-pointer"
          >
            Veure Carret
          </button>
        </div>
      )}

      {/* Shared Fixed/Sticky Top Navbar */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentPath={pathname}
      />

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Shared Corporate Dark Footer (#074F57) */}
      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenPromos={() => setIsPromosModalOpen(true)}
      />

      {/* Global Shared Modals & Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        selectedGift={selectedGift}
        onSelectGift={setSelectedGift}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onOpenPromos={() => {
          setIsCartOpen(false);
          setIsPromosModalOpen(true);
        }}
      />

      <PromotionsModal
        isOpen={isPromosModalOpen}
        onClose={() => setIsPromosModalOpen(false)}
        onNavigateTo={navigate}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
      />

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        selectedGift={selectedGift}
        onClearCart={clearCart}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

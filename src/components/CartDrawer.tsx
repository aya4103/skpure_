import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Gift, Check, Sparkles, Truck } from 'lucide-react';
import { CartItem, GiftOption } from '../types';
import { FREE_GIFTS } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  selectedGift: GiftOption;
  onSelectGift: (gift: GiftOption) => void;
  onOpenCheckout: () => void;
  onOpenPromos: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  selectedGift,
  onSelectGift,
  onOpenCheckout,
  onOpenPromos
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const freeShippingThreshold = 45;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const differenceToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 3.90;

  const qualifiesForGift = totalItemCount >= 2 || items.some((i) => i.isPack);
  const grandTotal = subtotal + shippingCost;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#074F57]" />
              <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                El Teu Carret
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                · {totalItemCount} {totalItemCount === 1 ? 'article' : 'articles'}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Tancar carret"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <div className="flex items-center gap-1.5 text-slate-700">
                <Truck className="w-4 h-4 text-[#074F57]" />
                {subtotal >= freeShippingThreshold ? (
                  <span className="font-bold text-emerald-700">Enviament gratuït desbloquejat</span>
                ) : (
                  <span>
                    Et falten <strong className="text-slate-900">{differenceToFreeShipping.toFixed(2).replace('.', ',')} €</strong> per a enviament gratuït
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold text-slate-500 tabular-nums">{progressPercent.toFixed(0)}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#074F57] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-[#074F57]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">El carret és buit</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs">
                    Explora la línia d'Hidratació o Control de l'Acne per afegir productes a la teva rutina.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#074F57] rounded-xl hover:bg-[#05383E] transition-colors cursor-pointer"
                >
                  Tornar a la botiga
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3"
                    >
                      <div className="w-16 h-16 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-xs font-bold text-slate-900 truncate font-['Outfit']">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                            aria-label={`Eliminar ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-[11px] text-slate-600 mt-0.5">
                          Format: {item.selectedSize}{item.isMini ? ' · Minitalla' : ''}
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 hover:text-[#074F57] cursor-pointer"
                              aria-label="Disminuir quantitat"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-slate-800 tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 hover:text-[#074F57] cursor-pointer"
                              aria-label="Augmentar quantitat"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs font-bold text-slate-900 tabular-nums font-['Outfit']">
                            {(item.price * item.quantity).toFixed(2).replace('.', ',')} €
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Opening Keychain Gift */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-[#074F57]/30 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#074F57] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#074F57]">Oferta d'Obertura</span>
                      <span className="font-bold text-emerald-700">GRATIS</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {FREE_GIFTS.keychain.name}
                    </p>
                  </div>
                </div>

                {/* Gift x2 Selector */}
                <div className="p-3.5 rounded-xl bg-[#077187]/12 border border-[#077187]/35 text-black">
                  <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-[#077187]" />
                      Regal per compra de 2 productes
                    </span>
                    <span>{qualifiesForGift ? 'Desbloquejat' : `Falten ${Math.max(1, 2 - totalItemCount)}`}</span>
                  </div>

                  {qualifiesForGift ? (
                    <div className="space-y-2 mt-2">
                      <button
                        type="button"
                        onClick={() => onSelectGift('patches')}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer ${
                          selectedGift === 'patches'
                            ? 'bg-white border-black font-bold'
                            : 'bg-white/60 border-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Check className={`w-3.5 h-3.5 ${selectedGift === 'patches' ? 'opacity-100' : 'opacity-20'}`} />
                          {FREE_GIFTS.patches.name}
                        </span>
                        <span>0,00 €</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectGift('eye_cream')}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer ${
                          selectedGift === 'eye_cream'
                            ? 'bg-white border-black font-bold'
                            : 'bg-white/60 border-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Check className={`w-3.5 h-3.5 ${selectedGift === 'eye_cream' ? 'opacity-100' : 'opacity-20'}`} />
                          {FREE_GIFTS.eye_cream.name}
                        </span>
                        <span>0,00 €</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPromos();
                      }}
                      className="text-xs font-bold underline mt-1 cursor-pointer"
                    >
                      Veure condicions de les promocions
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Totals & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900 tabular-nums">{subtotal.toFixed(2).replace('.', ',')} €</span>
                </div>
                <div className="flex justify-between">
                  <span>Enviament</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {shippingCost === 0 ? 'Gratuït' : `${shippingCost.toFixed(2).replace('.', ',')} €`}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-extrabold text-slate-900 font-['Outfit']">
                  <span>Total</span>
                  <span className="tabular-nums">{grandTotal.toFixed(2).replace('.', ',')} €</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#074F57] hover:bg-[#05383E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Finalitzar Comanda</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full text-center text-xs font-semibold text-slate-600 hover:text-slate-900 py-1 cursor-pointer"
              >
                Tornar a la botiga
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

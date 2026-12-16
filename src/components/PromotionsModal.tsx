import React from 'react';
import { X, ArrowLeft, Gift, Sparkles, Package, Check, ShoppingBag } from 'lucide-react';
import { GIFTS_IMAGE } from '../data/products';

interface PromotionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTo: (sectionId: string) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export const PromotionsModal: React.FC<PromotionsModalProps> = ({
  isOpen,
  onClose,
  onNavigateTo,
  onOpenCart,
  cartCount
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with clear (X) and Tornar a la botiga */}
        <div className="sticky top-0 z-20 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tornar a la botiga</span>
          </button>

          <h3 id="promo-modal-title" className="text-base font-bold text-slate-900 font-['Outfit'] hidden sm:block">
            Promocions i Ofertes Especials
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Tancar finestra de promocions"
          >
            <span>Tancar [X]</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="rounded-2xl bg-[#074F57] text-white p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#74A57F] block mb-2">
              Promocions Actives SKpure
            </span>
            <h4 className="text-2xl sm:text-3xl font-bold font-['Outfit'] leading-tight">
              Avantatges exclusius en el llançament de SKpure
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              Totes les nostres ofertes són acumulables automàticament al teu carret de compra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Oferta d'Obertura */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#074F57] mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Oferta d'Obertura</span>
                </div>
                <p className="text-sm font-bold text-slate-900 mb-2">
                  Keychain exclusiu de regal
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Gran Obertura! Amb qualsevol comanda de llançament, emporta't de regal un keychain exclusiu de SKpure.
                </p>
              </div>
              <span className="mt-4 pt-3 border-t border-slate-200 text-xs font-bold text-[#074F57]">
                Inclòs automàticament
              </span>
            </div>

            {/* Regal per compra x2 */}
            <div className="p-5 rounded-2xl border border-[#077187]/40 bg-[#077187]/10 flex flex-col justify-between text-black">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-black mb-2">
                  <Gift className="w-4 h-4 text-[#077187]" />
                  <span>Regal per compra</span>
                </div>
                <p className="text-sm font-bold text-black mb-2">
                  2 productes = 1 regal gratis
                </p>
                <p className="text-xs text-black leading-relaxed">
                  Amb la compra de 2 productes de la web, emporta't gratis pegats hidratants per a les ulleres o una crema hidratant per al contorn d'ulls.
                </p>
                <ul className="mt-3 space-y-1 text-xs text-black">
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#077187] shrink-0" />
                    <span>Pegats hidratants per a les ulleres</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#077187] shrink-0" />
                    <span>Crema hidratant contorn d'ulls</span>
                  </li>
                </ul>
              </div>
              <span className="mt-4 pt-3 border-t border-[#077187]/20 text-xs font-bold text-black">
                {cartCount >= 2 ? 'Ja pots triar-lo al carret' : `Et falten ${Math.max(1, 2 - cartCount)} productes`}
              </span>
            </div>

            {/* Packs Estalvi */}
            <div className="p-5 rounded-2xl border border-[#74A57F] bg-[#74A57F]/18 flex flex-col justify-between text-black">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-black mb-2">
                  <Package className="w-4 h-4" />
                  <span>Packs Estalvi</span>
                </div>
                <p className="text-sm font-bold text-black mb-2">
                  Descompte directe del 10%
                </p>
                <p className="text-xs text-black leading-relaxed">
                  Compra la teva rutina en Pack i estalvia un 10% respecte al preu individual.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateTo('/cataleg#packs');
                }}
                className="mt-4 w-full py-2 px-3 bg-[#74A57F] border border-black text-xs font-bold text-black hover:bg-[#077187]/25 transition-colors cursor-pointer"
              >
                Veure Packs Estalvi
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={GIFTS_IMAGE}
              alt="Regals exclusius de llançament SKpure"
              className="w-full sm:w-40 aspect-[4/3] object-cover rounded-xl border border-slate-200"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <h5 className="text-sm font-bold text-slate-900 font-['Outfit']">
                Keychain de col·leccionista i tractament per al contorn d'ulls
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cada comanda s'envia amb protecció tèrmica i els obsequis seleccionats directament des del nostre centre a Barcelona.
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 z-20 bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 text-sm font-bold text-slate-800 bg-white hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tornar a la botiga</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="w-full sm:w-auto px-6 py-2.5 text-sm font-bold text-white bg-[#074F57] hover:bg-[#05383E] rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Obrir Carret ({cartCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

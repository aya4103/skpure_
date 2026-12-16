import React, { useState, useEffect } from 'react';
import { X, Check, Plus, Star } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size?: string, price?: number, isMini?: boolean) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart
}) => {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSizeIndex(0);
    setJustAdded(false);
  }, [product]);

  if (!isOpen || !product) return null;

  const hasMini = product.hasMiniOption && product.sizeOptions && product.sizeOptions.length > 1;
  const currentOption = hasMini ? product.sizeOptions![selectedSizeIndex] : null;
  const activeSize = currentOption ? currentOption.size : product.exactSize;
  const activePrice = currentOption ? currentOption.price : product.basePrice;
  const isMini = currentOption ? currentOption.isMini || false : false;

  const isHydration = product.category === 'hidratacio';

  const handleAdd = () => {
    onAddToCart(product, activeSize, activePrice, isMini);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row text-black ${
          isHydration ? 'rounded-3xl' : 'rounded-none'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white text-black hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
          aria-label="Tancar fitxa de producte"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <div
          className={`md:w-1/2 p-6 flex items-center justify-center ${
            isHydration ? 'bg-[#077187]/12' : 'bg-[#74A57F]/18'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-72 object-cover rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 p-6 md:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold mb-1.5">
              <span>{product.stepLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewsCount})
              </span>
            </div>

            <h3 className="text-2xl font-bold font-['Outfit'] text-black">
              {product.name}
            </h3>

            <p className="text-xs font-semibold text-black mt-1">
              {product.subtitle}
            </p>

            <p className="text-xs text-black mt-3 leading-relaxed">
              {product.description}
            </p>

            {hasMini && product.sizeOptions && (
              <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-[11px] font-bold block mb-2">
                  Format del sèrum:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {product.sizeOptions.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`p-2 rounded-lg text-xs font-bold text-left border cursor-pointer ${
                        selectedSizeIndex === idx
                          ? isHydration
                            ? 'bg-[#077187]/30 text-black border-black'
                            : 'bg-[#74A57F] text-black border-black'
                          : 'bg-white text-black border-slate-300'
                      }`}
                    >
                      <span className="block">{opt.label}</span>
                      <span className="text-[11px]">{opt.price.toFixed(2).replace('.', ',')} €</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider block mb-1">
                Mode d'ús:
              </span>
              <p className="text-xs text-black leading-relaxed">
                {product.howToUse}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold block">
                Preu ({activeSize})
              </span>
              <span className="text-2xl font-extrabold font-['Outfit'] tabular-nums">
                {activePrice.toFixed(2).replace('.', ',')} €
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={justAdded}
              className={`px-5 py-3 font-bold text-xs inline-flex items-center gap-2 cursor-pointer border border-black transition-colors ${
                isHydration
                  ? 'rounded-full bg-[#077187]/25 hover:bg-[#74A57F] text-black'
                  : 'rounded-none bg-[#74A57F] hover:bg-[#077187]/25 text-black'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Afegit!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Afegir al carret</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

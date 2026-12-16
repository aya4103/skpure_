import React, { useState } from 'react';
import { ShieldCheck, Plus, Eye, Check, MessageSquare } from 'lucide-react';
import { Product } from '../types';
import { ACNE_PRODUCTS } from '../data/products';

interface AcneSectionProps {
  onAddToCart: (product: Product, size?: string, price?: number, isMini?: boolean) => void;
  onQuickView: (product: Product) => void;
  onRequestInfo: (productName: string) => void;
}

export const AcneSection: React.FC<AcneSectionProps> = ({
  onAddToCart,
  onQuickView,
  onRequestInfo
}) => {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, 'standard' | 'mini'>>({
    skalicylic: 'standard',
    'skalm-skin': 'standard'
  });

  const [addedAnimation, setAddedAnimation] = useState<Record<string, boolean>>({});

  const handleToggleSize = (productId: string, sizeType: 'standard' | 'mini') => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: sizeType }));
  };

  const handleAdd = (product: Product) => {
    let size = product.exactSize;
    let price = product.basePrice;
    let isMini = false;

    if (product.hasMiniOption && product.sizeOptions) {
      const currentSelection = selectedSizes[product.id] || 'standard';
      const option = currentSelection === 'mini' ? product.sizeOptions[1] : product.sizeOptions[0];
      size = option.size;
      price = option.price;
      isMini = option.isMini || false;
    }

    onAddToCart(product, size, price, isMini);

    setAddedAnimation((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedAnimation((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <div id="acne" className="py-16 bg-[#74A57F]/15 border-b border-[#74A57F]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — Totes les lletres en negre (#000000) */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black mb-2">
            <ShieldCheck className="w-4 h-4 text-black" />
            <span>Línia 2 · Tractament per a l'Acne</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black font-['Outfit'] text-balance">
            Línia Control de l'Acne: precisió clínica contra brots i marques
          </h3>

          <p className="mt-3 text-sm sm:text-base text-black leading-relaxed">
            Disseny d'envasos estructurats, quadrats i angulars inspirats en la precisió farmacèutica. Actius queratolítics i calmants com l'àcid salicílic, la niacinamida, l'àcid azelaic, les càpsules d'arbre del te i l'àcid hipoclorós.
          </p>
        </div>

        {/* Product Grid — Square & Angular Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACNE_PRODUCTS.map((product) => {
            const hasMini = product.hasMiniOption && product.sizeOptions;
            const currentSelection = selectedSizes[product.id] || 'standard';
            const currentOption = hasMini
              ? currentSelection === 'mini'
                ? product.sizeOptions![1]
                : product.sizeOptions![0]
              : null;
            const displayPrice = currentOption ? currentOption.price : product.basePrice;
            const displaySize = currentOption ? currentOption.size : product.exactSize;
            const isAdded = addedAnimation[product.id];

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-white rounded-none p-5 border-2 border-[#74A57F] hover:border-black transition-all duration-200 shadow-[4px_4px_0px_0px_#74A57F] hover:shadow-[6px_6px_0px_0px_#077187] text-black"
              >
                {/* Top Metadata */}
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-black mb-3 pb-2 border-b border-[#74A57F]/40">
                  <span>{product.stepLabel}</span>
                  <span className="tabular-nums">{displaySize}</span>
                </div>

                {/* Product Visual Container — Angular / Square */}
                <div className="relative aspect-square w-full rounded-none bg-[#74A57F]/15 border border-[#74A57F]/45 overflow-hidden mb-5">
                  <img
                    src={product.image}
                    alt={`${product.name} - envàs quadrat i angular de la línia Acne SKpure`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-none bg-[#74A57F] text-black text-xs font-bold border border-black hover:bg-[#077187]/25 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    aria-label={`Veure detalls de ${product.name}`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Fitxa</span>
                  </button>
                </div>

                {/* Product Details — All text strictly black */}
                <div className="flex-1 flex flex-col text-black">
                  <h4 className="text-xl font-bold text-black tracking-tight font-['Outfit']">
                    {product.name}
                  </h4>

                  <p className="text-xs font-semibold text-black mt-1 mb-2">
                    {product.subtitle}
                  </p>

                  <p className="text-xs text-black leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Minitalla Selector for SKalicylic & SKalm skin */}
                  {hasMini && product.sizeOptions && (
                    <div className="mb-4 p-2.5 rounded-none bg-[#74A57F]/25 border border-[#74A57F]">
                      <span className="text-[11px] font-bold text-black block mb-1.5">
                        Selecciona format:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleSize(product.id, 'standard')}
                          className={`px-2 py-1.5 text-[11px] font-bold rounded-none transition-all cursor-pointer border ${
                            currentSelection === 'standard'
                              ? 'bg-[#74A57F] text-black border-black'
                              : 'bg-white text-black border-black/30 hover:bg-[#74A57F]/30'
                          }`}
                        >
                          {product.sizeOptions[0].label}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSize(product.id, 'mini')}
                          className={`px-2 py-1.5 text-[11px] font-bold rounded-none transition-all cursor-pointer border ${
                            currentSelection === 'mini'
                              ? 'bg-[#74A57F] text-black border-black'
                              : 'bg-white text-black border-black/30 hover:bg-[#74A57F]/30'
                          }`}
                        >
                          {product.sizeOptions[1].label}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Key Actives */}
                  <div className="mb-4 pt-2 border-t border-[#74A57F]/40 text-xs text-black">
                    <span className="font-bold block mb-1">Actius principals:</span>
                    <span>{product.keyIngredients.join(' · ')}</span>
                  </div>
                </div>

                {/* Price & Dual Actions */}
                <div className="pt-3 border-t-2 border-black space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-black block">
                        Preu ({displaySize})
                      </span>
                      <span className="text-xl font-extrabold text-black tabular-nums font-['Outfit']">
                        {displayPrice.toFixed(2).replace('.', ',')} €
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none font-bold text-xs transition-all cursor-pointer border border-black ${
                        isAdded
                          ? 'bg-[#077187]/30 text-black'
                          : 'bg-[#74A57F] hover:bg-[#077187]/30 text-black'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Afegit!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Afegir al carret</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestInfo(product.name)}
                    className="w-full py-1.5 px-3 rounded-none text-xs font-semibold text-black bg-[#74A57F]/20 hover:bg-[#74A57F]/40 border border-black/30 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Demanar informació</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Droplets, Plus, Eye, Check, MessageSquare } from 'lucide-react';
import { Product } from '../types';
import { HYDRATION_PRODUCTS } from '../data/products';

interface HydrationSectionProps {
  onAddToCart: (product: Product, size?: string, price?: number, isMini?: boolean) => void;
  onQuickView: (product: Product) => void;
  onRequestInfo: (productName: string) => void;
}

export const HydrationSection: React.FC<HydrationSectionProps> = ({
  onAddToCart,
  onQuickView,
  onRequestInfo
}) => {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, 'standard' | 'mini'>>({
    'sk-hyaluronic-serum': 'standard'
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
    <div id="hidratacio" className="py-16 bg-[#077187]/10 border-y border-[#077187]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — Totes les lletres en negre (#000000) */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black mb-2">
            <Droplets className="w-4 h-4 text-[#077187]" />
            <span>Línia 1 · Hidratació</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black font-['Outfit'] text-balance">
            Línia Hidratació: restauració profunda i barrera cutània
          </h3>

          <p className="mt-3 text-sm sm:text-base text-black leading-relaxed">
            Disseny d'envasos amb línies corbes i suaus que evoquen la fluïdesa de l'aigua. Fórmules amb àcid hialurònic multipes, ceramides i saba de bedoll per hidratar intensament totes les capes de l'epidermis.
          </p>
        </div>

        {/* Product Grid — Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {HYDRATION_PRODUCTS.map((product) => {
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
                className="group flex flex-col justify-between bg-white rounded-[2rem] p-6 border-2 border-[#077187]/40 hover:border-[#077187] transition-all duration-200 shadow-sm hover:shadow-lg text-black"
              >
                {/* Top Metadata — Clean text, no pill spam */}
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-black mb-4">
                  <span>{product.stepLabel}</span>
                  <span className="tabular-nums">{displaySize}</span>
                </div>

                {/* Product Visual Container — Smooth curves */}
                <div className="relative aspect-[4/3] w-full rounded-[1.5rem] bg-[#077187]/12 overflow-hidden mb-5">
                  <img
                    src={product.image}
                    alt={`${product.name} - envàs arrodonit de la línia Hidratació SKpure`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-black text-xs font-bold shadow-sm border border-[#077187]/35 hover:bg-[#077187]/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    aria-label={`Veure detalls de ${product.name}`}
                  >
                    <Eye className="w-3.5 h-3.5 text-[#077187]" />
                    <span>Fitxa</span>
                  </button>
                </div>

                {/* Product Details — All text strictly black */}
                <div className="flex-1 flex flex-col text-black">
                  <h4 className="text-xl font-bold text-black tracking-tight font-['Outfit']">
                    {product.name}
                  </h4>

                  <p className="text-xs font-semibold text-black mt-1 mb-2.5">
                    {product.subtitle}
                  </p>

                  <p className="text-xs text-black leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Minitalla Selector for SK hyaluronic serum */}
                  {hasMini && product.sizeOptions && (
                    <div className="mb-4 p-3 rounded-2xl bg-[#077187]/12 border border-[#077187]/35">
                      <span className="text-[11px] font-bold text-black block mb-2">
                        Selecciona format (Estàndard o Minitalla):
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleSize(product.id, 'standard')}
                          className={`px-2.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border ${
                            currentSelection === 'standard'
                              ? 'bg-[#077187]/30 text-black border-black shadow-sm'
                              : 'bg-white text-black border-[#077187]/35 hover:bg-[#077187]/15'
                          }`}
                        >
                          {product.sizeOptions[0].label}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSize(product.id, 'mini')}
                          className={`px-2.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border ${
                            currentSelection === 'mini'
                              ? 'bg-[#077187]/30 text-black border-black shadow-sm'
                              : 'bg-white text-black border-[#077187]/35 hover:bg-[#077187]/15'
                          }`}
                        >
                          {product.sizeOptions[1].label}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Benefits */}
                  <ul className="space-y-1.5 mb-5 text-xs text-black">
                    {product.benefits.slice(0, 2).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#077187] mt-1.5 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & Dual Actions */}
                <div className="pt-4 border-t border-[#077187]/25 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold text-black block">
                        Preu ({displaySize})
                      </span>
                      <span className="text-2xl font-extrabold text-black tabular-nums font-['Outfit']">
                        {displayPrice.toFixed(2).replace('.', ',')} €
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs transition-all cursor-pointer border border-black ${
                        isAdded
                          ? 'bg-[#74A57F] text-black'
                          : 'bg-[#077187]/25 hover:bg-[#74A57F] text-black shadow-sm'
                      }`}
                    >
                      {isAdded ? (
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

                  <button
                    type="button"
                    onClick={() => onRequestInfo(product.name)}
                    className="w-full py-2 px-3 rounded-full text-xs font-semibold text-black bg-[#077187]/12 hover:bg-[#077187]/25 border border-[#077187]/35 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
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

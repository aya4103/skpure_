import React, { useState } from 'react';
import { Package, Check } from 'lucide-react';
import { PACKS_DATA } from '../data/products';
import { PackRoutine } from '../types';

interface PacksSectionProps {
  onAddPackToCart: (pack: PackRoutine) => void;
}

export const PacksSection: React.FC<PacksSectionProps> = ({ onAddPackToCart }) => {
  const [addedPacks, setAddedPacks] = useState<Record<string, boolean>>({});

  const handleAddPack = (pack: PackRoutine) => {
    onAddPackToCart(pack);
    setAddedPacks((prev) => ({ ...prev, [pack.id]: true }));
    setTimeout(() => {
      setAddedPacks((prev) => ({ ...prev, [pack.id]: false }));
    }, 1500);
  };

  return (
    <div id="packs" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Packs Estalvi 10% */}
        <div className="mb-10 rounded-2xl bg-[#074F57] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#74A57F]">
              Packs Estalvi · Descompte del 10%
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-balance">
              Compra la teva rutina en Pack i estalvia un 10% respecte al preu individual
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              Combina tots els passos recomanats en una sola comanda. A més, amb qualsevol pack desbloqueges automàticament el Keychain d'Obertura i el regal per compra de 2 o més productes.
            </p>
          </div>
          <div className="shrink-0 text-left lg:text-right">
            <span className="text-xs text-[#74A57F] font-semibold block">Estalvi directe</span>
            <span className="text-3xl font-extrabold font-['Outfit'] text-white">-10% en Packs</span>
          </div>
        </div>

        {/* 2 Routine Packs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PACKS_DATA.map((pack) => {
            const isAdded = addedPacks[pack.id];
            const isHydration = pack.category === 'hidratacio';

            return (
              <div
                key={pack.id}
                className={`flex flex-col justify-between bg-white p-6 sm:p-7 border-2 transition-all ${
                  isHydration
                    ? 'rounded-[2rem] border-[#077187]/55'
                    : 'rounded-none border-[#74A57F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-4">
                    <span>Estalvi {pack.discountPercentage}% respecte al preu individual</span>
                    <span className="text-[#074F57]">
                      Estalvies {pack.savings.toFixed(2).replace('.', ',')} €
                    </span>
                  </div>

                  <div
                    className={`aspect-[16/9] w-full overflow-hidden mb-5 bg-slate-50 ${
                      isHydration ? 'rounded-2xl' : 'rounded-none'
                    }`}
                  >
                    <img
                      src={pack.image}
                      alt={pack.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <h4 className="text-xl font-bold text-slate-900 font-['Outfit']">
                    {pack.name}
                  </h4>
                  <p className="text-xs font-medium text-slate-600 mt-1 mb-3">
                    {pack.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {pack.description}
                  </p>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Productes inclosos:
                    </span>
                    {pack.productNames.map((prodName, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                        <Check className="w-3.5 h-3.5 text-[#074F57] shrink-0" />
                        <span>{prodName}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="line-through tabular-nums">
                        {pack.originalPrice.toFixed(2).replace('.', ',')} €
                      </span>
                      <span className="font-bold text-[#074F57]">-{pack.discountPercentage}%</span>
                    </div>
                    <span className="text-2xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
                      {pack.discountedPrice.toFixed(2).replace('.', ',')} €
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddPack(pack)}
                    className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold transition-all cursor-pointer ${
                      isHydration ? 'rounded-full' : 'rounded-none'
                    } ${
                      isAdded
                        ? 'bg-[#74A57F] text-black border border-black'
                        : 'bg-[#074F57] hover:bg-[#05383E] text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Pack Afegit!</span>
                      </>
                    ) : (
                      <>
                        <Package className="w-4 h-4" />
                        <span>Afegir Pack al carret</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

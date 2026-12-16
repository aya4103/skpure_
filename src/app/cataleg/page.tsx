import React, { useState } from 'react';
import { HydrationSection } from '../../components/HydrationSection';
import { AcneSection } from '../../components/AcneSection';
import { PacksSection } from '../../components/PacksSection';
import { useStore } from '../../context/StoreContext';

type CatalogFilter = 'all' | 'hidratacio' | 'acne' | 'packs';

export default function CatalegPage() {
  const {
    addToCart,
    addPackToCart,
    setQuickViewProduct,
    requestProductInfo
  } = useStore();

  const [filter, setFilter] = useState<CatalogFilter>('all');

  return (
    <section id="cataleg" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#074F57] block mb-2">
          Catàleg SKpure
        </span>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-['Outfit'] text-balance">
              Dues línies especialitzades per a l&apos;equilibri perfecte de la pell
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Explora la Línia Hidratació i la Línia Control de l&apos;Acne, o estalvia un 10% amb els nostres packs de rutina.
            </p>
          </div>

          {/* Interactive Line Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar per línia de producte"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#074F57] shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Totes les línies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'hidratacio'}
              onClick={() => setFilter('hidratacio')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'hidratacio'
                  ? 'bg-[#077187] text-white shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hidratació
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'acne'}
              onClick={() => setFilter('acne')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'acne'
                  ? 'bg-[#74A57F] text-black shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tractament Acne
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'packs'}
              onClick={() => setFilter('packs')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'packs'
                  ? 'bg-[#074F57] text-white shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Packs (-10%)
            </button>
          </div>
        </div>
      </div>

      {(filter === 'all' || filter === 'hidratacio') && (
        <HydrationSection
          onAddToCart={addToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
          onRequestInfo={requestProductInfo}
        />
      )}

      {(filter === 'all' || filter === 'acne') && (
        <AcneSection
          onAddToCart={addToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
          onRequestInfo={requestProductInfo}
        />
      )}

      {(filter === 'all' || filter === 'packs') && (
        <PacksSection onAddPackToCart={addPackToCart} />
      )}
    </section>
  );
}

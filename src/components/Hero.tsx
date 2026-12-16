import React from 'react';
import { ArrowRight, MessageSquare, Gift, Package, Sparkles, ArrowLeft } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { Link } from './Link';

interface HeroProps {
  showPromoBanner: boolean;
  onDismissPromoBanner: () => void;
  onOpenPromoModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  showPromoBanner,
  onDismissPromoBanner,
  onOpenPromoModal
}) => {
  return (
    <section id="inici" className="bg-white pt-6 pb-16 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Slogan & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#074F57] uppercase">
              <span>SKpure · Dermocosmètica Minimalista</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Barcelona &amp; Seül</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] font-['Outfit'] text-balance">
              Cura facial intel·ligent: hidratació profunda i control eficaç de l&apos;acne
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Fórmules dermatològiques netes dissenyades per restaurar la barrera cutània amb textures d&apos;aigua lleugeres i tractar les imperfeccions sense irritació ni efecte rebot.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/cataleg"
                className="px-6 py-3.5 text-sm font-bold text-white bg-[#074F57] hover:bg-[#05383E] rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>Explorar Catàleg</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contacte"
                className="px-6 py-3.5 text-sm font-bold text-[#074F57] bg-white hover:bg-slate-50 rounded-xl border border-[#074F57] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Assessorament Personalitzat</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              <Link href="/cataleg#hidratacio" className="hover:text-[#077187] transition-colors">
                Línia Hidratació
              </Link>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <Link href="/cataleg#acne" className="hover:text-[#077187] transition-colors">
                Línia Acne
              </Link>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Minitalles disponibles</span>
            </div>
          </div>

          {/* Right Column: Minimalist Skincare Real Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
              <img
                src={HERO_IMAGE}
                alt="Flascons minimalistes SKpure sobre superfície de marbre blanc amb aigua"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Dismissible Promotions & Special Offers Banner */}
        {showPromoBanner ? (
          <div
            aria-label="Promocions i Ofertes Especials"
            className="rounded-2xl border border-[#074F57]/20 bg-slate-50 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#074F57]" />
                <h2 className="text-sm sm:text-base font-bold text-[#074F57] font-['Outfit']">
                  Promocions i Ofertes Especials de Llançament
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenPromoModal}
                  className="px-3 py-1.5 text-xs font-semibold text-[#074F57] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Veure detalls
                </button>
                <button
                  type="button"
                  onClick={onDismissPromoBanner}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                  aria-label="Tancar banner de promocions"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Tornar a la botiga</span>
                  <span aria-hidden="true">·</span>
                  <span>Tancar [X]</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Promo 1: Oferta d'Obertura */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#074F57] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#074F57] block">
                    Oferta d&apos;Obertura
                  </span>
                  <p className="text-xs text-slate-800 mt-1 leading-relaxed">
                    Gran Obertura! Amb qualsevol comanda de llançament, emporta&apos;t de regal un keychain exclusiu de SKpure.
                  </p>
                </div>
              </div>

              {/* Promo 2: Regal per compra */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#077187] text-white flex items-center justify-center shrink-0">
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#077187] block">
                    Regal per compra x2
                  </span>
                  <p className="text-xs text-slate-800 mt-1 leading-relaxed">
                    Amb la compra de 2 productes de la web, emporta&apos;t gratis pegats hidratants per a les ulleres o una crema hidratant per al contorn d&apos;ulls.
                  </p>
                </div>
              </div>

              {/* Promo 3: Packs Estalvi */}
              <Link
                href="/cataleg#packs"
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#74A57F] transition-colors flex items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#74A57F] text-black flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900 block group-hover:text-[#074F57] transition-colors">
                    Packs Estalvi (-10%)
                  </span>
                  <p className="text-xs text-slate-800 mt-1 leading-relaxed">
                    Compra la teva rutina en Pack i estalvia un 10% respecte al preu individual.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenPromoModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#074F57] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Mostrar Ofertes de Llançament</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

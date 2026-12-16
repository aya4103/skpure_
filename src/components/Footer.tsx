import React from 'react';
import { LegalDocType } from '../types';
import { Link } from './Link';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenPromos: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenPromos }) => {
  return (
    <footer className="bg-[#074F57] text-white pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl shadow-sm"
              aria-label="SKpure Inici"
            >
              <img
                src="/assets/skpure-logo.png"
                alt="SKpure"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-white/80 max-w-sm leading-relaxed">
              Cura facial intel·ligent: hidratació profunda i control eficaç de l'acne amb fórmules dermatològiques netes.
            </p>
            <p className="text-xs text-white/70">
              Carrer de Provença, 245, 08008 Barcelona · info@skpure.cat
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#74A57F]">
              Navegació
            </h4>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Inici
                </Link>
              </li>
              <li>
                <Link href="/cataleg" className="hover:text-white transition-colors">
                  Catàleg de Productes
                </Link>
              </li>
              <li>
                <Link href="/qui-som" className="hover:text-white transition-colors">
                  Qui Som
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog Dermatològic
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="hover:text-white transition-colors">
                  Seguiment d&apos;Enviaments
                </Link>
              </li>
              <li>
                <Link href="/contacte" className="hover:text-white transition-colors">
                  Contacte
                </Link>
              </li>
            </ul>
          </div>

          {/* Promotions Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#74A57F]">
              Avantatges SKpure
            </h4>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <button
                  type="button"
                  onClick={onOpenPromos}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Oferta d'Obertura: Keychain exclusiu de regal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPromos}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Regal per compra de 2 productes (pegats o contorn d'ulls)
                </button>
              </li>
              <li>
                <Link href="/cataleg#packs" className="hover:text-white transition-colors">
                  Packs Estalvi: -10% respecte al preu individual
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & 3 Mandatory Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <div>
            © {new Date().getFullYear()} SKpure. Tots els drets reservats.
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('avis')}
              className="text-white hover:text-[#74A57F] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Avís Legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacitat')}
              className="text-white hover:text-[#74A57F] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Privacitat
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="text-white hover:text-[#74A57F] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Cookies
            </button>
          </div>
        </div>

        {/* Educational Notice at the bottom of the page */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center text-xs text-white/75 leading-relaxed">
          <strong className="text-[#74A57F] font-semibold">Projecte educatiu:</strong> Aquesta pàgina web té una finalitat exclusivament educativa i formativa. No és una botiga comercial real i totes les compres, preus i dades mostrades són simulades.
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from './Link';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  currentPath: string;
}

const NAV_LINKS = [
  { id: 'inici', label: 'Inici', href: '/' },
  { id: 'cataleg', label: 'Catàleg', href: '/cataleg' },
  { id: 'qui-som', label: 'Qui Som', href: '/qui-som' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'seguiment', label: 'Seguiment', href: '/tracking' },
  { id: 'contacte', label: 'Contacte', href: '/contacte' }
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  currentPath
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Official SKpure Logo top-left */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#074F57] rounded-lg py-1"
          aria-label="SKpure Inici"
        >
          <img
            src="/assets/skpure-logo.png"
            alt="SKpure"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </Link>

        {/* Zone 2: Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Navegació principal"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#074F57] font-bold border-[#074F57]'
                    : 'text-slate-600 border-transparent hover:text-[#074F57] hover:border-[#077187]/50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Cart Action + Mobile Hamburger Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#074F57] text-white text-xs sm:text-sm font-semibold hover:bg-[#05383E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Obrir carret de compra"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Carret</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold rounded-full bg-[#74A57F] text-black tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-[#074F57] hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tancar menú' : 'Obrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegació mòbil"
          className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#077187]/15 text-[#074F57] font-bold'
                    : 'font-medium text-slate-700 hover:bg-slate-50 hover:text-[#074F57]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};

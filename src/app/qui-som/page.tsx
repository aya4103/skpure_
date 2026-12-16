import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { AboutSection } from '../../components/AboutSection';
import { Link } from '../../components/Link';

export default function QuiSomPage() {
  return (
    <div className="bg-white">
      <AboutSection />

      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h2 className="text-xl font-bold text-[#074F57] font-['Outfit']">
              Vols descobrir quina línia s&apos;adapta millor a la teva pell?
            </h2>
            <p className="text-sm text-slate-600">
              Consulta tots els productes de les línies d&apos;Hidratació i Control de l&apos;Acne o demana assessorament al nostre equip.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/cataleg"
              className="px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#074F57] hover:bg-[#05383E] rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Veure el Catàleg</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contacte"
              className="px-5 py-3 text-xs sm:text-sm font-bold text-[#074F57] bg-white hover:bg-slate-50 border border-[#074F57] rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contactar</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { ShieldCheck, Droplets, Sparkles } from 'lucide-react';
import { QUI_SOM_IMAGE } from '../data/products';

export const AboutSection: React.FC = () => {
  return (
    <section id="qui-som" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Real studio image */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[4/3]">
              <img
                src={QUI_SOM_IMAGE}
                alt="Laboratori i textures minimalistes de SKpure"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#074F57]">
              Qui Som · Filosofia SKpure
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-['Outfit'] text-balance">
              Ciència dermatològica neta per reparar la barrera cutània i tractar l'acne sense irritació
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>SKpure</strong> neix a Barcelona amb una premissa clara: cuidar la pell no ha de ser una lluita agressiva contra els brots ni una acumulació innecessària de passos. Formulem tractaments minimalistes d'inspiració coreana centrats en dues necessitats reals i complementàries.
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Eliminem perfums sintètics, alcohol dessecant i silicones oclusives per garantir la màxima tolerància. Mentre la nostra línia d'hidratació reconstrueix la barrera lipídica amb àcid hialurònic i ceramides, la línia antiacne regula el sèu i calma la inflamació respectant l'equilibri del microbioma.
            </p>

            {/* Three Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <Droplets className="w-5 h-5 text-[#077187] mb-2" />
                <h3 className="text-xs font-bold text-slate-900">Barrera Cutània</h3>
                <p className="text-xs text-slate-600 mt-1">
                  pH fisiològic 5,5 i lípids biomimètics per a una pell resistent.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <ShieldCheck className="w-5 h-5 text-[#74A57F] mb-2" />
                <h3 className="text-xs font-bold text-slate-900">Acne Sense Irritació</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Actius microencapsulats eficaços sense causar descamació.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <Sparkles className="w-5 h-5 text-[#074F57] mb-2" />
                <h3 className="text-xs font-bold text-slate-900">Fórmules Netes</h3>
                <p className="text-xs text-slate-600 mt-1">
                  100% vegà, testat dermatològicament i sense fragàncies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

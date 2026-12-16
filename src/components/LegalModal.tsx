import React from 'react';
import { X } from 'lucide-react';
import { LegalDocType } from '../types';

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<Exclude<LegalDocType, null>, { title: string; body: string[] }> = {
  avis: {
    title: 'Avís Legal',
    body: [
      'Caràcter educatiu: Aquesta pàgina web té una finalitat exclusivament educativa i acadèmica. No constitueix una botiga comercial real, no realitza vendes ni processa pagaments reals, i tots els productes, promocions i formularis tenen un propòsit purament demostratiu i formatiu.',
      'En compliment de la Llei 34/2002, d\'11 de juliol, de Serveis de la Societat de la Informació i de Comerç Electrònic, s\'informa que aquest projecte acadèmic simula la marca SKpure Dermocosmètica S.L., amb adreça fictícia al Carrer de Provença, 245, 08008 Barcelona.',
      'Correu electrònic de contacte: info@skpure.cat · Telèfon: +34 93 214 55 80.',
      'Tots els continguts, textos, fotografies, marques i dissenys d\'envasos de SKpure es presenten amb finalitat didàctica i estan protegits per la normativa de propietat intel·lectual vigent.'
    ]
  },
  privacitat: {
    title: 'Política de Privacitat',
    body: [
      'A SKpure tractem les dades personals facilitades a través del formulari de contacte i del procés de compra amb total confidencialitat i en compliment del Reglament General de Protecció de Dades (RGPD).',
      'La finalitat única del tractament és atendre consultes d\'assessorament dermatològic, gestionar comandes i enviar informació sol·licitada per la persona interessada.',
      'Pots exercir els teus drets d\'accés, rectificació, supressió i oposició escrivint a info@skpure.cat.'
    ]
  },
  cookies: {
    title: 'Política de Cookies',
    body: [
      'Aquest lloc web utilitza únicament galetes tècniques essencials per mantenir el funcionament del carret de compra i les preferències de navegació dins la sessió actual.',
      'No utilitzem galetes publicitàries de tercers ni perfils comercials intrusius sense el teu consentiment previ.',
      'Pots configurar o bloquejar l\'ús de galetes en qualsevol moment des de les opcions del teu navegador.'
    ]
  }
};

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  if (!docType) return null;

  const content = LEGAL_CONTENT[docType];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Tancar document legal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
          {content.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-white bg-[#074F57] hover:bg-[#05383E] rounded-xl transition-colors cursor-pointer"
          >
            Tancar
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Lock } from 'lucide-react';
import { CartItem, GiftOption } from '../types';
import { FREE_GIFTS } from '../data/products';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedGift: GiftOption;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  selectedGift,
  onClearCart
}) => {
  const [formData, setFormData] = useState({
    nom: '',
    cognoms: '',
    email: '',
    telefon: '',
    adreca: '',
    ciutat: '',
    codiPostal: '',
    metodePagament: 'targeta'
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 45 ? 0 : 3.90;
  const grandTotal = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomOrderNum = Math.floor(100000 + Math.random() * 900000).toString();
    setOrderNumber(randomOrderNum);
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#074F57]" />
            <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
              {orderPlaced ? 'Comanda Confirmada' : 'Finalització Segura SKpure'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 cursor-pointer"
            aria-label="Tancar finestra"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Gràcies per la teva compra a SKpure
              </span>
              <h4 className="text-2xl font-bold text-slate-900 font-['Outfit'] mt-1">
                Comanda #{orderNumber} registrada correctament
              </h4>
              <p className="text-xs text-slate-600 mt-2 max-w-md mx-auto">
                Hem enviat el comprovant a <strong>{formData.email}</strong>. Prepararem el teu paquet des de Barcelona.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#077187]/12 border border-[#077187]/30 text-left space-y-1.5 max-w-md mx-auto text-xs text-black">
              <span className="font-bold uppercase tracking-wider block">
                Obsequis inclosos:
              </span>
              <p>· {FREE_GIFTS.keychain.name}</p>
              {selectedGift && (
                <p>
                  · {selectedGift === 'patches' ? FREE_GIFTS.patches.name : FREE_GIFTS.eye_cream.name}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                onClose();
              }}
              className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#074F57] hover:bg-[#05383E] transition-colors cursor-pointer"
            >
              Tornar a la botiga
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">
                {items.length} productes (+ obsequis inclosos)
              </span>
              <span className="text-base font-bold text-slate-900 font-['Outfit'] tabular-nums">
                Total: {grandTotal.toFixed(2).replace('.', ',')} €
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Nom *</label>
                <input
                  type="text"
                  name="nom"
                  required
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Laia"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Cognoms *</label>
                <input
                  type="text"
                  name="cognoms"
                  required
                  value={formData.cognoms}
                  onChange={handleChange}
                  placeholder="Soler Valls"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Correu electrònic *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="laia@exemple.cat"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Telèfon *</label>
                <input
                  type="tel"
                  name="telefon"
                  required
                  value={formData.telefon}
                  onChange={handleChange}
                  placeholder="+34 600 123 456"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-slate-700 mb-1 font-semibold">Adreça d'enviament *</label>
                <input
                  type="text"
                  name="adreca"
                  required
                  value={formData.adreca}
                  onChange={handleChange}
                  placeholder="Carrer de Provença, 245"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Ciutat *</label>
                <input
                  type="text"
                  name="ciutat"
                  required
                  value={formData.ciutat}
                  onChange={handleChange}
                  placeholder="Barcelona"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Codi Postal *</label>
                <input
                  type="text"
                  name="codiPostal"
                  required
                  value={formData.codiPostal}
                  onChange={handleChange}
                  placeholder="08008"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#074F57]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-[#074F57] hover:bg-[#05383E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Confirmar Comanda · {grandTotal.toFixed(2).replace('.', ',')} €</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

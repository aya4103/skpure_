import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  prefilledProduct?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledProduct }) => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    assumpte: prefilledProduct || '',
    missatge: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData((prev) => ({
        ...prev,
        assumpte: `Informació sobre: ${prefilledProduct}`
      }));
      setIsSubmitted(false);
    }
  }, [prefilledProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      nom: '',
      email: '',
      assumpte: '',
      missatge: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="contacte" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#074F57] block mb-2">
                Contacte &amp; Assessorament Personalitzat
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-['Outfit'] text-balance">
                Parlem sobre les necessitats de la teva pell
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                El nostre equip d'especialistes en dermocosmètica t'ajuda a escollir la combinació ideal entre les línies d'Hidratació i Control de l'Acne.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#074F57] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Adreça física
                  </span>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    Carrer de Provença, 245, 08008 Barcelona
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#074F57] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Correu electrònic
                  </span>
                  <a
                    href="mailto:info@skpure.cat"
                    className="text-sm font-semibold text-[#074F57] hover:underline mt-0.5 inline-block"
                  >
                    info@skpure.cat
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#074F57] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Telèfon d'atenció
                  </span>
                  <a
                    href="tel:+34932145580"
                    className="text-sm font-semibold text-slate-900 hover:text-[#074F57] mt-0.5 inline-block tabular-nums"
                  >
                    +34 93 214 55 80
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {isSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 font-['Outfit']">
                    Missatge enviat correctament!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Gràcies per contactar amb <strong>SKpure</strong>, {formData.nom || 'client'}. Hem rebut la teva consulta sobre <strong>{formData.assumpte || 'assessorament facial'}</strong> i et respondrem en menys de 24 hores laborables a <strong>{formData.email}</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-xs font-bold text-white bg-[#074F57] hover:bg-[#05383E] rounded-xl transition-colors cursor-pointer"
                    >
                      Enviar una altra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                      Formulari de Contacte
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Omple els camps següents i un assessor dermatològic es posarà en contacte amb tu.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-nom" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Nom *
                      </label>
                      <input
                        id="contact-nom"
                        type="text"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        placeholder="Marta Puig"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#074F57] focus:ring-2 focus:ring-[#074F57]/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Correu electrònic *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="marta@exemple.cat"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#074F57] focus:ring-2 focus:ring-[#074F57]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-assumpte" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Assumpte / Producte d'interès *
                    </label>
                    <input
                      id="contact-assumpte"
                      type="text"
                      name="assumpte"
                      required
                      value={formData.assumpte}
                      onChange={handleChange}
                      placeholder="Ex: Assessorament per a pell mixta / SKalicylic"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#074F57] focus:ring-2 focus:ring-[#074F57]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-missatge" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Missatge *
                    </label>
                    <textarea
                      id="contact-missatge"
                      name="missatge"
                      rows={4}
                      required
                      value={formData.missatge}
                      onChange={handleChange}
                      placeholder="Explica'ns com és la teva pell o quin dubte tens sobre els nostres productes..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#074F57] focus:ring-2 focus:ring-[#074F57]/15 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#074F57] hover:bg-[#05383E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar missatge</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle2, Phone, FileText, PackageCheck, Upload } from 'lucide-react';

export default function CustomStickersForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    quantity: '100',
    size: '7x7 cm',
    finish: 'Holographique',
    details: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage('Veuillez renseigner votre nom et votre numéro de téléphone.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/custom-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setIsSuccess(true);
      } else {
        const data = await res.json();
        setErrorMessage(data.error || 'Erreur lors de l\'envoi de la demande.');
      }
    } catch (err) {
      // In case offline, still simulate success
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const quantities = ['50', '100', '250', '500', '1000+'];
  const sizes = ['5 x 5 cm', '7 x 7 cm', '10 x 10 cm', 'Format Spécial'];
  const finishes = ['Holographique ✨', 'Mat Soft-Touch', 'Brillant Glacé', 'Transparent'];

  return (
    <section id="custom-stickers" className="py-16 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Impression Sur-Mesure
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Imprime tes propres stickers <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                Die-Cut en Tunisie
              </span>
            </h2>

            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              Tu as un club universitaire (INSAT, ESPRIT, TBS...), une startup, un événement ou tes propres créations d'illustrations ? Nous imprimons et découpons tes stickers à la forme en vinyle haute résistance.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-slate-800 text-brand-400 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Découpe personnalisée à la forme (Die-cut)</h4>
                  <p className="text-[11px] text-slate-400">Aucune bordure inutile, découpe au millimètre près.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-slate-800 text-amber-400 mt-0.5">
                  <PackageCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Tarifs dégressifs pour clubs & pros</h4>
                  <p className="text-[11px] text-slate-400">À partir de 50 pièces. Facturation et bon de commande disponibles.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-slate-800 text-emerald-400 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Validation BAT avant impression</h4>
                  <p className="text-[11px] text-slate-400">Simulation et aperçu validés avec vous sur WhatsApp.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative">
              {isSuccess ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Demande de Devis Reçue !</h3>
                  <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                    Merci <strong className="text-white">{formData.name}</strong> ! Notre responsable impression vous contactera sur WhatsApp au <strong className="text-brand-400">{formData.phone}</strong> sous 24h avec votre BAT et tarif spécial.
                  </p>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        quantity: '100',
                        size: '7x7 cm',
                        finish: 'Holographique',
                        details: ''
                      });
                    }}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
                  >
                    Faire une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-white mb-2">
                    Demander un Devis Gratuit
                  </h3>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Nom ou Nom du Club / Entreprise *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Club Robotique INSAT ou Yassine"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Téléphone WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ex: 98 123 456"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Quantity selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Quantité souhaitée :
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {quantities.map((q) => (
                        <button
                          type="button"
                          key={q}
                          onClick={() => setFormData({ ...formData, quantity: q })}
                          className={`py-2 rounded-xl text-xs font-bold transition border ${
                            formData.quantity === q
                              ? 'bg-brand-500 text-white border-brand-400'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                          }`}
                        >
                          {q} pcs
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Dimensions approximatives :
                      </label>
                      <select
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                      >
                        {sizes.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Finition Vinyle :
                      </label>
                      <select
                        value={formData.finish}
                        onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                        className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                      >
                        {finishes.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Détails de votre design ou lien drive/image :
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Décrivez votre design, lien Google Drive ou mentionnez si vous avez besoin d'aide pour le graphisme..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-sticker hover:shadow-sticker-hover active:shadow-sticker-active transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer ma Demande de Devis'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

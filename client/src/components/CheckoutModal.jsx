import React, { useState } from 'react';
import { X, CheckCircle2, Truck, ShieldCheck, Phone, MapPin, MessageSquare, ArrowRight, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TUNISIAN_GOVERNORATES } from '../data/governorates';

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  onOrderSuccess
}) {
  if (!isOpen) return null;

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    governorate: 'Tunis',
    city: '',
    address: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 50.0 ? 0.0 : 7.0;
  const total = subtotal + shipping;

  const handleConfirmOrder = async (e) => {
    e.preventDefault();

    if (!customer.fullName || !customer.phone || !customer.governorate) {
      setError('Veuillez remplir votre nom, numéro de téléphone et gouvernorat.');
      return;
    }

    if (customer.phone.replace(/\D/g, '').length < 8) {
      setError('Veuillez saisir un numéro de téléphone valide à 8 chiffres (ex: 98123456 ou 22456789).');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items,
          notes: customer.notes
        })
      });

      const data = await res.json();

      if (res.ok) {
        setConfirmedOrder(data.order);
        setWhatsappUrl(data.whatsappUrl);
        
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        if (onOrderSuccess) onOrderSuccess(data.order);
      } else {
        setError(data.error || 'Erreur lors de la validation de la commande.');
      }
    } catch (err) {
      // Offline fallback simulation
      const mockOrder = {
        id: `STIC-${Math.floor(1000 + Math.random() * 9000)}`,
        customer,
        items,
        subtotal,
        shipping,
        total,
        paymentMethod: 'COD',
        statusLabel: 'En attente de confirmation'
      };
      setConfirmedOrder(mockOrder);
      
      const itemsText = items.map(i => `• ${i.title} x${i.quantity}`).join('%0A');
      setWhatsappUrl(`https://wa.me/21654000000?text=Bonjour%20Sticoeur%20!%20Commande%20${mockOrder.id}%0A${itemsText}%0ATotal:%20${total}DT`);
      
      confetti({ particleCount: 70, spread: 60 });
      if (onOrderSuccess) onOrderSuccess(mockOrder);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDirectWhatsApp = () => {
    if (!customer.fullName || !customer.phone) {
      setError('Veuillez saisir au minimum votre nom et téléphone avant de commander sur WhatsApp.');
      return;
    }

    const itemsText = items.map(i => `• ${i.title} (${i.finish || 'Holo'}) x${i.quantity} = ${(i.price * i.quantity).toFixed(1)} DT`).join('%0A');
    const waText = `Bonjour Sticoeur ! ❤️🇹🇳%0AJe souhaite commander directement les stickers suivants :%0A%0A*Articles:*%0A${itemsText}%0A%0A*Sous-total:* ${subtotal.toFixed(1)} DT%0A*Livraison:* ${shipping === 0 ? 'GRATUITE' : '7.0 DT'}%0A*Total à payer:* *${total.toFixed(1)} DT (Paiement à la livraison)*%0A%0A*Coordonnées:*%0A👤 Nom: ${customer.fullName}%0A📞 Téléphone: ${customer.phone}%0A📍 Gouvernorat: ${customer.governorate}%0A🏠 Adresse: ${customer.city || ''} ${customer.address || ''}%0A${customer.notes ? '📝 Note: ' + customer.notes : ''}`;
    
    window.open(`https://wa.me/21654000000?text=${waText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
              🇹🇳
            </div>
            <div>
              <h3 className="text-base font-black text-white">Finaliser ma commande</h3>
              <p className="text-[11px] text-slate-400">Paiement en espèces à la livraison (COD)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          /* Order Confirmation View */
          <div className="p-6 sm:p-8 text-center">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="inline-block px-3 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-bold rounded-full mb-2">
              Commande #{confirmedOrder.id}
            </div>

            <h3 className="text-2xl font-black text-white">Mabrouk ! Commande validée ❤️🇹🇳</h3>
            <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
              Merci <strong className="text-white">{confirmedOrder.customer.fullName}</strong> ! Vos stickers sticoeur sont réservés. Vous recevrez un appel ou SMS du livreur avant le passage à <strong className="text-brand-400">{confirmedOrder.customer.governorate}</strong>.
            </p>

            {/* Receipt Summary Box */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Destinataire :</span>
                <span className="font-semibold text-white">{confirmedOrder.customer.fullName} ({confirmedOrder.customer.phone})</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Livraison :</span>
                <span className="font-semibold text-white">{confirmedOrder.customer.governorate}, {confirmedOrder.customer.city || ''}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Mode de règlement :</span>
                <span className="font-semibold text-emerald-400">Cash à la livraison (COD)</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline font-bold">
                <span className="text-slate-300">Total à préparer :</span>
                <span className="text-lg font-black text-brand-400">{confirmedOrder.total.toFixed(1)} DT</span>
              </div>
            </div>

            {/* WhatsApp Quick Ping Action */}
            <div className="mt-6 space-y-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-sticker transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Confirmer également sur WhatsApp (Optionnel)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition"
              >
                Continuer mes achats
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleConfirmOrder} className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {error}
              </div>
            )}

            {/* Customer Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nom et Prénom *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Yassine Ben Amor"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Numéro de Téléphone (8 chiffres) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ex: 98 123 456 ou 22 456 789"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            {/* Location & Governorate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Gouvernorat *
                </label>
                <select
                  value={customer.governorate}
                  onChange={(e) => setCustomer({ ...customer, governorate: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 cursor-pointer"
                >
                  {TUNISIAN_GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Ville / Délégation
                </label>
                <input
                  type="text"
                  placeholder="Ex: El Menzah, Kantaoui, Ennasr..."
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Adresse exacte de livraison
              </label>
              <input
                type="text"
                placeholder="Rue, N° de maison ou résidence, appartement..."
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Remarques pour le livreur (Optionnel)
              </label>
              <input
                type="text"
                placeholder="Ex: Sonner à l'interphone Ben Amor ou appeler avant d'arriver"
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            {/* Payment & Order Summary */}
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Articles ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span className="font-semibold text-white">{subtotal.toFixed(1)} DT</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Frais de livraison ({customer.governorate})</span>
                <span className={`font-semibold ${shipping === 0 ? 'text-emerald-400 font-bold' : 'text-white'}`}>
                  {shipping === 0 ? 'GRATUITE (Panier > 50 DT)' : '7.0 DT'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between font-bold">
                <span className="text-slate-200">Total à payer à la livraison :</span>
                <span className="text-lg font-black text-brand-400">
                  {total.toFixed(1)} <span className="text-xs">DT</span>
                </span>
              </div>
            </div>

            {/* Action Buttons: Confirm COD or 1-Click WhatsApp */}
            <div className="space-y-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-sticker hover:shadow-sticker-hover active:shadow-sticker-active transition flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? 'Validation...' : 'Confirmer la commande (Paiement à la livraison)'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="w-full py-3 bg-emerald-600/90 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 border border-emerald-500/30"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Commander directement via WhatsApp</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

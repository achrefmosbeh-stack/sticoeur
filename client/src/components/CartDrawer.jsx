import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, Sparkles, Truck } from 'lucide-react';
import StickerArt from './StickerArt';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 50.0;
  const missingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingFee = subtotal >= freeShippingThreshold ? 0.0 : 7.0;
  const total = subtotal + shippingFee;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-400" />
              <h2 className="text-base font-bold text-white">
                Mon Panier <span className="text-xs text-slate-400">({items.length} articles)</span>
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="p-4 bg-slate-950/50 border-b border-slate-800 text-xs">
            {subtotal >= freeShippingThreshold ? (
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Truck className="w-4 h-4" />
                <span>🎉 Livraison GRATUITE débloquée sur toute la Tunisie !</span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-slate-300 font-medium mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-amber-400" />
                    Plus que <strong className="text-white">{missingForFreeShipping.toFixed(1)} DT</strong> pour la livraison gratuite !
                  </span>
                  <span className="text-[11px] text-slate-500">{progressPercent.toFixed(0)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-brand-500 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mb-3">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-white text-sm">Votre panier est vide</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Trouvez vos stickers préférés dans notre collection et donnez du style à votre PC ou gourde !
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold shadow-sticker"
                >
                  Découvrir les Stickers
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-slate-950/60 rounded-2xl border border-slate-800 flex gap-3 items-center"
                >
                  {/* Sticker visual */}
                  <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center bg-slate-900 rounded-xl border border-slate-800">
                    <StickerArt type={item.illustrationType} size="sm" className="w-12 h-12" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                    <p className="text-[10px] text-slate-400">{item.finish || 'Holographique'} • {item.size || 'Standard'}</p>
                    <div className="text-xs font-black text-brand-400 mt-1">
                      {(item.price * item.quantity).toFixed(1)} DT
                      <span className="text-[10px] text-slate-500 font-normal ml-1">({item.price.toFixed(1)} DT/u)</span>
                    </div>
                  </div>

                  {/* Quantity modifier */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-slate-500 hover:text-rose-400 transition"
                      title="Supprimer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-5 h-5 flex items-center justify-center text-slate-300 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white px-1">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-5 h-5 flex items-center justify-center text-slate-300 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout Button */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/80 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Sous-total articles</span>
                  <span className="font-semibold text-slate-200">{subtotal.toFixed(1)} DT</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Livraison Tunisie</span>
                  <span className={`font-semibold ${shippingFee === 0 ? 'text-emerald-400' : 'text-slate-200'}`}>
                    {shippingFee === 0 ? 'GRATUITE' : '7.0 DT'}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">Total à payer</span>
                  <span className="text-xl font-black text-brand-400">
                    {total.toFixed(1)} <span className="text-xs">DT</span>
                  </span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs rounded-xl shadow-sticker hover:shadow-sticker-hover active:shadow-sticker-active transition flex items-center justify-center gap-2"
              >
                <span>Commander (Paiement à la livraison)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-slate-400">
                Paiement en espèces à la réception de votre colis • Expédition 24/48h
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

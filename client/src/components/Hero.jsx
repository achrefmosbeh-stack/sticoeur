import React from 'react';
import { Sparkles, ShoppingBag, Truck, ShieldCheck, Heart, Zap, ArrowRight, Laptop } from 'lucide-react';
import StickerArt from './StickerArt';

export default function Hero({ onExploreClick, onTryPack }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-14 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-5 animate-pulse-slow">
              <span className="text-base">🇹🇳</span>
              <span>1ère Marque Tunisienne de Stickers Vinyle Premium</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Colle ton style <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-rose-400 to-amber-300">
                avec du sticoeur !
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Découvre nos stickers <strong className="text-white">waterproof & anti-rayures</strong> découpés à la forme. Pop culture tounsia, dev & tech, anime, memes cultes ou créations sur-mesure pour ton PC portable, gourde, moto et bureau.
            </p>

            {/* Quick CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                onClick={onExploreClick}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm shadow-sticker hover:shadow-sticker-hover active:shadow-sticker-active transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Découvrir la Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#laptop-mockup"
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition"
              >
                <Laptop className="w-4 h-4 text-brand-400" />
                <span>Simulateur Laptop</span>
              </a>

              <button
                onClick={onTryPack}
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 font-bold text-xs border border-amber-400/30 transition"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Pack Tounsi à 25 DT (-34%)</span>
              </button>
            </div>

            {/* Trust Points (Tunisia Specifics) */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-left">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-brand-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">100% Vinyle</h4>
                  <p className="text-[11px] text-slate-400">Étanche & UV</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-left">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">24 Gouvernorats</h4>
                  <p className="text-[11px] text-slate-400">Livraison 7 DT</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-left">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400">
                  <span className="text-xs font-black">💵</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Paiement COD</h4>
                  <p className="text-[11px] text-slate-400">À la livraison</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-left">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-green-400">
                  <span className="text-xs font-black">💬</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">WhatsApp</h4>
                  <p className="text-[11px] text-slate-400">Commande 1 clic</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Sticker Showcase Collage */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md h-[380px] bg-slate-900/50 rounded-3xl border border-slate-800 p-4 shadow-2xl flex items-center justify-center overflow-hidden">
              {/* Center Highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 via-transparent to-amber-500/10 pointer-events-none"></div>

              {/* Floating stickers collage */}
              <div className="absolute top-4 left-6 transform -rotate-12 hover:rotate-0 hover:scale-110 transition duration-300 z-10">
                <StickerArt type="tounsi-chbik" size="sm" />
              </div>

              <div className="absolute bottom-6 left-8 transform rotate-6 hover:rotate-0 hover:scale-110 transition duration-300 z-20">
                <StickerArt type="tounsi-taxi" size="sm" />
              </div>

              <div className="absolute top-8 right-6 transform rotate-12 hover:rotate-0 hover:scale-110 transition duration-300 z-10">
                <StickerArt type="tech-404" size="sm" />
              </div>

              <div className="absolute bottom-8 right-8 transform -rotate-6 hover:rotate-0 hover:scale-110 transition duration-300 z-20">
                <StickerArt type="tounsi-harissa" size="sm" />
              </div>

              {/* Central badge card */}
              <div className="relative z-30 p-5 rounded-2xl bg-slate-950/90 border border-brand-500/40 shadow-glow-pink text-center max-w-[220px]">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-brand-500 to-rose-600 flex items-center justify-center text-white mb-2 shadow-lg">
                  <Heart className="w-6 h-6 fill-white" />
                </div>
                <h3 className="font-black text-white text-base">sticoeur 🇹🇳</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Plus de <strong>50+ designs</strong> disponibles dès <strong>3.5 DT</strong>
                </p>
                <div className="mt-2 text-[10px] bg-brand-500/20 text-brand-300 font-extrabold px-2 py-0.5 rounded-full inline-block">
                  Fait avec amour en Tunisie
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

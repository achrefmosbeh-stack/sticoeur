import React from 'react';
import { Heart, MessageSquare, Mail, MapPin, Truck, ShieldCheck, Sparkles } from 'lucide-react';

export default function Footer({ onCategoryClick }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-14 pb-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-rose-400 flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                stic<span className="text-brand-400">oeur</span>
                <span className="text-[10px] bg-slate-800 text-brand-300 font-bold px-1.5 py-0.5 rounded border border-slate-700 ml-1.5">
                  🇹🇳 TUNISIA
                </span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              sticoeur est la marque tunisienne de stickers vinyle premium découpés à la forme. Pop culture tounsia, univers dev, anime et memes cultes. 100% étanches, résistants aux rayures et au soleil pour vos ordinateurs, casques et téléphones.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-slate-900 hover:bg-brand-500 text-slate-300 hover:text-white flex items-center justify-center border border-slate-800 transition"
                title="Instagram @sticoeur.tn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <a
                href="https://wa.me/21654000000"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center border border-slate-800 transition"
                title="WhatsApp Sticoeur"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <a
                href="mailto:contact@sticoeur.tn"
                className="w-8 h-8 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center border border-slate-800 transition"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Catégories
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onCategoryClick('tounsi')} className="hover:text-brand-400 transition">
                  🇹🇳 100% Tounsi
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('tech')} className="hover:text-brand-400 transition">
                  ⚡ Tech & Dev
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('anime')} className="hover:text-brand-400 transition">
                  🎮 Anime & Gaming
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('aesthetic')} className="hover:text-brand-400 transition">
                  🎨 Aesthetic & Art
                </button>
              </li>
              <li>
                <button onClick={() => onCategoryClick('packs')} className="hover:text-brand-400 transition">
                  📦 Packs & Promo (-30%)
                </button>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Expérience
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#laptop-mockup" className="hover:text-white transition">
                  💻 Simulateur Laptop
                </a>
              </li>
              <li>
                <a href="#custom-stickers" className="hover:text-white transition">
                  ✨ Impression Sur-Mesure
                </a>
              </li>
              <li>
                <a href="#stickers-catalog" className="hover:text-white transition">
                  🏷️ Tous les stickers
                </a>
              </li>
              <li>
                <span className="text-slate-500">Devenir revendeur</span>
              </li>
            </ul>
          </div>

          {/* Delivery & Tunisia guarantees */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Livraison Tunisie
            </h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex items-start gap-2">
                <Truck className="w-3.5 h-3.5 text-brand-400 mt-0.5" />
                <span>Expédition express 24h-48h sur toute la Tunisie (24 gouvernorats).</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mt-0.5" />
                <span>Paiement en espèces à la livraison. Pas besoin de carte bancaire !</span>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 mt-0.5" />
                <span>Livraison GRATUITE dès 50 DT d'achats.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 sticoeur. Tous droits réservés. Marque déposée en Tunisie 🇹🇳.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Conçu & Fabriqué avec</span>
            <Heart className="w-3.5 h-3.5 text-brand-500 fill-brand-500 inline" />
            <span>en Tunisie</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

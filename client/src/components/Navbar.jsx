import React, { useState } from 'react';
import { ShoppingBag, Search, Sparkles, Heart, Menu, X, ShieldCheck, Laptop, Settings } from 'lucide-react';

export default function Navbar({
  cartCount,
  cartTotal,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenAdmin,
  isAdminOpen
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navCategories = [
    { id: 'all', label: 'Tous' },
    { id: 'tounsi', label: '🇹🇳 Tounsi' },
    { id: 'tech', label: '⚡ Dev & Tech' },
    { id: 'anime', label: '🎮 Anime' },
    { id: 'packs', label: '📦 Packs' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Top Tunisian Delivery Banner */}
      <div className="bg-gradient-to-r from-brand-600 via-rose-600 to-amber-600 text-white text-xs font-bold py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <span className="hidden sm:inline">🇹🇳</span>
        <span>Livraison sur toute la Tunisie (24 Gouvernorats) • 7 DT (GRATUITE dès 50 DT) • Paiement à la livraison</span>
        <span className="hidden sm:inline">📦</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-rose-400 flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform border border-white/20">
                <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
                  stic<span className="text-brand-400">oeur</span>
                  <span className="text-xs bg-slate-800 text-brand-300 font-extrabold px-1.5 py-0.5 rounded border border-slate-700 ml-1">
                    🇹🇳 TN
                  </span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase -mt-1">
                  Colle ton style
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un sticker (Chbik, Taxi, Dev, Anime...)"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold">
            {navCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedCategory === cat.id
                    ? 'bg-brand-500/10 text-brand-400 border border-brand-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}

            <a
              href="#laptop-mockup"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition"
            >
              <Laptop className="w-3.5 h-3.5 text-brand-400" />
              Simulateur
            </a>

            <a
              href="#custom-stickers"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Sur-Mesure
            </a>
          </nav>

          {/* Right Action Icons: Admin & Cart */}
          <div className="flex items-center gap-3">
            {/* Admin Portal Toggle */}
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                isAdminOpen
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
              title="Portail Administrateur"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-sticker active:shadow-sticker-active transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Panier</span>
              {cartCount > 0 && (
                <span className="bg-white text-brand-600 font-extrabold px-1.5 py-0.2 rounded-full text-[10px] shadow">
                  {cartCount}
                </span>
              )}
              {cartTotal > 0 && (
                <span className="hidden md:inline font-black text-brand-100 border-l border-brand-400/50 pl-2">
                  {cartTotal.toFixed(1)} DT
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 text-slate-300 border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search input */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher des stickers..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-slate-800 flex flex-col gap-2">
            <div className="flex flex-wrap gap-1.5">
              {navCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    selectedCategory === cat.id
                      ? 'bg-brand-500 text-white'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2 mt-2">
              <a
                href="#laptop-mockup"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-xl bg-slate-900 text-xs font-semibold text-slate-200 border border-slate-800"
              >
                💻 Simulateur Laptop
              </a>
              <a
                href="#custom-stickers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-xl bg-slate-900 text-xs font-semibold text-amber-300 border border-slate-800"
              >
                ✨ Sur-Mesure
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Filter, Sparkles, Layers, SlidersHorizontal, Flame, Cpu, Zap, Palette, Package } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductCatalog({
  products,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onTryOnLaptop,
  searchQuery
}) {
  const [selectedFinish, setSelectedFinish] = useState('all');
  const [sortOption, setSortOption] = useState('popular');

  const categories = [
    { id: 'all', name: 'Tous', icon: Sparkles },
    { id: 'tounsi', name: '🇹🇳 100% Tounsi', icon: Flame },
    { id: 'tech', name: '⚡ Tech & Dev', icon: Cpu },
    { id: 'anime', name: '🎮 Anime & Gaming', icon: Zap },
    { id: 'aesthetic', name: '🎨 Aesthetic', icon: Palette },
    { id: 'packs', name: '📦 Packs Promo', icon: Package },
  ];

  const finishes = [
    { id: 'all', label: 'Toutes les finitions' },
    { id: 'holographique', label: '✨ Holographique' },
    { id: 'mat', label: 'Mat Toucher Doux' },
    { id: 'brillant', label: 'Brillant Glacé' },
  ];

  // Client-side filtering & sorting
  let filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (selectedFinish !== 'all' && !p.finish.toLowerCase().includes(selectedFinish.toLowerCase())) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchBadge = p.badge && p.badge.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchBadge) return false;
    }
    return true;
  });

  if (sortOption === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'popular') {
    filteredProducts.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating);
  }

  return (
    <section id="stickers-catalog" className="py-12 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <span>Collection de Stickers</span>
              <span className="text-xs bg-brand-500/20 text-brand-400 font-extrabold px-2.5 py-1 rounded-full border border-brand-500/30">
                {filteredProducts.length} stickers
              </span>
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Imprimés en Tunisie sur vinyle 100% étanche. Découpés à l'unité.
            </p>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-xs text-slate-400 font-medium">Trier par :</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-brand-500 cursor-pointer"
            >
              <option value="popular">🔥 Plus populaires</option>
              <option value="price-asc">💵 Prix : Moins cher au plus cher</option>
              <option value="price-desc">💎 Prix : Plus cher au moins cher</option>
            </select>
          </div>
        </div>

        {/* Category Buttons Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'bg-brand-500 text-white shadow-sticker'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Finish Secondary Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 text-xs text-slate-400">
          <span className="font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Finition :
          </span>
          {finishes.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFinish(f.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                selectedFinish === f.id
                  ? 'bg-slate-800 text-white border border-slate-600 font-bold'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onTryOnLaptop={onTryOnLaptop}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800 p-8">
            <p className="text-4xl mb-3">🔍</p>
            <h3 className="text-lg font-bold text-white">Aucun sticker ne correspond à votre recherche</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Essayez de changer de catégorie ou de réinitialiser vos critères de recherche.
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                setSelectedFinish('all');
              }}
              className="mt-4 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

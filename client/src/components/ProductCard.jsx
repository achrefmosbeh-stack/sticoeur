import React, { useState } from 'react';
import { ShoppingBag, Eye, Sparkles, Check, Laptop } from 'lucide-react';
import StickerArt from './StickerArt';

export default function ProductCard({ product, onAddToCart, onTryOnLaptop }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  return (
    <div className="group relative bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-brand-500/50 transition-all duration-300 hover:shadow-glow-pink flex flex-col justify-between overflow-hidden">
      {/* Holographic light sheen on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none holographic-shine"></div>

      {/* Top Badges */}
      <div className="relative p-4 pb-0 flex items-center justify-between z-10">
        {product.badge ? (
          <span className={`px-2.5 py-1 rounded-full text-xs font-black tracking-wide uppercase ${
            product.badge.includes('PROMO') ? 'bg-amber-400 text-slate-950 animate-bounce-subtle' :
            product.badge.includes('Best') ? 'bg-brand-500 text-white' :
            product.badge.includes('Hot') ? 'bg-red-500 text-white' :
            'bg-slate-800 text-slate-200'
          }`}>
            {product.badge}
          </span>
        ) : <span />}

        <span className="flex items-center gap-1 text-[11px] font-medium bg-slate-800/80 backdrop-blur px-2 py-0.5 rounded-md text-slate-300 border border-slate-700">
          <Sparkles className="w-3 h-3 text-brand-400" />
          {product.finish}
        </span>
      </div>

      {/* Sticker Visual Artwork Center */}
      <div className="relative flex items-center justify-center py-6 px-4 cursor-pointer group-hover:scale-105 transition-transform duration-300" onClick={() => onTryOnLaptop && onTryOnLaptop(product)}>
        <StickerArt type={product.illustrationType} size="lg" />
      </div>

      {/* Product Details & Actions */}
      <div className="p-4 pt-2 bg-slate-950/60 border-t border-slate-800/80 z-10">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
          <span className="font-medium text-brand-400">{product.categoryName}</span>
          <span className="text-slate-500">{product.size}</span>
        </div>

        <h3 className="font-bold text-slate-100 text-base group-hover:text-brand-300 transition-colors line-clamp-1">
          {product.title}
        </h3>

        <p className="text-xs text-slate-400 line-clamp-2 mt-1 min-h-[32px]">
          {product.description}
        </p>

        {/* Rating and Stock */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/50 text-xs">
          <div className="flex items-center gap-1 text-amber-400">
            <span>★</span>
            <span className="font-bold text-slate-200">{product.rating}</span>
            <span className="text-slate-500">({product.reviewsCount})</span>
          </div>

          <span className={`text-[11px] font-semibold ${product.stock <= 20 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {product.stock <= 20 ? `Plus que ${product.stock} dispos` : 'En stock'}
          </span>
        </div>

        {/* Price & Buttons */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-white tracking-tight">
                {product.price.toFixed(1)} <span className="text-brand-400 text-sm">DT</span>
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-500 line-through">
                  {product.originalPrice.toFixed(1)} DT
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400">TTC • Vinyle étanche</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Try on laptop button */}
            <button
              onClick={() => onTryOnLaptop && onTryOnLaptop(product)}
              title="Tester sur Laptop"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
            >
              <Laptop className="w-4 h-4" />
            </button>

            {/* Add to cart button */}
            <button
              onClick={handleAdd}
              className={`flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 ${
                isAdded
                  ? 'bg-emerald-500 text-slate-950 scale-95 shadow-md'
                  : 'bg-brand-500 hover:bg-brand-600 text-white shadow-sticker active:shadow-sticker-active'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Ajouté !</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Ajouter</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

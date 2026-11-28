import React, { useState } from 'react';
import { Laptop, Trash2, Plus, ShoppingBag, Sparkles, RefreshCw } from 'lucide-react';
import StickerArt from './StickerArt';

export default function LaptopMockup({ products, onAddToCart, activeStickerToAdd, onClearActiveSticker }) {
  const [laptopColor, setLaptopColor] = useState('spacegray'); // spacegray, midnight, silver
  const [placedStickers, setPlacedStickers] = useState([
    {
      id: 'placed-1',
      productId: 'stic-01',
      title: 'Chbik Tchouf?',
      illustrationType: 'tounsi-chbik',
      x: 20,
      y: 25,
      rotation: -8,
      price: 3.5
    },
    {
      id: 'placed-2',
      productId: 'stic-06',
      title: '404 Brain Not Found',
      illustrationType: 'tech-404',
      x: 65,
      y: 35,
      rotation: 12,
      price: 3.5
    },
    {
      id: 'placed-3',
      productId: 'stic-03',
      title: 'Harissa Power',
      illustrationType: 'tounsi-harissa',
      x: 42,
      y: 60,
      rotation: -5,
      price: 3.5
    }
  ]);

  // If a sticker was sent from a card to try on laptop
  React.useEffect(() => {
    if (activeStickerToAdd) {
      addStickerToLaptop(activeStickerToAdd);
      if (onClearActiveSticker) onClearActiveSticker();
    }
  }, [activeStickerToAdd]);

  const addStickerToLaptop = (product) => {
    const randomX = Math.floor(15 + Math.random() * 65);
    const randomY = Math.floor(15 + Math.random() * 65);
    const randomRot = Math.floor(-15 + Math.random() * 30);

    const newPlaced = {
      id: `placed-${Date.now()}`,
      productId: product.id,
      title: product.title,
      illustrationType: product.illustrationType,
      price: product.price,
      x: randomX,
      y: randomY,
      rotation: randomRot
    };

    setPlacedStickers(prev => [...prev, newPlaced]);
  };

  const removeSticker = (id, e) => {
    e.stopPropagation();
    setPlacedStickers(prev => prev.filter(s => s.id !== id));
  };

  const clearLaptop = () => {
    setPlacedStickers([]);
  };

  const addAllMockupToCart = () => {
    placedStickers.forEach(sticker => {
      const prod = products.find(p => p.id === sticker.productId);
      if (prod) {
        onAddToCart(prod);
      }
    });
  };

  const colorClasses = {
    spacegray: 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 border-slate-600',
    midnight: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 border-indigo-900',
    silver: 'bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 border-slate-300'
  };

  return (
    <section id="laptop-mockup" className="py-12 border-t border-slate-800/80 bg-slate-950/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Simulateur Visuel Exclusif
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Colle tes stickers sur ton <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-amber-300">Laptop virtuel</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Visualise la disposition idéale avant de commander ! Clique sur n'importe quel sticker de la barre inférieure pour le coller.
          </p>
        </div>

        {/* Laptop Controls & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="font-semibold text-slate-400">Couleur du Laptop :</span>
            <button
              onClick={() => setLaptopColor('spacegray')}
              className={`px-3 py-1 rounded-lg font-medium transition ${laptopColor === 'spacegray' ? 'bg-slate-700 text-white border border-slate-500' : 'bg-slate-800 text-slate-400'}`}
            >
              Space Gray
            </button>
            <button
              onClick={() => setLaptopColor('midnight')}
              className={`px-3 py-1 rounded-lg font-medium transition ${laptopColor === 'midnight' ? 'bg-indigo-950 text-indigo-200 border border-indigo-700' : 'bg-slate-800 text-slate-400'}`}
            >
              Midnight
            </button>
            <button
              onClick={() => setLaptopColor('silver')}
              className={`px-3 py-1 rounded-lg font-medium transition ${laptopColor === 'silver' ? 'bg-slate-300 text-slate-900 border border-white' : 'bg-slate-800 text-slate-400'}`}
            >
              Silver
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={clearLaptop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              Vider
            </button>

            <button
              onClick={addAllMockupToCart}
              disabled={placedStickers.length === 0}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white text-xs font-bold transition shadow-sticker"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Ajouter ces {placedStickers.length} stickers au panier
            </button>
          </div>
        </div>

        {/* Laptop Mockup Lid Canvas */}
        <div className="relative mx-auto max-w-4xl p-6 sm:p-10 bg-slate-900/40 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col items-center">
          {/* Laptop Lid */}
          <div className={`relative w-full h-[340px] sm:h-[440px] rounded-2xl border-4 ${colorClasses[laptopColor]} shadow-2xl overflow-hidden transition-all duration-500 flex items-center justify-center`}>
            {/* Minimalist Apple / Laptop center logo */}
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/40 font-black text-xs select-none">
              ❤️
            </div>

            {/* Placed Stickers Layer */}
            {placedStickers.map((sticker) => (
              <div
                key={sticker.id}
                style={{
                  left: `${sticker.x}%`,
                  top: `${sticker.y}%`,
                  transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg)`,
                }}
                className="absolute group/sticker cursor-grab active:cursor-grabbing hover:z-30 transition-transform duration-200"
              >
                <div className="relative">
                  <StickerArt type={sticker.illustrationType} size="sm" className="drop-shadow-xl" />
                  
                  {/* Delete button on hover */}
                  <button
                    onClick={(e) => removeSticker(sticker.id, e)}
                    title="Enlever du laptop"
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover/sticker:opacity-100 transition-opacity shadow-md z-40"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}

            {placedStickers.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none p-4 text-center">
                <Laptop className="w-12 h-12 text-slate-600 mb-2" />
                <p className="font-semibold text-slate-300 text-sm">Le dos de ton PC est tout nu !</p>
                <p className="text-xs text-slate-500 mt-1">Clique sur les stickers ci-dessous pour les coller ici.</p>
              </div>
            )}
          </div>

          {/* Laptop Bottom Notch / Hinge */}
          <div className="w-3/4 h-3 bg-slate-800 rounded-b-xl border-t border-slate-700/50 -mt-1 shadow-md"></div>
        </div>

        {/* Sticker Selector Tray */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-400 mb-3 text-center">
            👇 Clique sur un sticker pour l'ajouter sur le laptop :
          </p>
          <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 px-2 no-scrollbar">
            {products.map((prod) => (
              <button
                key={prod.id}
                onClick={() => addStickerToLaptop(prod)}
                className="group flex-shrink-0 bg-slate-900 hover:bg-slate-800 p-2.5 rounded-2xl border border-slate-800 hover:border-brand-500/50 transition-all text-center flex flex-col items-center w-28"
              >
                <StickerArt type={prod.illustrationType} size="sm" className="w-16 h-16 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-slate-300 mt-1 line-clamp-1 group-hover:text-brand-400">
                  {prod.title}
                </span>
                <span className="text-[10px] text-brand-400 font-extrabold">
                  {prod.price.toFixed(1)} DT
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

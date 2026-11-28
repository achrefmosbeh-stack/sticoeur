import React from 'react';

export default function StickerArt({ type, size = "md", className = "" }) {
  const sizeClasses = {
    sm: "w-20 h-20 text-xs",
    md: "w-32 h-32 text-sm",
    lg: "w-44 h-44 text-base",
    xl: "w-56 h-56 text-lg",
  }[size] || "w-32 h-32";

  // Render stylized SVG stickers with thick white die-cut borders and drop shadows
  switch (type) {
    case 'tounsi-chbik':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 rounded-3xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-2deg] transition hover:rotate-0">
            <div className="flex gap-2 mb-1">
              <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-inner">
                <span className="w-2 h-2 bg-slate-900 rounded-full animate-ping"></span>
              </span>
              <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-inner">
                <span className="w-2 h-2 bg-slate-900 rounded-full"></span>
              </span>
            </div>
            <span className="font-extrabold text-white text-center tracking-tight leading-tight uppercase drop-shadow">
              CHBIK<br />TCHOUF?
            </span>
            <span className="text-[10px] text-pink-100 font-bold mt-1">شبيه يشوف؟ 👀</span>
          </div>
        </div>
      );

    case 'tounsi-taxi':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[2deg] transition hover:rotate-0">
            <div className="w-12 h-3 bg-slate-900 rounded-sm mb-1 flex items-center justify-around px-1">
              <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-[8px] font-black text-yellow-300">TAXI</span>
              <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
            </div>
            <div className="text-2xl">🐱🚕</div>
            <span className="font-black text-slate-900 tracking-wider text-xs uppercase mt-1">
              9ATTOUS TAXI
            </span>
            <span className="text-[9px] font-bold text-slate-800">TUNIS 🇹🇳</span>
          </div>
        </div>
      );

    case 'tounsi-harissa':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-b from-red-600 to-rose-700 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-3deg] transition hover:rotate-0">
            <span className="text-2xl">🌶️🔥</span>
            <span className="font-black text-yellow-300 uppercase tracking-widest text-xs drop-shadow mt-1">
              HARISSA
            </span>
            <span className="text-[10px] bg-white text-red-600 font-extrabold px-1.5 py-0.5 rounded-full mt-1">
              حار و بنين 100%
            </span>
          </div>
        </div>
      );

    case 'tounsi-hawjay':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[1deg] transition hover:rotate-0">
            <span className="text-2xl">🏃‍♂️💨</span>
            <span className="font-black text-white uppercase tracking-tight text-xs mt-1">
              HAW JAY !
            </span>
            <span className="text-[9px] text-cyan-100 font-semibold">(Mazelt fel farch)</span>
          </div>
        </div>
      );

    case 'tounsi-kousksi':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-1deg] transition hover:rotate-0">
            <span className="text-2xl">🍲🌶️</span>
            <span className="font-black text-white text-xs uppercase mt-1">
              KOUSKSI
            </span>
            <span className="text-[9px] bg-amber-100 text-amber-900 font-bold px-1.5 rounded mt-0.5">
              Dimanche Vibe
            </span>
          </div>
        </div>
      );

    case 'tech-404':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-slate-900 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-2deg] transition hover:rotate-0">
            <span className="text-2xl animate-pulse">🧠⚡</span>
            <span className="font-black text-purple-400 text-sm tracking-wider">
              404 BRAIN
            </span>
            <span className="text-[9px] text-slate-300 font-mono">
              Not Found (Need ☕)
            </span>
          </div>
        </div>
      );

    case 'tech-git':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-slate-900 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[3deg] transition hover:rotate-0">
            <span className="text-xl">🔥💻</span>
            <span className="font-mono font-bold text-emerald-400 text-[11px] leading-tight text-center mt-1">
              git push --force
            </span>
            <span className="text-[8px] text-red-400 font-bold uppercase mt-1">
              & pray in prod 🙏
            </span>
          </div>
        </div>
      );

    case 'tech-css':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-blue-600 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-2deg] transition hover:rotate-0">
            <div className="border border-white p-1 text-center overflow-visible">
              <span className="font-mono text-white text-[10px] font-bold block whitespace-nowrap -mr-3 bg-red-500 px-1">
                CSS IS AWESOME
              </span>
            </div>
            <span className="text-[8px] text-blue-200 mt-1 font-mono">overflow: visible</span>
          </div>
        </div>
      );

    case 'tech-linux':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[1deg] transition hover:rotate-0">
            <span className="text-2xl">🐧🕶️</span>
            <span className="font-black text-cyan-300 text-xs tracking-wider uppercase mt-1">
              CYBER TUX
            </span>
            <span className="text-[8px] text-purple-300 font-mono">sudo rm -rf /</span>
          </div>
        </div>
      );

    case 'anime-luffy':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 rounded-3xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-2deg] transition hover:rotate-0">
            <span className="text-3xl">☁️😁</span>
            <span className="font-black text-slate-900 text-xs uppercase tracking-tight mt-1">
              GEAR 5 NIKA
            </span>
            <span className="text-[9px] bg-white text-orange-600 font-black px-1.5 py-0.5 rounded-full mt-0.5">
              SUN GOD ☀️
            </span>
          </div>
        </div>
      );

    case 'anime-goku':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-600 rounded-3xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[2deg] transition hover:rotate-0">
            <span className="text-2xl">✨🥋</span>
            <span className="font-black text-white text-xs uppercase tracking-tight mt-1">
              ULTRA INSTINCT
            </span>
            <span className="text-[8px] text-sky-100 font-bold">SON GOKU AURA</span>
          </div>
        </div>
      );

    case 'art-sidibou':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-b from-blue-500 to-indigo-700 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-1deg] transition hover:rotate-0">
            <div className="w-10 h-10 border-2 border-white rounded-t-full flex items-center justify-center bg-sky-200 text-blue-900 font-bold text-xs">
              🚪
            </div>
            <span className="font-bold text-white text-[11px] mt-1 tracking-wider uppercase">
              SIDI BOU SAÏD
            </span>
            <span className="text-[8px] text-sky-200">Bleu & Blanc 🇹🇳</span>
          </div>
        </div>
      );

    case 'art-cat':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[2deg] transition hover:rotate-0">
            <span className="text-2xl">🍵🐱</span>
            <span className="font-bold text-white text-xs mt-1">
              CHILL MATCHA
            </span>
            <span className="text-[9px] text-teal-100">Jasmin & Lo-Fi</span>
          </div>
        </div>
      );

    case 'pack-tounsi':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-rose-600 via-red-500 to-amber-500 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[-2deg] transition hover:rotate-0">
            <span className="text-2xl">📦🇹🇳</span>
            <span className="font-black text-white text-xs uppercase tracking-tight mt-1 text-center leading-tight">
              PACK 100%<br />TOUNSI
            </span>
            <span className="text-[9px] bg-yellow-300 text-slate-900 font-extrabold px-1.5 py-0.5 rounded-full mt-1">
              10 STICKERS
            </span>
          </div>
        </div>
      );

    case 'pack-dev':
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2 transform rotate-[2deg] transition hover:rotate-0">
            <span className="text-2xl">💻⚡</span>
            <span className="font-black text-white text-xs uppercase tracking-tight mt-1 text-center leading-tight">
              DEV ULTIMATE<br />PACK
            </span>
            <span className="text-[9px] bg-emerald-400 text-slate-950 font-extrabold px-1.5 py-0.5 rounded-full mt-1">
              12 STICKERS
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className={`relative flex items-center justify-center p-3 select-none ${sizeClasses} ${className}`}>
          <div className="w-full h-full bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl border-4 border-white shadow-sticker flex flex-col items-center justify-center p-2">
            <span className="text-2xl">❤️🇹🇳</span>
            <span className="font-black text-white text-xs uppercase mt-1">STICOEUR</span>
            <span className="text-[9px] text-pink-100">Vinyle Die-Cut</span>
          </div>
        </div>
      );
  }
}

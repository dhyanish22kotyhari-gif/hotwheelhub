/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Sparkles, Trophy, Zap, Gauge, Flame } from 'lucide-react';

interface HeroProps {
  onExploreCustomizer: () => void;
  onExploreCars: () => void;
}

export default function Hero({ onExploreCustomizer, onExploreCars }: HeroProps) {
  // Simulating countdown timer for next limited release
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-12 lg:py-20 border-b border-zinc-900" id="store-hero">
      
      {/* Background Racing Stripe Track effect */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-zinc-950 to-zinc-950"></div>
      
      {/* Decorative vertical checkered flags / diagonal stripes */}
      <div className="absolute top-0 right-0 h-full w-1/3 opacity-5 pointer-events-none bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[length:40px_40px] z-0"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Hero Copywriting & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left" id="hero-left">
          
          {/* Limited Release Notice Pill */}
          <div className="inline-flex items-center space-x-2 bg-red-950/50 hover:bg-red-950/80 transition-colors border border-red-500/30 px-3.5 py-1.5 rounded-full" id="hero-drop-badge">
            <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-xs font-black text-red-400 tracking-wider uppercase">RLC EXCLUSIVE CAR DROP</span>
            <span className="text-zinc-500 font-medium">|</span>
            <div className="flex items-center space-x-1 text-zinc-300 font-mono text-xs">
              <span className="font-extrabold text-orange-400">
                {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
            IGNITE YOUR <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              PASSION FOR SPEED
            </span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-xl font-normal leading-relaxed">
            Welcome to the ultimate digital sanctuary for Hot Wheels collectors. Secure rare Treasure Hunts, build gravity-defying track systems, and design your dream die-cast in our real-time custom tuner lab.
          </p>

          {/* Value Highlights */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-md pt-2 border-t border-zinc-900" id="hero-stats">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-white">100%</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Genuine Mattel</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-orange-500">800+</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">In-Stock Models</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-red-500">RLC</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">Official Partner</span>
            </div>
          </div>

          {/* Core Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4" id="hero-ctas">
            <button
              onClick={onExploreCars}
              className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white font-extrabold text-sm sm:text-base tracking-wider px-8 py-4 rounded-xl shadow-[0_4px_25px_rgba(239,68,68,0.35)] hover:shadow-[0_4px_35px_rgba(239,68,68,0.5)] transition-all duration-300 hover:-translate-y-0.5 text-center flex items-center justify-center space-x-2"
              id="hero-shop-cta"
            >
              <Trophy className="h-5 w-5 mr-1" />
              <span>LAUNCH CATALOG</span>
            </button>
            <button
              onClick={onExploreCustomizer}
              className="bg-zinc-900 border border-zinc-800 hover:border-orange-500/40 text-zinc-200 hover:text-white font-extrabold text-sm sm:text-base tracking-wider px-8 py-4 rounded-xl transition-all duration-300 hover:bg-zinc-900/80 text-center flex items-center justify-center space-x-2"
              id="hero-custom-cta"
            >
              <Zap className="h-5 w-5 text-orange-500" />
              <span>CUSTOM BUILDER</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Render Area */}
        <div className="lg:col-span-5 relative" id="hero-right">
          
          {/* Subtle surrounding light glow */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-red-600 to-orange-500 rounded-3xl opacity-20 blur-2xl z-0"></div>

          {/* Premium Glass-framed Image Display */}
          <div className="relative z-10 bg-zinc-950/70 p-3 rounded-3xl border border-zinc-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-sm">
            <div className="relative overflow-hidden rounded-2xl aspect-[16/10]">
              <img
                src="/src/assets/images/hotwheels_hero_car_1785789782800.jpg"
                alt="Hot Wheels Stunt Loop Hero"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>

              {/* Specs Badge Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-zinc-950/80 border border-zinc-800/60 p-3 rounded-xl backdrop-blur-md">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-orange-500 rounded-lg">
                    <Gauge className="h-4 w-4 text-black" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] text-zinc-400 font-extrabold leading-none">LAUNCH MODEL</span>
                    <span className="text-xs text-white font-black">Twin Mill 'Spectra'</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 bg-red-600/20 border border-red-500/30 px-2.5 py-1 rounded-lg">
                  <Flame className="h-3.5 w-3.5 text-red-500" />
                  <span className="text-[10px] font-black text-red-400">9.8 Rarity</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wrench, Gauge, Scale, Paintbrush, Sliders, Check, ShoppingCart, Sparkles, Flame } from 'lucide-react';
import { Product, CustomizationDetails } from '../types';
import { PAINT_COLORS, WHEEL_TYPES, DECALS, CUSTOM_BASES } from '../data/products';

interface CustomizerProps {
  onAddCustomToCart: (customItem: Product, details: CustomizationDetails) => void;
}

export default function Customizer({ onAddCustomToCart }: CustomizerProps) {
  // Customizer State
  const [selectedBase, setSelectedBase] = useState(CUSTOM_BASES[1]); // Default to Exotic
  const [selectedPaint, setSelectedPaint] = useState(PAINT_COLORS[0]); // Default to Spectraflame Red
  const [selectedWheel, setSelectedWheel] = useState(WHEEL_TYPES[1]); // Default to Real Riders 5-Spoke
  const [selectedDecal, setSelectedDecal] = useState(DECALS[1]); // Default to Racing Stripes
  const [customText, setCustomText] = useState('');
  const [customName, setCustomName] = useState('');
  
  // Interactive stats calculated on customization
  const [speed, setSpeed] = useState(selectedBase.speed);
  const [weight, setWeight] = useState(selectedBase.weight);
  const [totalPrice, setTotalPrice] = useState(selectedBase.basePrice);
  const [isSuccess, setIsSuccess] = useState(false);

  // Re-calculate price, speed, weight on options changes
  useEffect(() => {
    let price = selectedBase.basePrice + selectedPaint.price + selectedWheel.price + selectedDecal.price;
    let finalSpeed = selectedBase.speed + selectedWheel.speedMod;
    let finalWeight = selectedBase.weight + selectedWheel.weightMod;

    // Apply paint type weight modifiers (Chrome/Spectraflame is heavy metal coating, Matte is lightweight)
    if (selectedPaint.type === 'Chrome') {
      price += 5;
      finalWeight += 1;
    } else if (selectedPaint.type === 'Matte') {
      finalWeight -= 1;
      finalSpeed += 0.5; // slight speed increase for matte aerodynamics!
    }

    setTotalPrice(price);
    setSpeed(Math.min(10, Math.max(1, finalSpeed)));
    setWeight(finalWeight);
  }, [selectedBase, selectedPaint, selectedWheel, selectedDecal]);

  // Build item and trigger Cart callback
  const handleBuildCar = () => {
    const finalCarName = customName.trim() || `Custom ${selectedBase.name.replace(' Customizer Base', '')}`;
    
    // Create custom product definition
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: finalCarName,
      category: 'cars',
      series: 'Collector Customizer Lab',
      price: totalPrice,
      rating: 5.0,
      reviewsCount: 1,
      image: selectedBase.defaultImage,
      isLimited: true,
      isNew: true,
      description: `A one-of-a-kind bespoke die-cast speeder custom engineered by the collector. Finished in ${selectedPaint.name} paint with ${selectedWheel.name} tires, ${selectedDecal.name} decals, and back-plate custom engraving "${customText || 'NONE'}".`,
      stock: 1,
      specs: {
        year: 2026,
        series: 'Bespoke Custom Series',
        castingNum: `CST-${(Math.random() * 1000).toFixed(0)}`,
        scale: '1:64',
        bodyType: `Alloy - ${selectedPaint.type} Finish`,
        baseType: 'Heavy Zinc Metal',
        wheelType: selectedWheel.name,
        origin: 'Detroit Lab, USA',
        rarity: 'Ultra Rare',
        speed: speed,
        weight: weight,
        collectabilityScore: 99
      }
    };

    // Pack customization properties
    const customDetails: CustomizationDetails = {
      baseCarId: selectedBase.id,
      baseCarName: selectedBase.name,
      paintColorName: selectedPaint.name,
      paintColorHex: selectedPaint.hex,
      paintType: selectedPaint.type as any,
      wheelType: selectedWheel.id,
      wheelName: selectedWheel.name,
      hasDecals: selectedDecal.id !== 'de-none',
      decalType: selectedDecal.name,
      customText: customText,
      addedPrice: totalPrice - selectedBase.basePrice
    };

    onAddCustomToCart(customProduct, customDetails);
    
    // Flash celebration checkmark
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <section className="bg-zinc-950 py-10 lg:py-16 text-left" id="customizer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header */}
        <div className="border-b border-zinc-900 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-red-500 font-extrabold text-xs tracking-wider uppercase">
              <Wrench className="h-4 w-4 animate-spin-slow text-orange-500" />
              <span>CUSTOM DIE-CAST LAB</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              DESIGN YOUR DREAM SPEEDER
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl font-normal leading-relaxed">
              Unlock your inner designer. Customize body models, paint formulas, alloy rims, decals, and custom plate engravings with live performance statistics.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-zinc-900/40 border border-zinc-900 px-5 py-3 rounded-2xl">
            <div className="text-left font-mono">
              <span className="text-[10px] text-zinc-500 block font-bold leading-none uppercase">BUILD VALUE</span>
              <span className="text-2xl font-black text-orange-500">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Customizer main interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: Live visual preview & dynamic stat cards */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Real-time 3D style preview box */}
            <div className="relative bg-zinc-900/40 border border-zinc-800 rounded-3xl aspect-[16/11] flex flex-col justify-between overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
              
              {/* Subtle radial layout lighting background representing paint selected */}
              <div 
                className="absolute inset-0 opacity-20 blur-3xl transition-all duration-700 ease-out scale-110"
                style={{
                  background: `radial-gradient(circle, ${selectedPaint.hex} 0%, transparent 60%)`
                }}
              ></div>

              {/* Header badges */}
              <div className="relative z-10 p-5 flex items-center justify-between">
                <span className="bg-zinc-950/80 border border-zinc-800 text-[9px] font-black tracking-widest text-zinc-400 px-3 py-1 rounded-lg uppercase">
                  LIVE TUNING PREVIEW
                </span>
                
                {selectedTextIndicator(customText)}
              </div>

              {/* Main Visual Image matching the base car */}
              <div className="relative z-10 flex-1 flex items-center justify-center px-8">
                <div className="relative group/preview w-full max-w-[340px] transform hover:scale-105 transition-transform duration-500">
                  <img
                    src={selectedBase.defaultImage}
                    alt={selectedBase.name}
                    className="w-full h-auto object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] filter"
                    // Inline style to subtly tint the image to represent the paint selection! This adds spectacular high fidelity!
                    style={{
                      mixBlendMode: 'normal',
                      filter: `hue-rotate(${getHueOffset(selectedPaint.hex)}deg) saturate(1.4)`
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {/* Visual decal lines representation overlay */}
                  {selectedDecal.id !== 'de-none' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 mix-blend-screen text-xs text-white">
                      {/* Subtly show active decal graphics across hood */}
                      {selectedDecal.id === 'de-stripes' && <div className="h-full w-4 bg-white/20 rotate-45 border-l border-r border-white/40"></div>}
                      {selectedDecal.id === 'de-flames' && <Flame className="h-10 w-10 text-orange-400 animate-pulse" />}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer decals & details info overlay */}
              <div className="relative z-10 p-5 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex items-end justify-between font-mono text-[10px] text-zinc-500">
                <div className="text-left space-y-0.5">
                  <span className="text-white font-extrabold uppercase">{customName || 'HOTWHEELS CUSTOM'}</span>
                  <div className="flex items-center space-x-1.5 text-zinc-400 font-bold">
                    <span>PAINT: {selectedPaint.name}</span>
                    <span>•</span>
                    <span>DECALS: {selectedDecal.name}</span>
                  </div>
                </div>
                
                <span className="text-orange-400 font-extrabold">1:64 SCALE</span>
              </div>
            </div>

            {/* Performance Indicators */}
            <div className="bg-zinc-900/30 border border-zinc-900 p-6 rounded-2xl space-y-4">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1.5 flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-orange-500" />
                <span>DYNAMIC PERFORMANCE TELEMETRY</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Speed rating indicator */}
                <div className="bg-zinc-950 border border-zinc-900/80 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <Gauge className="h-4 w-4 text-orange-500" />
                      <span>TRACK VELOCITY</span>
                    </span>
                    <span className="font-mono font-black text-white">{speed.toFixed(1)}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500 ease-out"
                      style={{ width: `${speed * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* Weight rating indicator */}
                <div className="bg-zinc-950 border border-zinc-900/80 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <Scale className="h-4 w-4 text-blue-400" />
                      <span>CHASSIS GRAVITY</span>
                    </span>
                    <span className="font-mono font-black text-white">{weight} grams</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 ease-out"
                      style={{ width: `${Math.min(weight, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Customizer controls tab items */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Control Form Card */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 space-y-6">
              
              {/* Input Custom Car Name */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  NAMING SPECIFICATION
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder={`e.g. Speedster-${selectedBase.name.split(' ')[0]}`}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all font-bold"
                />
              </div>

              {/* Select Base Frame */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  1. CHOOSE CHASSIS BASE
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CUSTOM_BASES.map((base) => (
                    <div
                      key={base.id}
                      onClick={() => setSelectedBase(base)}
                      className={`p-3 rounded-xl border text-center cursor-pointer transition-all duration-200 ${
                        selectedBase.id === base.id
                          ? 'bg-zinc-900 border-zinc-700 text-white shadow-md shadow-black/40'
                          : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <span className="text-xs font-extrabold block mb-1">{base.name.split(' ')[0]}</span>
                      <span className="text-[10px] text-orange-400 font-mono font-black">${base.basePrice.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Select Paint Color Formulas */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  2. SPECTRAFLAME PAINT FORMULA
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PAINT_COLORS.map((paint) => (
                    <div
                      key={paint.name}
                      onClick={() => setSelectedPaint(paint)}
                      className={`p-2.5 rounded-xl border cursor-pointer flex items-center space-x-2 transition-all duration-200 ${
                        selectedPaint.name === paint.name
                          ? 'bg-zinc-900 border-orange-500/30 text-white shadow-md'
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      {/* Color Dot */}
                      <span 
                        className="h-5 w-5 rounded-full border border-zinc-950/50 shrink-0 block" 
                        style={{ backgroundColor: paint.hex }}
                      ></span>
                      <div className="text-left min-w-0">
                        <span className="text-[10px] font-extrabold block truncate leading-none mb-0.5">{paint.name.split(' ')[0]}</span>
                        <span className="text-[8px] font-mono font-bold text-zinc-500">+${paint.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Swap Wheel Kits */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  3. SELECT HIGH-STANCE WHEEL SETS
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WHEEL_TYPES.map((wheel) => (
                    <div
                      key={wheel.id}
                      onClick={() => setSelectedWheel(wheel)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all duration-200 ${
                        selectedWheel.id === wheel.id
                          ? 'bg-zinc-900 border-zinc-700 text-white'
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <div className="text-left">
                        <span className="text-xs font-extrabold block text-zinc-100">{wheel.name}</span>
                        <span className="text-[9px] text-zinc-500 font-mono">
                          {wheel.speedMod > 0 ? `+${wheel.speedMod} Spd ` : ''}
                          {wheel.weightMod > 0 ? `+${wheel.weightMod}g Wt` : ''}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-black text-orange-400">+${wheel.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Race Decals */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  4. RACE DECALS & GRAPHICS
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {DECALS.map((decal) => (
                    <div
                      key={decal.id}
                      onClick={() => setSelectedDecal(decal)}
                      className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all duration-200 ${
                        selectedDecal.id === decal.id
                          ? 'bg-zinc-900 border-zinc-700 text-white'
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <span className="text-[10px] font-extrabold block truncate mb-0.5">{decal.name}</span>
                      <span className="text-[8px] font-mono text-zinc-500 font-bold">
                        {decal.price === 0 ? 'FREE' : `+$${decal.price}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Back-Plate Engraving text */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
                  5. BACK-PLATE ENGRAVING
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value.toUpperCase())}
                  placeholder="e.g. MY-RIDE (MAX 10)"
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all font-mono uppercase"
                />
              </div>

              {/* Add Custom Build To Cart action */}
              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between gap-4">
                <div className="text-left">
                  <span className="text-[10px] text-zinc-500 block font-bold leading-none uppercase">TOTAL ESTIMATE</span>
                  <span className="text-xl sm:text-2xl font-black text-white mt-1 block">${totalPrice.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleBuildCar}
                  disabled={isSuccess}
                  className={`px-8 py-4 rounded-xl font-black text-sm tracking-wider uppercase flex items-center space-x-2 transition-all duration-300 shadow-md ${
                    isSuccess
                      ? 'bg-emerald-500 text-zinc-950 shadow-emerald-500/10'
                      : 'bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white shadow-red-600/15 hover:shadow-red-600/30 hover:-translate-y-0.5'
                  }`}
                  id="customizer-add-cart-btn"
                >
                  {isSuccess ? (
                    <>
                      <Check className="h-4.5 w-4.5 stroke-[3px]" />
                      <span>ADDED TO GARAGE!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4.5 w-4.5 text-orange-400 group-hover:text-white" />
                      <span>ADD SPECIAL BUILD</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper to calculate a hue offset based on the hex string to tint the preview image
function getHueOffset(hex: string) {
  // Simple algorithm to map color hexes to approximate hue rotations
  switch (hex) {
    case '#cf1010': return 0; // Red
    case '#f05c05': return 15; // Orange
    case '#7a10cf': return 260; // Purple
    case '#242426': return 180; // Gray/Chrome
    case '#66cc00': return 90; // Lime Green
    case '#111112': return 210; // Dark Blue/black tint
    default: return 180; // white
  }
}

// Render custom licensing plates/engravings
function selectedTextIndicator(text: string) {
  if (!text) return null;
  return (
    <div className="bg-zinc-950 border border-orange-500/30 px-3 py-1 rounded-md text-[9px] font-mono font-black text-orange-400 flex items-center space-x-1.5 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.15)]">
      <span>PLATE:</span>
      <span className="text-white font-extrabold">{text}</span>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Trash2, Award, TrendingUp, Calendar, ShieldCheck, Share2, Check, Flame, Trophy, Wrench, X } from 'lucide-react';
import { ShowcaseItem, Product } from '../types';

interface ShowcaseTrackerProps {
  showcaseItems: ShowcaseItem[];
  onRemoveFromShowcase: (id: string) => void;
  onUpdateShowcaseItem: (id: string, updates: Partial<ShowcaseItem>) => void;
  onAddToCart: (product: Product) => void;
}

export default function ShowcaseTracker({
  showcaseItems,
  onRemoveFromShowcase,
  onUpdateShowcaseItem,
  onAddToCart,
}: ShowcaseTrackerProps) {
  const [showPosterExport, setShowPosterExport] = useState(false);
  const [copiedPoster, setCopiedPoster] = useState(false);

  // Math totals
  const totalItems = showcaseItems.length;
  const totalValue = showcaseItems.reduce((acc, item) => acc + item.product.price, 0);

  // Rarity metrics
  const getRarityBreakdown = () => {
    const breakdown = { Common: 0, Rare: 0, 'Super Rare': 0, 'Ultra Rare': 0 };
    showcaseItems.forEach((item) => {
      const rarity = item.product.specs.rarity;
      if (rarity in breakdown) {
        breakdown[rarity]++;
      }
    });
    return breakdown;
  };

  const rarityCounts = getRarityBreakdown();

  // Export Showcase poster certificate trigger
  const handleExportPoster = () => {
    setShowPosterExport(true);
    setCopiedPoster(false);
  };

  const handleCopyShareableLink = () => {
    setCopiedPoster(true);
    setTimeout(() => setCopiedPoster(false), 2000);
  };

  return (
    <section className="bg-zinc-950 py-10 lg:py-16 text-left" id="showcase-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Showcase Banner Header */}
        <div className="border-b border-zinc-900 pb-8 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-red-500 font-extrabold text-xs tracking-wider uppercase">
              <Sparkles className="h-4 w-4 text-orange-500 animate-pulse" />
              <span>COLLECTOR SHOWCASE & TRACKER</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              MY DIGITAL SHOWROOM
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl font-normal leading-relaxed">
              Display your proudest acquisitions. Rate product packaging condition, catalog custom garage search notes, and track your total portfolio's market valuation.
            </p>
          </div>

          {/* Quick Stats Panel */}
          {totalItems > 0 && (
            <div className="flex flex-wrap gap-4" id="showcase-metrics">
              
              {/* Total Showcase Worth */}
              <div className="bg-zinc-900/40 border border-zinc-900 px-5 py-3.5 rounded-2xl flex items-center space-x-3.5">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block leading-none">PORTFOLIO VALUATION</span>
                  <span className="text-xl font-black text-white mt-1 block">${totalValue.toFixed(2)}</span>
                </div>
              </div>

              {/* Total count */}
              <div className="bg-zinc-900/40 border border-zinc-900 px-5 py-3.5 rounded-2xl flex items-center space-x-3.5">
                <div className="p-2 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                  <Award className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block leading-none">INVENTORY COUNT</span>
                  <span className="text-xl font-black text-white mt-1 block">{totalItems} Models</span>
                </div>
              </div>

              {/* Export poster certificate trigger */}
              <button
                onClick={handleExportPoster}
                className="bg-zinc-900 border border-zinc-800 hover:border-orange-500/40 text-zinc-200 hover:text-white font-extrabold text-xs tracking-wider px-5 py-3.5 rounded-2xl transition-all duration-300 flex items-center space-x-2"
                id="export-poster-btn"
              >
                <Share2 className="h-4 w-4 text-orange-500" />
                <span>EXPORT CERTIFICATE</span>
              </button>
            </div>
          )}
        </div>

        {totalItems === 0 ? (
          // Empty State Showroom
          <div className="flex flex-col items-center justify-center text-center py-24 space-y-5 bg-zinc-950 border border-dashed border-zinc-900 rounded-3xl" id="showcase-empty-state">
            <Trophy className="h-14 w-14 text-zinc-850 stroke-[1.5px]" />
            <div className="space-y-1">
              <h4 className="text-base font-black text-white uppercase tracking-wider">SHOWROOM VACANT</h4>
              <p className="text-zinc-500 text-xs max-w-sm leading-relaxed mx-auto">
                No die-casts in your digital showroom yet! Click the heart on any product in the catalog to add them to your collection showroom.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT PANEL: Saved products detail list */}
            <div className="lg:col-span-8 space-y-4">
              
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1.5 mb-2">
                ACTIVE SHOWROOM MODELS ({totalItems})
              </h4>

              {showcaseItems.map((item) => (
                <div 
                  key={item.id}
                  className="p-5 bg-zinc-950 border border-zinc-900 hover:border-zinc-850 rounded-2xl flex flex-col md:flex-row items-stretch justify-between gap-5 transition-all"
                  id={`showcase-item-${item.id}`}
                >
                  
                  {/* Image and core details */}
                  <div className="flex items-start space-x-4">
                    <div className="h-20 w-28 rounded-xl overflow-hidden border border-zinc-900 shrink-0 bg-zinc-900">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center space-x-2">
                        <span className="bg-orange-500/10 border border-orange-500/20 text-[8px] font-mono font-black text-orange-400 px-2 py-0.5 rounded">
                          {item.product.specs.scale} SCALE
                        </span>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase">{item.product.series}</span>
                      </div>
                      
                      <h5 className="text-sm font-black text-white">{item.product.name}</h5>
                      
                      <div className="flex items-center space-x-2.5 text-[10px] text-zinc-500">
                        <span className="flex items-center space-x-1 font-bold">
                          <Calendar className="h-3 w-3 text-zinc-600" />
                          <span>Added {item.dateAdded}</span>
                        </span>
                        <span>•</span>
                        <span className="font-extrabold text-emerald-500">${item.product.price.toFixed(2)} Value</span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive condition and memo options */}
                  <div className="flex flex-col justify-between space-y-3.5 border-t md:border-t-0 md:pl-4 border-zinc-900 pt-3 md:pt-0 flex-1 md:max-w-xs text-left">
                    
                    {/* Condition toggle button bar */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-wider block">PACKAGING CONDITION</label>
                      <div className="flex items-center space-x-1 p-0.5 bg-zinc-900 rounded-lg w-fit">
                        {(['Mint in Box', 'Loose', 'Customized'] as const).map((cond) => (
                          <button
                            key={cond}
                            onClick={() => onUpdateShowcaseItem(item.id, { condition: cond })}
                            className={`px-2.5 py-1 rounded text-[9px] font-black tracking-wider uppercase transition-colors ${
                              item.condition === cond
                                ? 'bg-zinc-950 text-white shadow-sm'
                                : 'text-zinc-500 hover:text-zinc-300'
                            }`}
                          >
                            {cond.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Personal Search Memo Note */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-zinc-500 uppercase tracking-wider block">COLLECTOR MEMO NOTE</label>
                      <input
                        type="text"
                        maxLength={50}
                        value={item.notes || ''}
                        onChange={(e) => onUpdateShowcaseItem(item.id, { notes: e.target.value })}
                        placeholder="Add note (e.g. Walmart bin, trade...)"
                        className="w-full bg-zinc-900/50 border border-zinc-900 focus:border-zinc-800 text-[11px] text-zinc-300 placeholder-zinc-600 rounded-lg px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Actions: Add to Garage or delete from showroom */}
                  <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 border-zinc-900 pt-3 md:pt-0 shrink-0 pl-1">
                    
                    {/* Scrap from showroom */}
                    <button
                      onClick={() => onRemoveFromShowcase(item.id)}
                      className="p-2.5 rounded-xl bg-zinc-900 hover:bg-red-950/20 text-zinc-500 hover:text-red-500 border border-zinc-800 hover:border-red-500/20 transition-all"
                      title="Scrap from showroom"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    {/* Quick Move to active cart */}
                    <button
                      onClick={() => onAddToCart(item.product)}
                      className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-orange-500/30 text-zinc-200 hover:text-white rounded-xl text-xs font-bold transition-all uppercase"
                    >
                      Move to Garage
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT PANEL: Portfolio rarity statistics graphs */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Showroom Analytics Card */}
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-5">
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1.5">
                  SHOWROOM PORTFOLIO DENSITY
                </h4>

                {/* Density Bar Statistics */}
                <div className="space-y-4">
                  
                  {/* Ultra rare */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-red-500 font-extrabold flex items-center space-x-1">
                        <Flame className="h-3.5 w-3.5 fill-red-500" />
                        <span>ULTRA RARE RLC</span>
                      </span>
                      <span className="font-mono text-zinc-400 font-black">{rarityCounts['Ultra Rare']} models</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-red-600 rounded-full"
                        style={{ width: `${totalItems > 0 ? (rarityCounts['Ultra Rare'] / totalItems) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Super Rare */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-fuchsia-400 font-extrabold flex items-center space-x-1">
                        <Award className="h-3.5 w-3.5" />
                        <span>SUPER TREASURE HUNTS</span>
                      </span>
                      <span className="font-mono text-zinc-400 font-black">{rarityCounts['Super Rare']} models</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-fuchsia-500 rounded-full"
                        style={{ width: `${totalItems > 0 ? (rarityCounts['Super Rare'] / totalItems) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Rare */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-orange-400 font-extrabold flex items-center space-x-1">
                        <Trophy className="h-3.5 w-3.5" />
                        <span>BOULEVARD RARE</span>
                      </span>
                      <span className="font-mono text-zinc-400 font-black">{rarityCounts['Rare']} models</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-500 rounded-full"
                        style={{ width: `${totalItems > 0 ? (rarityCounts['Rare'] / totalItems) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Common */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-extrabold flex items-center space-x-1">
                        <Wrench className="h-3.5 w-3.5" />
                        <span>COMMON HAULERS</span>
                      </span>
                      <span className="font-mono text-zinc-400 font-black">{rarityCounts['Common']} models</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-zinc-700 rounded-full"
                        style={{ width: `${totalItems > 0 ? (rarityCounts['Common'] / totalItems) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900 text-center">
                  <p className="text-[10px] text-zinc-500 leading-normal font-sans">
                    Keep collecting rare releases and spectraflame models to increase your digital portfolio valuation density score.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Poster Certificate Export Overlay Dialog */}
        {showPosterExport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" id="poster-overlay">
            <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl">
              
              <button
                onClick={() => setShowPosterExport(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-850"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Certificate design */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-orange-500/70 shadow-[0_0_30px_rgba(249,115,22,0.15)] space-y-6 text-center relative overflow-hidden font-serif">
                
                {/* Decorative border frames */}
                <div className="absolute inset-2 border border-zinc-800 pointer-events-none rounded-xl"></div>
                <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-red-600/10 blur-xl"></div>

                <div className="space-y-2 relative z-10 font-sans">
                  <div className="flex items-center justify-center space-x-1 bg-orange-500/10 border border-orange-500/20 py-1 px-3 rounded-full w-fit mx-auto">
                    <Trophy className="h-3.5 w-3.5 text-orange-500 animate-bounce" />
                    <span className="text-[9px] font-black text-orange-400 tracking-wider uppercase">RLC GOLD CERTIFICATE</span>
                  </div>
                  
                  <h4 className="text-xl font-black text-white tracking-tight uppercase font-sans">
                    COLLECTOR VALUATION RECORD
                  </h4>
                  <p className="text-[10px] text-zinc-500 tracking-wide">
                    THIS ACCREDITED REGISTER CERTIFIES THE HOTWHEELS HUB DIGITAL VALUATION RECORD OF THE ENCLOSED COLLECTION:
                  </p>
                </div>

                {/* Visual statistics list */}
                <div className="py-4 border-t border-b border-zinc-900/80 my-4 space-y-3 font-sans relative z-10 text-left px-4">
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>REGISTRY PILOT:</span>
                    <span className="text-white font-extrabold">VERIFIED COLLECTOR</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>ACQUISITION COUNT:</span>
                    <span className="text-white font-extrabold">{totalItems} COMPLETED VEHICLES</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>EST. PORTFOLIO WORTH:</span>
                    <span className="text-orange-500 font-black">${totalValue.toFixed(2)} USD</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500 font-mono">
                    <span>STANCE DENSITY CLASS:</span>
                    <span className="text-red-500 font-black">
                      {totalValue >= 200 ? 'LEGENDS S-CLASS' : totalValue >= 80 ? 'TRACK MASTER A-CLASS' : 'RECRUIT'}
                    </span>
                  </div>
                </div>

                {/* Tiny checklist preview scroll representing cars owned */}
                <div className="max-h-[100px] overflow-y-auto space-y-1.5 pr-2 font-mono text-[9px] text-zinc-500 text-left scrollbar-thin scrollbar-thumb-zinc-800">
                  {showcaseItems.map((item, index) => (
                    <div key={item.id} className="flex justify-between border-b border-zinc-900/60 pb-0.5">
                      <span>{index + 1}. {item.product.name.toUpperCase()}</span>
                      <span className="text-zinc-300 font-bold">${item.product.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-[8px] text-zinc-500 font-bold tracking-wider relative z-10 font-sans">
                  <div className="flex items-center space-x-1.5 text-zinc-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    <span>RLC REGISTRY SECURE</span>
                  </div>
                  <span>MATTEL DISTRIBUTORS</span>
                </div>
              </div>

              {/* Action options */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleCopyShareableLink}
                  className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-xs tracking-wider rounded-xl hover:from-red-500 hover:to-orange-400 transition-all flex items-center justify-center space-x-1.5"
                >
                  {copiedPoster ? (
                    <>
                      <Check className="h-4 w-4 stroke-[3px]" />
                      <span>COPIED REGISTRY LINK!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>COPY SHAREABLE CODE</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowPosterExport(false)}
                  className="w-full py-3 bg-zinc-900 text-zinc-400 hover:text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 uppercase"
                >
                  Return to showroom
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

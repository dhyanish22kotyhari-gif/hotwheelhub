/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Heart, ShoppingCart, Gauge, Scale, Award, ShieldCheck, Flame, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: ProductDetailModalProps) {
  const [viewMode, setViewMode] = useState<'details' | 'collector-card'>('details');

  if (!product) return null;

  const { name, price, rating, reviewsCount, image, isLimited, isNew, description, specs, stock } = product;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto" id="product-detail-overlay">
      
      {/* Container Dialog */}
      <div 
        className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)] my-8"
        onClick={(e) => e.stopPropagation()}
        id="product-detail-modal"
      >
        {/* Top Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          id="close-modal-btn"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* LEFT: Visual Image and Collector Card Showcase */}
          <div className="col-span-12 md:col-span-6 bg-zinc-900/40 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-900">
            
            {/* View Mode Toggle Bar */}
            <div className="flex items-center justify-center space-x-1 p-1 bg-zinc-950 border border-zinc-900 rounded-xl mb-4 w-fit mx-auto">
              <button
                onClick={() => setViewMode('details')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black tracking-wider transition-all duration-300 ${
                  viewMode === 'details'
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                PHOTO VIEW
              </button>
              <button
                onClick={() => setViewMode('collector-card')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black tracking-wider transition-all duration-300 flex items-center space-x-1 ${
                  viewMode === 'collector-card'
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_2px_8px_rgba(239,68,68,0.25)]'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>COLLECTOR CARD</span>
              </button>
            </div>

            {/* Showcase Stage */}
            <div className="flex-1 flex items-center justify-center min-h-[260px] relative">
              {viewMode === 'details' ? (
                // Traditional Photo view
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-inner border border-zinc-800/60 bg-zinc-950">
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent"></div>
                </div>
              ) : (
                // Limited Collector Card Design (with neon glows, carbon backing, and specifications)
                <div className="w-full max-w-[280px] p-5 rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-orange-500/80 shadow-[0_0_20px_rgba(249,115,22,0.3)] relative overflow-hidden flex flex-col justify-between aspect-[1/1.5] text-left">
                  {/* Card Sparkle glow */}
                  <div className="absolute -top-12 -left-12 h-24 w-24 rounded-full bg-orange-500/10 blur-xl pointer-events-none"></div>
                  
                  {/* Logo header */}
                  <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                    <div className="flex items-center space-x-1">
                      <Flame className="h-4 w-4 text-orange-500" />
                      <span className="text-[9px] font-black tracking-widest text-zinc-400 uppercase">OFFICIAL DIE-CAST</span>
                    </div>
                    <span className="text-[8px] font-mono font-black text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">
                      NO.{specs.castingNum}
                    </span>
                  </div>

                  {/* Inside Car Image stage */}
                  <div className="my-4 relative bg-zinc-950/80 border border-zinc-900 rounded-lg overflow-hidden aspect-[4/3]">
                    <img src={image} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded border border-zinc-800">
                      <span className="text-[8px] font-mono font-black text-white">{specs.scale} SCALE</span>
                    </div>
                  </div>

                  {/* Technical card specs */}
                  <div className="flex flex-col space-y-1 text-[10px] text-zinc-400 font-mono">
                    <div className="flex justify-between border-b border-zinc-900 py-0.5">
                      <span className="text-zinc-600 font-bold uppercase">RELEASE YEAR:</span>
                      <span className="font-extrabold text-white">{specs.year}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 py-0.5">
                      <span className="text-zinc-600 font-bold uppercase">CHASSIS BODY:</span>
                      <span className="font-extrabold text-zinc-300">{specs.bodyType}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 py-0.5">
                      <span className="text-zinc-600 font-bold uppercase">WHEEL SPEC:</span>
                      <span className="font-extrabold text-orange-400">{specs.wheelType}</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-600 font-bold uppercase">RARITY CLASS:</span>
                      <span className="font-black text-red-500">{specs.rarity}</span>
                    </div>
                  </div>

                  {/* Card Footer certification */}
                  <div className="mt-4 pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[8px] text-zinc-500 font-bold tracking-wider">
                    <div className="flex items-center space-x-1 text-zinc-400">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" />
                      <span>RLC VERIFIED</span>
                    </div>
                    <span>© MATTEL CO.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick condition details */}
            <div className="mt-4 text-center">
              <span className="text-xs text-zinc-500 font-medium">
                {viewMode === 'details' ? 'Zoom, rotate, and interact with packaging details' : 'Original collector series vintage card layout'}
              </span>
            </div>
          </div>

          {/* RIGHT: Spec Data & Action Panel */}
          <div className="col-span-12 md:col-span-6 p-6 sm:p-8 flex flex-col justify-between text-left">
            
            {/* Header info */}
            <div>
              <div className="flex items-center space-x-2 text-[10px] text-zinc-500 font-extrabold tracking-wider uppercase mb-1">
                <span>{specs.series}</span>
                <span>•</span>
                <span className="text-orange-400">{specs.scale} SCALE</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight mb-2">
                {name}
              </h2>

              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm font-black pl-1">{rating.toFixed(1)}</span>
                </div>
                <span className="text-zinc-600 text-sm font-bold">|</span>
                <span className="text-xs text-zinc-400 font-bold">{reviewsCount} Verified Collector Reviews</span>
              </div>

              {/* Price display */}
              <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-900 flex items-center justify-between mb-5">
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase leading-none">CURRENT VALUATION</span>
                  <span className="text-2xl font-black text-white mt-1">${price.toFixed(2)}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase leading-none block">STOCK LEVEL</span>
                  {stock > 0 ? (
                    <span className="text-xs font-black text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 inline-block mt-1">
                      {stock} IN STOCK
                    </span>
                  ) : (
                    <span className="text-xs font-black text-red-500 bg-red-500/10 px-2.5 py-1 rounded-md border border-red-500/20 inline-block mt-1">
                      OUT OF STOCK
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-zinc-400 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                {description}
              </p>

              {/* Performance indicators (Speed, Weight, Collectability) */}
              <div className="space-y-3.5 mb-6">
                <h4 className="text-[11px] font-black text-zinc-500 tracking-wider uppercase border-b border-zinc-900 pb-1.5">
                  PERFORMANCE SPECS & DIALS
                </h4>
                
                {/* Speed indicator */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <Gauge className="h-3.5 w-3.5 text-orange-500" />
                      <span>TRACK SPEED RATING</span>
                    </span>
                    <span className="font-black text-white font-mono">{specs.speed}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                      style={{ width: `${specs.speed * 10}%` }}
                    ></div>
                  </div>
                </div>

                {/* Weight indicator */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <Scale className="h-3.5 w-3.5 text-blue-400" />
                      <span>CHASSIS WEIGHT</span>
                    </span>
                    <span className="font-black text-white font-mono">{specs.weight} grams</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      // scale grams down relative to a max toy weight of 100g
                      style={{ width: `${Math.min(specs.weight, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Collectability index */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold flex items-center space-x-1.5">
                      <Award className="h-3.5 w-3.5 text-red-500" />
                      <span>COLLECTABILITY INDEX</span>
                    </span>
                    <span className="font-black text-red-400 font-mono">{specs.collectabilityScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 rounded-full"
                      style={{ width: `${specs.collectabilityScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Triggers */}
            <div className="flex items-center space-x-3 pt-4 border-t border-zinc-900 mt-6" id="detail-modal-actions">
              
              {/* Add/Remove Showcase Wishlist */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-4 rounded-xl transition-all duration-300 border flex-1 text-center font-bold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 ${
                  isWishlisted
                    ? 'bg-red-600/20 border-red-500 text-red-500'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
                id="modal-toggle-wishlist-btn"
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                <span>{isWishlisted ? 'IN SHOWCASE' : 'ADD SHOWCASE'}</span>
              </button>

              {/* Add to Garage / Cart */}
              <button
                onClick={() => {
                  if (stock > 0) {
                    onAddToCart(product);
                    onClose();
                  }
                }}
                disabled={stock === 0}
                className={`p-4 rounded-xl font-black text-xs tracking-wider uppercase flex items-center justify-center space-x-2 text-center flex-[1.5] shadow-lg transition-all duration-300 ${
                  stock > 0
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white shadow-[0_4px_15px_rgba(239,68,68,0.25)] hover:shadow-[0_4px_20px_rgba(239,68,68,0.4)] hover:-translate-y-0.5'
                    : 'bg-zinc-900 text-zinc-500 border border-zinc-800 cursor-not-allowed'
                }`}
                id="modal-add-cart-btn"
              >
                <ShoppingCart className="h-4 w-4 text-orange-500" />
                <span>ADD TO GARAGE</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

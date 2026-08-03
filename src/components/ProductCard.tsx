/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Heart, Eye, ShoppingCart, Flame, ShieldAlert } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductCard({
  product,
  onSelect,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: ProductCardProps) {
  const { name, price, rating, reviewsCount, image, isLimited, isNew, specs, stock } = product;

  // Set borders and text accents based on car rarity level
  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case 'Ultra Rare':
        return {
          border: 'border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]',
          badge: 'bg-red-600 text-white',
          text: 'text-red-500'
        };
      case 'Super Rare':
        return {
          border: 'border border-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.15)] hover:shadow-[0_0_20px_rgba(217,70,239,0.3)]',
          badge: 'bg-fuchsia-600 text-white',
          text: 'text-fuchsia-400'
        };
      case 'Rare':
        return {
          border: 'border border-orange-500/80 shadow-[0_0_8px_rgba(249,115,22,0.1)] hover:shadow-[0_0_18px_rgba(249,115,22,0.25)]',
          badge: 'bg-orange-500 text-black',
          text: 'text-orange-400'
        };
      default:
        return {
          border: 'border border-zinc-800 hover:border-zinc-700 hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]',
          badge: 'bg-zinc-800 text-zinc-300',
          text: 'text-zinc-400'
        };
    }
  };

  const rarityStyles = getRarityStyles(specs.rarity);

  return (
    <div 
      className={`group relative flex flex-col bg-zinc-950/80 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${rarityStyles.border}`}
      id={`product-card-${product.id}`}
    >
      
      {/* Upper Badges Section */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
          {/* New Tag */}
          {isNew && (
            <span className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-[9px] font-black tracking-widest px-2 py-0.5 rounded uppercase shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              NEW RELEASE
            </span>
          )}
          {/* Limited tag */}
          {isLimited && (
            <span className="bg-zinc-950/90 text-yellow-500 border border-yellow-500/30 text-[9px] font-black tracking-widest px-2 py-0.5 rounded uppercase">
              LIMITED RUN
            </span>
          )}
        </div>

        {/* Rarity Indicator Badge */}
        <span className={`text-[8px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase ${rarityStyles.badge}`}>
          {specs.rarity}
        </span>
      </div>

      {/* Main Image View Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 border-b border-zinc-900">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Image overlay with subtle darkness & flame indicator for Treasure hunts */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent"></div>

        {specs.rarity === 'Ultra Rare' && (
          <div className="absolute bottom-2 left-2.5 flex items-center space-x-1 bg-red-600/25 border border-red-500/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
            <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
            <span className="text-[8px] font-black text-red-400 uppercase tracking-widest">RLC SPECIAL</span>
          </div>
        )}

        {/* Interactive Hover Actions Panel */}
        <div className="absolute inset-0 bg-zinc-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-10">
          
          {/* Add/Remove Wishlist (Virtual Showcase) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className={`p-3 rounded-xl transition-all duration-300 border ${
              isWishlisted
                ? 'bg-red-600/20 border-red-500 text-red-500'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
            }`}
            title={isWishlisted ? "Remove from showcase" : "Add to showcase"}
            id={`product-wishlist-btn-${product.id}`}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Details */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-300"
            title="Inspect Specifications"
            id={`product-inspect-btn-${product.id}`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Information Details Panel */}
      <div className="flex flex-col flex-1 p-4 text-left">
        
        {/* Category & Series */}
        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-extrabold tracking-wider uppercase mb-1">
          <span>{product.series}</span>
          <span>{specs.scale} SCALE</span>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onSelect(product)} 
          className="text-white font-extrabold text-sm hover:text-orange-500 cursor-pointer transition-colors line-clamp-1 mb-1.5"
          title={name}
        >
          {name}
        </h3>

        {/* Ratings Review Row */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex items-center text-yellow-500">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-black pl-1">{rating.toFixed(1)}</span>
          </div>
          <span className="text-[10px] text-zinc-600 font-bold">({reviewsCount} collectors)</span>
        </div>

        {/* Footer actions: Price & Add to Cart button */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-zinc-900/80">
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-500 font-bold tracking-wider leading-none">MARKET VALUE</span>
            <span className="text-base font-black text-white">${price.toFixed(2)}</span>
          </div>

          {stock === 0 ? (
            <div className="flex items-center text-zinc-600 space-x-1 text-xs font-bold bg-zinc-900/50 px-3 py-2 rounded-xl">
              <ShieldAlert className="h-3.5 w-3.5 text-zinc-500" />
              <span>OUT OF STOCK</span>
            </div>
          ) : (
            <button
              onClick={() => onAddToCart(product)}
              className="bg-gradient-to-r from-zinc-900 to-zinc-900 hover:from-red-600 hover:to-orange-500 text-zinc-400 hover:text-white font-extrabold text-xs tracking-wider px-3 py-2 rounded-xl border border-zinc-800 hover:border-transparent hover:shadow-[0_0_12px_rgba(239,68,68,0.25)] transition-all duration-300 flex items-center space-x-1.5"
              id={`product-add-cart-${product.id}`}
            >
              <ShoppingCart className="h-3.5 w-3.5 text-orange-500 group-hover:text-white" />
              <span>GARAGE</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

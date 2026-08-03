/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, ShoppingCart, Heart, Search, Wrench, Trophy, Sparkles } from 'lucide-react';
import { FilterState } from '../types';

interface HeaderProps {
  activeTab: 'shop' | 'customizer' | 'showcase';
  setActiveTab: (tab: 'shop' | 'customizer' | 'showcase') => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  cartCount: number;
  wishlistCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  filters,
  setFilters,
  cartCount,
  wishlistCount,
  cartTotal,
  onOpenCart,
}: HeaderProps) {
  const [showSearchMobile, setShowSearchMobile] = React.useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, search: e.target.value }));
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-zinc-950/85 backdrop-blur-md border-b border-zinc-900 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Section */}
          <div 
            onClick={() => setActiveTab('shop')} 
            className="flex items-center space-x-2 cursor-pointer group"
            id="header-logo"
          >
            <div className="relative p-2 bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.4)] group-hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-all duration-300">
              <Flame className="h-6 w-6 text-white animate-pulse" />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white select-none">
                HOTWHEELS<span className="bg-gradient-to-r from-orange-400 via-red-500 to-yellow-500 bg-clip-text text-transparent">HUB</span>
              </span>
              <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase -mt-1 sm:-mt-1.5 pl-0.5">
                Collector's Garage
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" id="desktop-nav">
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-4 py-2 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                activeTab === 'shop'
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_4px_15px_rgba(239,68,68,0.25)]'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
              id="nav-btn-shop"
            >
              <Trophy className="h-4 w-4" />
              <span>SHOP</span>
            </button>
            
            <button
              onClick={() => setActiveTab('customizer')}
              className={`px-4 py-2 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                activeTab === 'customizer'
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_4px_15px_rgba(239,68,68,0.25)]'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
              id="nav-btn-customizer"
            >
              <Wrench className="h-4 w-4" />
              <span>CUSTOM BUILDER</span>
            </button>

            <button
              onClick={() => setActiveTab('showcase')}
              className={`px-4 py-2 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                activeTab === 'showcase'
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_4px_15px_rgba(239,68,68,0.25)]'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
              id="nav-btn-showcase"
            >
              <Sparkles className="h-4 w-4" />
              <span>MY SHOWCASE</span>
            </button>
          </nav>

          {/* Search, Wishlist, Cart Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4" id="header-actions">
            
            {/* Desktop Search */}
            <div className="hidden md:relative md:block w-48 lg:w-64">
              <input
                type="text"
                value={filters.search}
                onChange={handleSearchChange}
                placeholder="Search collection..."
                className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-500 pl-9 pr-4 py-2 rounded-xl text-xs border border-zinc-800/80 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all duration-300"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            </div>

            {/* Mobile Search Toggle */}
            <button 
              onClick={() => setShowSearchMobile(!showSearchMobile)}
              className="md:hidden p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white transition-colors border border-zinc-800/50"
              aria-label="Toggle Search"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Wishlist Icon Button */}
            <button
              onClick={() => setActiveTab('showcase')}
              className="relative p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 text-zinc-400 hover:text-red-500 transition-all duration-300 border border-zinc-800/50 hover:border-red-500/20 group"
              id="header-wishlist-btn"
              title="Showcase / Wishlist"
            >
              <Heart className={`h-4 sm:h-5 w-4 sm:w-5 transition-transform duration-300 ${wishlistCount > 0 ? 'fill-red-500 text-red-500 scale-110' : 'group-hover:scale-110'}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-[0_2px_8px_rgba(239,68,68,0.5)]">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Interactive Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 sm:p-2.5 pl-3 sm:pl-4 pr-3 sm:pr-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-orange-500/30 flex items-center space-x-2 text-zinc-200 hover:text-white hover:bg-zinc-900/80 transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.2)] group"
              id="header-cart-btn"
            >
              <div className="relative">
                <ShoppingCart className="h-4 sm:h-5 w-4 sm:w-5 text-orange-500 group-hover:scale-110 transition-transform duration-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-black animate-bounce">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col items-start leading-none text-left pl-1">
                <span className="text-[9px] text-zinc-500 font-bold tracking-wider">GARAGE</span>
                <span className="text-xs font-extrabold text-zinc-200">${cartTotal.toFixed(2)}</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar Expansion */}
      {showSearchMobile && (
        <div className="md:hidden px-4 py-3 bg-zinc-950 border-t border-zinc-900 transition-all duration-300">
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search die-casts, tracks, sets..."
              className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-500 pl-10 pr-4 py-2.5 rounded-xl text-sm border border-zinc-800 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
          </div>
        </div>
      )}

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex justify-around items-center border-t border-zinc-900 bg-zinc-950/95 py-2" id="mobile-nav">
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] font-bold tracking-wider ${
            activeTab === 'shop' ? 'text-orange-500' : 'text-zinc-500'
          }`}
        >
          <Trophy className="h-5 w-5 mb-0.5" />
          SHOP
        </button>
        <button
          onClick={() => setActiveTab('customizer')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] font-bold tracking-wider ${
            activeTab === 'customizer' ? 'text-orange-500' : 'text-zinc-500'
          }`}
        >
          <Wrench className="h-5 w-5 mb-0.5" />
          BUILDER
        </button>
        <button
          onClick={() => setActiveTab('showcase')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] font-bold tracking-wider ${
            activeTab === 'showcase' ? 'text-orange-500' : 'text-zinc-500'
          }`}
        >
          <Sparkles className="h-5 w-5 mb-0.5" />
          SHOWCASE
        </button>
      </div>
    </header>
  );
}

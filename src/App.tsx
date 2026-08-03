/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { SlidersHorizontal, RotateCcw, Flame, Trophy, Sparkles, ShieldAlert, BadgeInfo } from 'lucide-react';
import { Product, CartItem, ShowcaseItem, FilterState } from './types';
import { PRODUCTS } from './data/products';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import Customizer from './components/Customizer';
import ShowcaseTracker from './components/ShowcaseTracker';

// LocalStorage helpers to ensure persistent state
const CART_STORAGE_KEY = 'hotwheels_hub_cart_v2';
const SHOWCASE_STORAGE_KEY = 'hotwheels_hub_showcase_v2';

const INITIAL_FILTERS: FilterState = {
  search: '',
  category: 'all',
  rarity: 'all',
  series: 'all',
  minPrice: 0,
  maxPrice: 300,
  sortBy: 'rarity-desc'
};

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<'shop' | 'customizer' | 'showcase'>('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [orderCelebration, setOrderCelebration] = useState(false);

  // Cart / Showcase Persistent States
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [showcaseItems, setShowcaseItems] = useState<ShowcaseItem[]>(() => {
    try {
      const stored = localStorage.getItem(SHOWCASE_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Filters State
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  // Synchronize storage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(SHOWCASE_STORAGE_KEY, JSON.stringify(showcaseItems));
  }, [showcaseItems]);

  // Cart Metrics
  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const unitPrice = item.product.price + (item.customization?.addedPrice || 0);
      return acc + unitPrice * item.quantity;
    }, 0);
  }, [cartItems]);

  const wishlistCount = showcaseItems.length;

  // Catalog filtering and sorting computations
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Search query check
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.series.toLowerCase().includes(q) ||
          p.specs.castingNum.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter((p) => p.category === filters.category);
    }

    // Rarity filter
    if (filters.rarity !== 'all') {
      result = result.filter((p) => p.specs.rarity === filters.rarity);
    }

    // Sorting algorithm
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rarity-desc':
          const rarityWeight = { 'Ultra Rare': 4, 'Super Rare': 3, 'Rare': 2, 'Common': 1 };
          return rarityWeight[b.specs.rarity] - rarityWeight[a.specs.rarity];
        case 'speed-desc':
          return b.specs.speed - a.specs.speed;
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [filters]);

  // Unique Series in database for category filtering
  const allSeries = useMemo(() => {
    const seriesSet = new Set<string>();
    PRODUCTS.forEach((p) => seriesSet.add(p.series));
    return Array.from(seriesSet);
  }, []);

  // CART HANDLERS
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && !item.customization);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && !item.customization
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { id: product.id, product, quantity }];
    });
  };

  const handleAddCustomToCart = (customProduct: Product, customizationDetails: any) => {
    setCartItems((prev) => {
      return [
        ...prev,
        {
          id: customProduct.id,
          product: customProduct,
          quantity: 1,
          customization: customizationDetails
        }
      ];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // SHOWCASE (WISHLIST) HANDLERS
  const handleToggleWishlist = (product: Product) => {
    setShowcaseItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.filter((item) => item.product.id !== product.id);
      }
      const newItem: ShowcaseItem = {
        id: `show-${Date.now()}`,
        product,
        dateAdded: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
        condition: 'Mint in Box',
        notes: ''
      };
      return [...prev, newItem];
    });
  };

  const handleRemoveFromShowcase = (id: string) => {
    setShowcaseItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateShowcaseItem = (id: string, updates: Partial<ShowcaseItem>) => {
    setShowcaseItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const handleTriggerSuccessCheckout = () => {
    setOrderCelebration(true);
    setTimeout(() => {
      setOrderCelebration(false);
    }, 6000);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-black">
      
      {/* Header bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        filters={filters}
        setFilters={setFilters}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        cartTotal={cartTotal}
        onOpenCart={() => setShowCartDrawer(true)}
      />

      {/* Main viewport */}
      <main className="flex-1">
        {activeTab === 'shop' && (
          <div id="catalog-tab-content">
            {/* Stunt Hero */}
            <Hero 
              onExploreCustomizer={() => setActiveTab('customizer')}
              onExploreCars={() => {
                const element = document.getElementById('catalog-grid-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Catalog list + Filter sidebar area */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="catalog-grid-section">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* 1. Filter panel sidebar */}
                <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24 h-fit" id="filter-sidebar">
                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-5 text-left shadow-lg">
                    
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                      <div className="flex items-center space-x-2">
                        <SlidersHorizontal className="h-4 w-4 text-orange-500" />
                        <h4 className="text-xs font-black text-white uppercase tracking-wider">TUNER FILTERS</h4>
                      </div>
                      <button
                        onClick={handleResetFilters}
                        className="text-[10px] text-zinc-500 hover:text-white font-bold transition-colors flex items-center space-x-1"
                        title="Reset Filters"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>RESET</span>
                      </button>
                    </div>

                    {/* Filter Category */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">CATALOG CATEGORY</span>
                      <div className="flex flex-col space-y-1">
                        {([
                          { id: 'all', label: 'All Inventory' },
                          { id: 'cars', label: 'Die-cast Cars' },
                          { id: 'tracks', label: 'Track Stunts' },
                          { id: 'sets', label: 'Mega Play Sets' },
                          { id: 'accessories', label: 'Custom Gears' }
                        ] as const).map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                            className={`px-3 py-2 text-left rounded-xl text-xs font-bold transition-colors ${
                              filters.category === cat.id
                                ? 'bg-zinc-900 text-orange-500'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/40'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Filter Rarity */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">RARITY CLASS</span>
                      <div className="flex flex-wrap gap-1.5">
                        {([
                          { id: 'all', label: 'ALL' },
                          { id: 'Common', label: 'COMMON' },
                          { id: 'Rare', label: 'RARE' },
                          { id: 'Super Rare', label: 'SUPER' },
                          { id: 'Ultra Rare', label: 'ULTRA' }
                        ] as const).map((rare) => (
                          <button
                            key={rare.id}
                            onClick={() => setFilters((prev) => ({ ...prev, rarity: rare.id }))}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black tracking-wider uppercase transition-all duration-200 border ${
                              filters.rarity === rare.id
                                ? 'bg-orange-500 text-black border-transparent shadow-sm'
                                : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:text-zinc-300'
                            }`}
                          >
                            {rare.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sort by dropdown */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">SORT SPECIFICATION</span>
                      <select
                        value={filters.sortBy}
                        onChange={(e: any) => setFilters((prev) => ({ ...prev, sortBy: e.target.value }))}
                        className="w-full bg-zinc-900 text-zinc-300 text-xs font-bold border border-zinc-800 rounded-xl p-3 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                      >
                        <option value="rarity-desc">Rarity Rating (High to Low)</option>
                        <option value="price-asc">Market Price: Low to High</option>
                        <option value="price-desc">Market Price: High to Low</option>
                        <option value="speed-desc">Track Speed: High to Low</option>
                        <option value="name-asc">Alphabetical (A-Z)</option>
                      </select>
                    </div>

                    {/* Hot tip */}
                    <div className="bg-zinc-900/30 p-3 rounded-xl border border-zinc-900/80 flex items-start space-x-2">
                      <BadgeInfo className="h-4.5 w-4.5 text-zinc-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-zinc-500 leading-normal">
                        Redline Club and Super Treasure Hunts are released in limited numbers—track rarity ratings to snap them up!
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Products grid section */}
                <div className="lg:col-span-3 space-y-6" id="products-catalog-grid">
                  
                  {/* Results count & current filters summary tags */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
                    <span className="text-xs font-bold text-zinc-400">
                      SHOWING <span className="text-white font-extrabold">{filteredProducts.length}</span> MODELS & TRACKS
                    </span>
                    
                    {/* Active search or category tags indicator */}
                    {(filters.search || filters.category !== 'all' || filters.rarity !== 'all') && (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {filters.category !== 'all' && (
                          <span className="bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-extrabold px-2.5 py-1 rounded-lg">
                            Category: {filters.category}
                          </span>
                        )}
                        {filters.rarity !== 'all' && (
                          <span className="bg-zinc-900 border border-zinc-800 text-[10px] text-orange-400 font-extrabold px-2.5 py-1 rounded-lg">
                            Rarity: {filters.rarity}
                          </span>
                        )}
                        {filters.search && (
                          <span className="bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-extrabold px-2.5 py-1 rounded-lg truncate max-w-[120px]">
                            Search: "{filters.search}"
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {filteredProducts.length === 0 ? (
                    // Empty Catalog result
                    <div className="flex flex-col items-center justify-center text-center py-20 space-y-4" id="catalog-no-results">
                      <ShieldAlert className="h-12 w-12 text-zinc-800" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-black text-white uppercase tracking-wider">NO MATCHES DISCOVERED</h4>
                        <p className="text-zinc-500 text-xs max-w-xs mx-auto leading-relaxed">
                          Your current search criteria didn't yield any die-cast models. Try widening your filters.
                        </p>
                      </div>
                      <button
                        onClick={handleResetFilters}
                        className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 font-bold text-xs rounded-xl border border-zinc-800"
                      >
                        Reset Search Filters
                      </button>
                    </div>
                  ) : (
                    // Catalog Cards Grid
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredProducts.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          onSelect={setSelectedProduct}
                          onAddToCart={handleAddToCart}
                          onToggleWishlist={handleToggleWishlist}
                          isWishlisted={!!showcaseItems.find((item) => item.product.id === prod.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Customizer tab view */}
        {activeTab === 'customizer' && (
          <Customizer onAddCustomToCart={handleAddCustomToCart} />
        )}

        {/* Collection Showcase tab view */}
        {activeTab === 'showcase' && (
          <ShowcaseTracker
            showcaseItems={showcaseItems}
            onRemoveFromShowcase={handleRemoveFromShowcase}
            onUpdateShowcaseItem={handleUpdateShowcaseItem}
            onAddToCart={handleAddToCart}
          />
        )}
      </main>

      {/* Cart side sliding panel drawer */}
      <CartDrawer
        isOpen={showCartDrawer}
        onClose={() => setShowCartDrawer(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onTriggerSuccess={handleTriggerSuccessCheckout}
      />

      {/* Detailed specs information modal overlay */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={!!(selectedProduct && showcaseItems.find((item) => item.product.id === selectedProduct.id))}
      />

      {/* Order celebration success checkered banner overlay */}
      {orderCelebration && (
        <div className="fixed top-4 right-4 z-50 p-4 rounded-2xl bg-zinc-950 border-2 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center space-x-3 max-w-sm animate-bounce" id="celebrate-checkout-notification">
          <div className="p-2 bg-emerald-500 rounded-xl">
            <Trophy className="h-5 w-5 text-black" />
          </div>
          <div className="text-left font-sans">
            <h5 className="text-xs font-black text-white uppercase tracking-widest leading-none mb-1">NITRO DISPATCH ORDERED!</h5>
            <p className="text-[10px] text-zinc-400">Your custom speeder sets are now heading towards pit lane logistics.</p>
          </div>
        </div>
      )}

      {/* Luxury Racing Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-10" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-zinc-900 pb-6">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-orange-500 rounded-lg">
                <Flame className="h-4 w-4 text-black" />
              </div>
              <span className="text-md font-black tracking-tight text-white uppercase">
                HOTWHEELS<span className="text-orange-500">HUB</span>
              </span>
            </div>
            <p className="text-zinc-600 text-[10px] font-bold font-mono tracking-wider">
              EST. 2026 • THE ULTIMATE COLLECTOR'S CORNER
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500 font-bold">
            <span className="text-[10px] text-zinc-600">This applet is a premium collector simulation. All logos and product concepts are property of Mattel.</span>
            <div className="flex space-x-4">
              <span className="hover:text-white cursor-pointer transition-colors">Catalog</span>
              <span className="hover:text-white cursor-pointer transition-colors">RLC Memberships</span>
              <span className="hover:text-white cursor-pointer transition-colors">Customizer</span>
              <span className="hover:text-white cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingCart, Award, CreditCard, Truck, Check, ShieldCheck, Flame, Zap } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onTriggerSuccess: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onTriggerSuccess,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'nitro' | 'overdrive'>('standard');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  if (!isOpen) return null;

  // Pricing math
  const itemsSubtotal = cartItems.reduce((acc, item) => {
    const unitPrice = item.product.price + (item.customization?.addedPrice || 0);
    return acc + unitPrice * item.quantity;
  }, 0);

  const getShippingCost = () => {
    if (itemsSubtotal === 0) return 0;
    if (itemsSubtotal >= 150) return 0; // free shipping over $150
    switch (shippingMethod) {
      case 'nitro': return 14.99;
      case 'overdrive': return 29.99;
      default: return 4.99;
    }
  };

  const getShippingName = () => {
    switch (shippingMethod) {
      case 'nitro': return 'Nitro Booster Priority (2-Day)';
      case 'overdrive': return 'Overdrive Hyper Express (Next-Day)';
      default: return 'Standard Ground Hauler (5-7 Days)';
    }
  };

  const shippingCost = getShippingCost();
  const salesTax = itemsSubtotal * 0.0825; // 8.25% Tax
  const grandTotal = itemsSubtotal + shippingCost + salesTax;

  // Calculate Cart Collectability Index!
  const calculateCartIndex = () => {
    if (cartItems.length === 0) return { score: 0, label: 'Empty Garage', color: 'text-zinc-500' };
    
    let totalScore = 0;
    let itemsCount = 0;

    cartItems.forEach((item) => {
      // Custom built cars get high collectability score (90)
      const score = item.customization ? 90 : item.product.specs.collectabilityScore;
      totalScore += score * item.quantity;
      itemsCount += item.quantity;
    });

    const average = Math.round(totalScore / itemsCount);

    if (average >= 90) return { score: average, label: 'Hall of Fame Legends', color: 'text-red-500 font-extrabold shadow-red-500' };
    if (average >= 70) return { score: average, label: 'Elite Track Masters', color: 'text-orange-500 font-bold' };
    if (average >= 45) return { score: average, label: 'Hot Pursuit Recruits', color: 'text-yellow-500' };
    return { score: average, label: 'Common Haulers', color: 'text-zinc-400' };
  };

  const collectability = calculateCartIndex();

  // Handle mock checkout submit
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address) {
      alert('Please fill out all shipping specifications!');
      return;
    }
    setIsSubmitting(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderCompleted(true);
      onTriggerSuccess(); // notify App
    }, 2500);
  };

  const handleResetCheckout = () => {
    setCheckoutMode(false);
    setOrderCompleted(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
      
      {/* Dark backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        {/* Sliding Panel */}
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-900 shadow-2xl flex flex-col justify-between" id="cart-drawer-container">
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-900 flex items-center justify-between bg-zinc-950">
            <div className="flex items-center space-x-2.5">
              <div className="p-1.5 bg-orange-500 rounded-lg">
                <ShoppingCart className="h-4 w-4 text-black" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-wider">
                {checkoutMode ? 'COCKPIT CHECKOUT' : 'MY GARAGE COLLECTION'}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Core Content Area */}
          <div className="flex-1 overflow-y-auto p-6" id="cart-drawer-body">
            
            {orderCompleted ? (
              // Order success screen!
              <div className="flex flex-col items-center justify-center text-center space-y-6 py-12" id="checkout-success">
                <div className="relative">
                  <div className="absolute -inset-2 bg-green-500 rounded-full opacity-20 blur-md animate-ping"></div>
                  <div className="p-5 bg-emerald-500 rounded-full relative">
                    <Check className="h-10 w-10 text-zinc-950 stroke-[3px]" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-black text-emerald-400 tracking-widest uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    SPEEDRUN APPROVED!
                  </span>
                  <h4 className="text-2xl font-black text-white">ORDER FUEL DISPATCHED!</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed max-w-xs">
                    Your shipment has cleared RLC Pit Stop control. Prepare your tracks—your custom die-casts are speeding your way!
                  </p>
                </div>

                <div className="w-full bg-zinc-900/50 p-4 rounded-2xl border border-zinc-900 text-left space-y-3 font-mono text-xs">
                  <div className="flex justify-between text-zinc-500">
                    <span>DISPATCH ID:</span>
                    <span className="text-white font-bold">#HW-{(Math.random() * 1000000).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>PILOT NAME:</span>
                    <span className="text-white font-bold uppercase">{name}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>SHIPPING LINE:</span>
                    <span className="text-orange-400 font-bold uppercase">{getShippingName()}</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-2 flex justify-between text-zinc-400 text-sm">
                    <span className="font-bold">TOTAL CHARGE:</span>
                    <span className="text-white font-black">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleResetCheckout}
                  className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-sm tracking-wider rounded-xl hover:from-red-500 hover:to-orange-400 transition-all duration-300 shadow-md shadow-red-600/20 uppercase"
                >
                  RETURN TO CATALOG
                </button>
              </div>
            ) : checkoutMode ? (
              // Checkout form screen!
              <form onSubmit={handleSubmitOrder} className="space-y-5 text-left" id="checkout-form">
                
                {/* Contact details */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1">
                    1. SHIPMENT SPECIFICATIONS
                  </h4>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Pilot Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Racer"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Collector Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. pilot@hotwheelshub.com"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider">Delivery Circuit Address</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, City, State, ZIP"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                {/* Shipping logistics selector */}
                <div className="space-y-3.5">
                  <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1">
                    2. SHIPPING CARRIER PROPULSION
                  </h4>

                  <div className="space-y-2">
                    
                    {/* Standard Shipping */}
                    <div 
                      onClick={() => setShippingMethod('standard')}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        shippingMethod === 'standard' 
                          ? 'bg-zinc-900 border-zinc-700 text-white' 
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <Truck className="h-4.5 w-4.5 text-zinc-400" />
                          <div className="text-left">
                            <span className="text-xs font-black block text-white leading-none">Standard Ground Hauler</span>
                            <span className="text-[10px] text-zinc-500">Delivered within 5 to 7 racing days</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black">${itemsSubtotal >= 150 ? 'FREE' : '4.99'}</span>
                      </div>
                    </div>

                    {/* Nitro booster shipping */}
                    <div 
                      onClick={() => setShippingMethod('nitro')}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        shippingMethod === 'nitro' 
                          ? 'bg-zinc-900 border-orange-500/30 text-white shadow-[0_0_12px_rgba(249,115,22,0.1)]' 
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <Zap className="h-4.5 w-4.5 text-orange-500" />
                          <div className="text-left">
                            <span className="text-xs font-black block text-white leading-none">Nitro Booster Priority</span>
                            <span className="text-[10px] text-zinc-500">Delivered within 2 racing days</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black">$14.99</span>
                      </div>
                    </div>

                    {/* Overdrive express shipping */}
                    <div 
                      onClick={() => setShippingMethod('overdrive')}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        shippingMethod === 'overdrive' 
                          ? 'bg-zinc-900 border-red-500/30 text-white shadow-[0_0_15px_rgba(239,68,68,0.15)]' 
                          : 'bg-zinc-950 border-zinc-900/60 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <Flame className="h-4.5 w-4.5 text-red-500 animate-pulse" />
                          <div className="text-left">
                            <span className="text-xs font-black block text-white leading-none">Overdrive Hyper Express</span>
                            <span className="text-[10px] text-zinc-500">Delivered tomorrow morning (VIP)</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black">$29.99</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Credit card credentials */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1">
                    3. FUEL BILLING CREDIT CARD
                  </h4>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                      placeholder="XXXX XXXX XXXX XXXX"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none"
                    />
                    <CreditCard className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
                  </div>
                </div>

                {/* Go Back button */}
                <button
                  type="button"
                  onClick={() => setCheckoutMode(false)}
                  className="w-full py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl text-xs font-bold transition-all uppercase"
                >
                  Back to Pit Lane (Cart)
                </button>
              </form>
            ) : cartItems.length === 0 ? (
              // Empty cart state
              <div className="flex flex-col items-center justify-center text-center space-y-4 py-20" id="cart-empty-state">
                <ShoppingCart className="h-12 w-12 text-zinc-800" />
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider">PIT LANE EMPTY</h4>
                  <p className="text-zinc-500 text-xs max-w-[200px] mx-auto mt-1 leading-relaxed">
                    No die-casts, tracks, or custom speeders in your garage yet.
                  </p>
                </div>
              </div>
            ) : (
              // Cart items list!
              <div className="space-y-5" id="cart-items-list">
                
                {/* Collectability index panel */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 bg-gradient-to-br from-red-600/10 to-orange-500/10 rounded-xl border border-orange-500/20">
                      <Award className="h-5 w-5 text-orange-500" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-none block">COLLECTOR INDEX</span>
                      <span className="text-xs font-black text-zinc-200 mt-1 block">{collectability.label}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-orange-400 font-mono">{collectability.score}</span>
                    <span className="text-[10px] text-zinc-500 block leading-none">avg score</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1 text-left">
                    GARAGE INVENTORY ({cartItems.length} ITEMS)
                  </h4>

                  {cartItems.map((item) => {
                    const finalPrice = item.product.price + (item.customization?.addedPrice || 0);
                    return (
                      <div 
                        key={item.id}
                        className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900/80 rounded-xl"
                      >
                        {/* Thumbnail image */}
                        <div className="h-14 w-18 rounded-lg overflow-hidden border border-zinc-800/80 shrink-0 bg-zinc-950">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Title and features */}
                        <div className="flex-1 min-w-0 pl-3.5 pr-2 text-left">
                          <span className="text-[8px] font-mono font-black text-orange-500 uppercase tracking-widest block leading-none mb-0.5">
                            {item.customization ? 'CUSTOM BUILD' : item.product.series}
                          </span>
                          <h5 className="text-xs font-extrabold text-white truncate leading-tight">
                            {item.customization ? item.customization.baseCarName : item.product.name}
                          </h5>
                          
                          {/* Specs breakdown if customized */}
                          {item.customization ? (
                            <p className="text-[9px] text-zinc-500 font-medium truncate mt-0.5">
                              {item.customization.paintColorName} • {item.customization.wheelName} • {item.customization.hasDecals ? 'Decals Active' : 'Clean Body'}
                            </p>
                          ) : (
                            <p className="text-[9px] text-zinc-500 font-medium mt-0.5">
                              Scale {item.product.specs.scale} • {item.product.specs.rarity}
                            </p>
                          )}
                        </div>

                        {/* Quantity and Price */}
                        <div className="flex flex-col items-end space-y-1.5 pl-2 shrink-0">
                          <span className="text-xs font-black text-white font-mono">
                            ${(finalPrice * item.quantity).toFixed(2)}
                          </span>

                          <div className="flex items-center space-x-1.5 p-1 bg-zinc-950 rounded-lg border border-zinc-900/80">
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="p-1 rounded bg-zinc-900 text-zinc-500 hover:text-white transition-colors"
                              title="Decrement"
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="text-xs font-black text-zinc-300 px-1">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.min(item.product.stock, item.quantity + 1))}
                              className="p-1 rounded bg-zinc-900 text-zinc-500 hover:text-white transition-colors"
                              title="Increment"
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1 pl-1.5 rounded bg-zinc-950 hover:bg-red-950/20 text-zinc-600 hover:text-red-500 transition-colors"
                              title="Scrap Item"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer summary / action triggers */}
          {cartItems.length > 0 && !orderCompleted && (
            <div className="p-6 border-t border-zinc-900 bg-zinc-950" id="cart-drawer-footer">
              
              {/* Detailed specs */}
              <div className="space-y-2.5 mb-5 font-mono text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>GARAGE SUB-TOTAL:</span>
                  <span className="text-white font-bold">${itemsSubtotal.toFixed(2)}</span>
                </div>
                
                {checkoutMode && (
                  <>
                    <div className="flex justify-between text-zinc-500">
                      <span>SHIPPING DISPATCH:</span>
                      <span className="text-white font-bold">
                        {shippingCost === 0 ? 'FREE DELIVERY' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>SALES STATE TAX (8.25%):</span>
                      <span className="text-white font-bold">${salesTax.toFixed(2)}</span>
                    </div>
                  </>
                )}

                {/* Free shipping progress */}
                {itemsSubtotal < 150 ? (
                  <div className="bg-zinc-900/40 p-2.5 rounded-lg border border-zinc-900/60 text-[9px] text-zinc-400 font-sans text-center">
                    Add <span className="font-extrabold text-orange-400">${(150 - itemsSubtotal).toFixed(2)}</span> more to qualify for <span className="font-extrabold text-white">FREE NITRO SHIPPING</span>
                  </div>
                ) : (
                  <div className="bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-500/10 text-[9px] text-emerald-400 font-sans text-center flex items-center justify-center space-x-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>CONGRATULATIONS! YOU QUALIFIED FOR FREE NITRO SHIPPING</span>
                  </div>
                )}

                <div className="border-t border-zinc-900 pt-3 flex justify-between text-sm">
                  <span className="font-bold text-zinc-400 uppercase">Grand Valuation:</span>
                  <span className="text-xl font-black text-orange-500">
                    ${(checkoutMode ? grandTotal : itemsSubtotal).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              {checkoutMode ? (
                <button
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white font-black text-sm tracking-wider rounded-xl hover:from-red-500 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-red-600/10 flex items-center justify-center space-x-2 uppercase"
                  id="checkout-confirm-btn"
                >
                  <CreditCard className="h-4.5 w-4.5" />
                  <span>{isSubmitting ? 'PROCESSING NITRO BOOST...' : 'SUBMIT FUEL ORDER'}</span>
                </button>
              ) : (
                <button
                  onClick={() => setCheckoutMode(true)}
                  className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-sm tracking-wider rounded-xl hover:from-red-500 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-red-600/15 flex items-center justify-center space-x-2 uppercase"
                  id="checkout-trigger-btn"
                >
                  <Check className="h-4.5 w-4.5 stroke-[3px]" />
                  <span>ENTER RACING CHECKOUT</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

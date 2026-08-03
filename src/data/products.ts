/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'hwh-001',
    name: "Twin Mill 'Spectraflame Red' Special Custom",
    category: 'cars',
    series: 'Redline Series',
    price: 149.99,
    rating: 4.9,
    reviewsCount: 42,
    image: '/src/assets/images/collector_supercar_1785789799857.jpg',
    isLimited: true,
    isNew: true,
    description: 'The ultimate collector prize. Featuring a premium Spectraflame metallic red paint finish, real rider rubber tires with chrome gold rims, and dual blower engines protruding from the hood. Individually numbered with a certificate of authenticity.',
    stock: 5,
    specs: {
      year: 2026,
      series: 'Redline Club Exclusive',
      castingNum: 'RLC-TM26',
      scale: '1:64',
      bodyType: 'Zamac Metal',
      baseType: 'Heavy Metal Chassis',
      wheelType: 'Real Riders GT Gold',
      origin: 'Malaysia',
      rarity: 'Ultra Rare',
      speed: 10,
      weight: 48,
      collectabilityScore: 98
    }
  },
  {
    id: 'hwh-002',
    name: 'Bone Shaker Matte Black Hot Rod',
    category: 'cars',
    series: 'Boulevard Series',
    price: 14.99,
    rating: 4.7,
    reviewsCount: 118,
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: false,
    description: 'An iconic skull-faced hot rod with a stunning aggressive matte black coat and custom orange engine intake. This model features premium detailing, realistic exhaust pipes, and deep-dish wheels.',
    stock: 24,
    specs: {
      year: 2025,
      series: 'Boulevard Series #04',
      castingNum: 'BVD-BS77',
      scale: '1:64',
      bodyType: 'Die-cast Metal',
      baseType: 'Chroma Plastic',
      wheelType: '5-Spoke Mag Wheels',
      origin: 'Thailand',
      rarity: 'Rare',
      speed: 8,
      weight: 42,
      collectabilityScore: 78
    }
  },
  {
    id: 'hwh-003',
    name: "Rodger Dodger 'Super Treasure Hunt'",
    category: 'cars',
    series: 'Treasure Hunt',
    price: 89.99,
    rating: 4.8,
    reviewsCount: 23,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600',
    isLimited: true,
    isNew: false,
    description: 'Highly sought-after Super Treasure Hunt variant. Adorned with a metallic spectraflame midnight blue colorway, a massive chrome engine block, flame details, and Real Rider rubber tires.',
    stock: 3,
    specs: {
      year: 2025,
      series: 'STH Series',
      castingNum: 'STH-RD09',
      scale: '1:64',
      bodyType: 'Heavy Die-cast',
      baseType: 'Metal Chrome',
      wheelType: 'Real Riders Classic Slotted',
      origin: 'Malaysia',
      rarity: 'Super Rare',
      speed: 9,
      weight: 45,
      collectabilityScore: 92
    }
  },
  {
    id: 'hwh-004',
    name: 'Viper SRT GTS Drift Machine',
    category: 'cars',
    series: 'Speed Kings',
    price: 8.99,
    rating: 4.5,
    reviewsCount: 56,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: true,
    description: 'Ready to slide sideways. This Dodge Viper SRT features a brilliant electric orange paint coat, dynamic vinyl drift decals, and low-friction slick rear wheels for track performance.',
    stock: 50,
    specs: {
      year: 2026,
      series: 'Speed Kings Series #12',
      castingNum: 'SK-VIP88',
      scale: '1:64',
      bodyType: 'Die-cast Z-Metal',
      baseType: 'Lightweight Plastic',
      wheelType: 'Aero-Slick Rear Rims',
      origin: 'Thailand',
      rarity: 'Common',
      speed: 9,
      weight: 38,
      collectabilityScore: 45
    }
  },
  {
    id: 'hwh-005',
    name: 'Super Ultimate Auto-Garage & City Play Set',
    category: 'sets',
    series: 'City Hotspots',
    price: 199.99,
    rating: 4.9,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: true,
    description: 'The ultimate storage and racing hub. Standing at over 3 feet tall, this mega garage stores up to 140 cars, features a motorized continuous elevator, a roaring mechanical gorilla obstacle, and a racing spiral track.',
    stock: 12,
    specs: {
      year: 2025,
      series: 'Mega Play Sets',
      castingNum: 'SET-UG44',
      scale: '1:64 Scale Compatible',
      bodyType: 'High-Impact ABS Polymer',
      baseType: 'Reinforced Locking Plinths',
      wheelType: 'N/A',
      origin: 'China',
      rarity: 'Rare',
      speed: 7,
      weight: 4200,
      collectabilityScore: 85
    }
  },
  {
    id: 'hwh-006',
    name: 'Triple Loop Booster Track Kit',
    category: 'tracks',
    series: 'Track Builder System',
    price: 44.99,
    rating: 4.6,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1531693251400-38df35776dc7?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: false,
    description: 'Build momentum and execute high-g flips! This track builder kit features three interconnected stunt loops, a motorized battery booster block, and flexible connectable tracks to daisy chain with other sets.',
    stock: 30,
    specs: {
      year: 2025,
      series: 'Track Builder Unlimited',
      castingNum: 'TRK-TL03',
      scale: 'Standard Track Width',
      bodyType: 'Flex-Polymer Track & ABS',
      baseType: 'Anchor Stabilizing Clamps',
      wheelType: 'N/A',
      origin: 'China',
      rarity: 'Common',
      speed: 10,
      weight: 980,
      collectabilityScore: 60
    }
  },
  {
    id: 'hwh-007',
    name: 'Real Riders Premium Custom Wheels Pack',
    category: 'accessories',
    series: 'Collector Gear',
    price: 24.99,
    rating: 4.8,
    reviewsCount: 61,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
    isLimited: true,
    isNew: true,
    description: 'Upgrade your collection. This exclusive wheel customization kit includes 16 real rubber tires across 4 designs (deep dish, 5-spoke, wire mesh, star rim) with metal axles, ready to give your loose cars a high-end stance.',
    stock: 15,
    specs: {
      year: 2026,
      series: 'Garage Equipment Club',
      castingNum: 'ACC-RR16',
      scale: '1:64 Wheel Standard',
      bodyType: 'Synthetic Rubber Tires',
      baseType: 'CNC Brass Axles',
      wheelType: 'Alloy Spokes & Real Rubber',
      origin: 'Japan',
      rarity: 'Super Rare',
      speed: 6,
      weight: 12,
      collectabilityScore: 88
    }
  },
  {
    id: 'hwh-008',
    name: 'Deora II Retro Futuristic Concept',
    category: 'cars',
    series: 'Retro Wave',
    price: 7.99,
    rating: 4.4,
    reviewsCount: 48,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: false,
    description: 'A cult favorite surfer concept truck. Dual chrome surfboards attached to the back bed, a wraparound cockpit canopy, and a sleek aerodynamic design finished in retro cyan with yellow graphics.',
    stock: 45,
    specs: {
      year: 2024,
      series: 'Retro Wave Series #03',
      castingNum: 'RW-DEORA',
      scale: '1:64',
      bodyType: 'Zamac Alloy',
      baseType: 'Heavy Metal Base',
      wheelType: 'Redline Classic Rims',
      origin: 'Malaysia',
      rarity: 'Common',
      speed: 7,
      weight: 44,
      collectabilityScore: 50
    }
  },
  {
    id: 'hwh-009',
    name: 'Overdrive Deluxe Display Carrying Case',
    category: 'accessories',
    series: 'Collector Gear',
    price: 34.99,
    rating: 4.7,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600',
    isLimited: false,
    isNew: true,
    description: 'Showcase up to 48 of your absolute finest 1:64 models in style. This luxury clear acrylic carrying case features orange trim, modular separators, keyhole slots for wall mounting, and a dust-proof locking latch.',
    stock: 20,
    specs: {
      year: 2025,
      series: 'Storage Masters',
      castingNum: 'ACC-CC48',
      scale: 'N/A',
      bodyType: 'Heavy Acrylic & ABS',
      baseType: 'Rubberized Anti-Slip Grips',
      wheelType: 'N/A',
      origin: 'Vietnam',
      rarity: 'Common',
      speed: 5,
      weight: 1200,
      collectabilityScore: 70
    }
  }
];

export const PAINT_COLORS = [
  { name: 'Spectraflame Red', hex: '#cf1010', type: 'Spectraflame', price: 10 },
  { name: 'Electric Orange', hex: '#f05c05', type: 'Spectraflame', price: 10 },
  { name: 'Chroma Purple', hex: '#7a10cf', type: 'Spectraflame', price: 12 },
  { name: 'Midnight Chrome', hex: '#242426', type: 'Chrome', price: 15 },
  { name: 'Toxic Lime Green', hex: '#66cc00', type: 'Gloss', price: 8 },
  { name: 'Stealth Matte Black', hex: '#111112', type: 'Matte', price: 8 },
  { name: 'Racing Pearl White', hex: '#f5f5fa', type: 'Gloss', price: 5 }
];

export const WHEEL_TYPES = [
  { id: 'wh-classic', name: 'Retro Redline Slotted', price: 5, speedMod: 0, weightMod: 0 },
  { id: 'wh-rr5sp', name: 'Real Riders 5-Spoke Mag', price: 10, speedMod: 1, weightMod: 2 },
  { id: 'wh-aero', name: 'Carbon Fiber Aero Slick', price: 12, speedMod: 2, weightMod: -1 },
  { id: 'wh-goldstar', name: 'Gold Spoke Deep Dish', price: 15, speedMod: 1, weightMod: 1 }
];

export const DECALS = [
  { id: 'de-none', name: 'No Decals', price: 0 },
  { id: 'de-stripes', name: 'Dual Racing Stripes', price: 5 },
  { id: 'de-flames', name: 'Vibrant Hot Rod Flames', price: 8 },
  { id: 'de-gulf', name: 'Heritage Racing livery', price: 12 },
  { id: 'de-numbers', name: 'Pro-Racing Numbers & Badges', price: 7 }
];

export const CUSTOM_BASES = [
  {
    id: 'base-muscle',
    name: 'Mustang Muscle Customizer Base',
    basePrice: 24.99,
    defaultImage: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
    speed: 7,
    weight: 43
  },
  {
    id: 'base-supercar',
    name: 'Twin Turbo Exotic Customizer Base',
    basePrice: 29.99,
    defaultImage: '/src/assets/images/collector_supercar_1785789799857.jpg',
    speed: 9,
    weight: 39
  },
  {
    id: 'base-hotrod',
    name: 'Classic Bone Rat-Rod Customizer Base',
    basePrice: 22.99,
    defaultImage: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=600',
    speed: 6,
    weight: 45
  }
];

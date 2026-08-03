/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = 'cars' | 'tracks' | 'sets' | 'accessories';

export type ProductRarity = 'Common' | 'Rare' | 'Super Rare' | 'Ultra Rare';

export interface ProductSpec {
  year: number;
  series: string;
  castingNum: string;
  scale: string;
  bodyType: string;
  baseType: string;
  wheelType: string;
  origin: string;
  rarity: ProductRarity;
  speed: number; // 1-10
  weight: number; // in grams
  collectabilityScore: number; // 1-100
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  series: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isLimited: boolean;
  isNew: boolean;
  description: string;
  specs: ProductSpec;
  stock: number;
}

export interface CustomizationDetails {
  baseCarId: string;
  baseCarName: string;
  paintColorName: string;
  paintColorHex: string;
  paintType: 'Spectraflame' | 'Matte' | 'Chrome' | 'Gloss';
  wheelType: string;
  wheelName: string;
  hasDecals: boolean;
  decalType?: string;
  customText?: string;
  addedPrice: number;
}

export interface CartItem {
  id: string; // unique ID (product.id + hash of customization if customized)
  product: Product;
  quantity: number;
  customization?: CustomizationDetails;
}

export interface ShowcaseItem {
  id: string;
  product: Product;
  dateAdded: string;
  condition: 'Mint in Box' | 'Loose' | 'Customized';
  customization?: CustomizationDetails;
  notes?: string;
}

export interface FilterState {
  search: string;
  category: ProductCategory | 'all';
  rarity: ProductRarity | 'all';
  series: string | 'all';
  minPrice: number;
  maxPrice: number;
  sortBy: 'price-asc' | 'price-desc' | 'rarity-desc' | 'name-asc' | 'speed-desc';
}

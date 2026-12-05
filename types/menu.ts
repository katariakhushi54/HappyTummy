import { ImageAsset, OrderingDestination } from './business';

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  order: number;
}

export interface Craving {
  id: string;
  name: string;
  description?: string;
  tags: string[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  isAvailable: boolean;
  image?: ImageAsset;
  dietaryPreferences?: ('veg' | 'non-veg' | 'vegan' | 'gluten-free')[];
  spiceLevel?: 0 | 1 | 2 | 3;
  cravingIds: string[];
  isFeatured?: boolean;
  isBestseller?: boolean;
}

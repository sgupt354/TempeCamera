export type ProductCondition = 'new' | 'used-excellent' | 'used-good' | 'used-fair';
export type MountType = 'Canon EF' | 'Canon RF' | 'Nikon F' | 'Nikon Z' | 'Sony E' | 'Micro 4/3' | 'N/A';
export type ProductCategory = 'cameras' | 'lenses' | 'accessories' | 'memory-cards' | 'tripods' | 'lighting';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: ProductCondition;
  category: ProductCategory;
  mount?: MountType;
  image: string;
  images?: string[];
  description: string;
  rating?: number;
  reviews?: number;
  professionalReview?: string;
  inStock: boolean;
  stockCount?: number;
  weight?: string;
  batteryIncluded?: boolean;
  specs: Record<string, string>;
  warranty?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CompareProduct extends Product {
  selected: boolean;
}

export interface StorePolicy {
  shipping: {
    freeThreshold: number;
    standardCost: number;
    expeditedCost: number;
    estimatedDays: string;
  };
  returns: {
    window: number;
    restockingFee: number;
    conditions: string[];
  };
  warranty: {
    new: string;
    used: string;
  };
}

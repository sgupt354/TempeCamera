import { StorePolicy } from '../types/product';

export const storePolicy: StorePolicy = {
  shipping: {
    freeThreshold: 200,
    standardCost: 9.99,
    expeditedCost: 24.99,
    estimatedDays: '3-5 business days',
  },
  returns: {
    window: 30,
    restockingFee: 0,
    conditions: [
      'Items must be in original condition',
      'Original packaging required',
      'All accessories included',
      'No signs of use or wear',
    ],
  },
  warranty: {
    new: '1 year manufacturer warranty',
    used: '90-day Tempe Camera warranty',
  },
};

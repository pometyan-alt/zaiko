
import { Product } from './types';

export const PRODUCTS: Product[] = [
  { id: '601', name: '601', price: 375, unitsPerBall: 24 },
  { id: '602', name: '602', price: 900, unitsPerBall: 10 },
  { id: '603', name: '603', price: 700, unitsPerBall: 12 },
  { id: '604', name: '604', price: 900, unitsPerBall: 10 },
  { id: '605', name: '605', price: 1275, unitsPerBall: 8 },
  { id: '606', name: '606', price: 1650, unitsPerBall: 6 },
  { id: '607', name: '607', price: 1650, unitsPerBall: 6 },
  { id: '608', name: '608', price: 2500, unitsPerBall: 4 },
  { id: '609', name: '609', price: 1200, unitsPerBall: 12 },
];

export const INITIAL_INVENTORY: Record<string, any> = PRODUCTS.reduce((acc, p) => {
  acc[p.id] = { openingStock: 0, deliveryBalls: 0, currentStock: 0 };
  return acc;
}, {} as any);

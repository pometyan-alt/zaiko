
export interface Product {
  id: string;
  name: string;
  price: number;
  unitsPerBall: number;
}

export interface InventoryState {
  openingStock: number;
  deliveryBalls: number;
  currentStock: number;
}

export type InventoryData = Record<string, InventoryState>;

export interface SalesRecord {
  productId: string;
  productName: string;
  soldQuantity: number;
  revenue: number;
}

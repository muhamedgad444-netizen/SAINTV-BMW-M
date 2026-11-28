export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type GarmentCategory = 'OUTERWEAR' | 'HOODIES' | 'TEES & KNITS' | 'BOTTOMS';

export interface SizeMeasurement {
  size: GarmentSize;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  inStock: boolean;
}

export interface CapsuleGarment {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: GarmentCategory;
  isLimitedQuattro?: boolean;
  quattroEdition?: string;
  isNewDrop?: boolean;
  isBestSeller?: boolean;
  priceEgp: number;
  compareAtEgp?: number;
  priceUsd: number;
  compareAtUsd?: number;
  stockLeft: number;
  image: string;
  altImage: string;
  mInspirationTag: string;
  colorways: Array<{ name: string; hex: string }>;
  specs: {
    fabric: string;
    gsm: string;
    wash: string;
    silhouette: string;
  };
  fitIndex: 1 | 2 | 3 | 4 | 5;
  sizeChart: SizeMeasurement[];
  description: string;
}

export interface EgyptBranch {
  id: string;
  district: string;
  venue: string;
  hours: string;
  services: string;
  coordinates: string;
}

export interface OrderItemInput {
  garmentId: string;
  size: GarmentSize;
  colorway: string;
  quantity: number;
}

export interface CapsuleOrderItem {
  garmentId: string;
  sku: string;
  name: string;
  size: GarmentSize;
  colorway: string;
  quantity: number;
  unitEgp: number;
  unitUsd: number;
}

export type DeliveryMethod = 'bosta-express' | 'new-cairo-pickup' | 'sheikh-zayed-pickup';
export type PaymentMethod = 'instapay' | 'bosta-cod' | 'valu-card';
export type OrderStatus =
  | 'Confirmed · Preparing Drop'
  | 'Handed to Bosta Courier'
  | 'Delivered / Picked Up';

export interface CapsuleOrder {
  id: string;
  orderNumber: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  governorate: string;
  streetAddress: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  items: CapsuleOrderItem[];
  subtotalEgp: number;
  shippingEgp: number;
  totalEgp: number;
  totalUsd: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CreateOrderPayload {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  governorate: string;
  streetAddress: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  items: OrderItemInput[];
}

export interface PersistedStoreData {
  stockByGarmentId: Record<string, number>;
  orders: CapsuleOrder[];
  newsletterEmails: Array<{ email: string; subscribedAt: string }>;
}

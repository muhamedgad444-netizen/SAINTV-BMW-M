export type CurrencyCode = 'EGP' | 'USD';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type GarmentCategory = 'OUTERWEAR' | 'HOODIES' | 'TEES & KNITS' | 'BOTTOMS';

export type CollectionFilter = 'ALL' | 'LIMITED' | GarmentCategory;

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

export interface CapsuleBagItem {
  garmentId: string;
  size: GarmentSize;
  colorway: string;
  quantity: number;
}

export interface CapsuleOrderItem {
  sku: string;
  name: string;
  size: GarmentSize;
  colorway: string;
  quantity: number;
  unitEgp: number;
  unitUsd: number;
}

export interface CapsuleOrder {
  id: string;
  orderNumber: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  governorate: string;
  streetAddress: string;
  deliveryMethod: 'bosta-express' | 'new-cairo-pickup' | 'sheikh-zayed-pickup';
  paymentMethod: 'instapay' | 'bosta-cod' | 'valu-card';
  items: CapsuleOrderItem[];
  subtotalEgp: number;
  shippingEgp: number;
  totalEgp: number;
  totalUsd: number;
  status: 'Confirmed · Preparing Drop' | 'Handed to Bosta Courier' | 'Delivered / Picked Up';
  createdAt: string;
}

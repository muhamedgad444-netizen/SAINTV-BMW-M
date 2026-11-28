import { CreateOrderPayload, DeliveryMethod, GarmentSize, OrderStatus, PaymentMethod } from './types.js';

const VALID_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];
const VALID_DELIVERY: DeliveryMethod[] = [
  'bosta-express',
  'new-cairo-pickup',
  'sheikh-zayed-pickup',
];
const VALID_PAYMENT: PaymentMethod[] = ['instapay', 'bosta-cod', 'valu-card'];
const VALID_STATUS: OrderStatus[] = [
  'Confirmed · Preparing Drop',
  'Handed to Bosta Courier',
  'Delivered / Picked Up',
];

export function validateCreateOrderPayload(
  raw: unknown
): { ok: true; data: CreateOrderPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid JSON request body.' };
  }
  const obj = raw as Record<string, unknown>;
  const clientName = typeof obj.clientName === 'string' ? obj.clientName.trim() : '';
  const clientPhone = typeof obj.clientPhone === 'string' ? obj.clientPhone.trim() : '';
  const clientEmail = typeof obj.clientEmail === 'string' ? obj.clientEmail.trim() : '';
  const governorate = typeof obj.governorate === 'string' ? obj.governorate.trim() : '';
  const streetAddress = typeof obj.streetAddress === 'string' ? obj.streetAddress.trim() : '';
  const deliveryMethod = obj.deliveryMethod as DeliveryMethod;
  const paymentMethod = obj.paymentMethod as PaymentMethod;

  if (clientName.length < 2) {
    return { ok: false, error: 'Customer full name is required.' };
  }
  if (clientPhone.length < 8) {
    return { ok: false, error: 'A valid mobile phone number is required for Bosta SMS tracking.' };
  }
  if (!clientEmail.includes('@')) {
    return { ok: false, error: 'A valid email address is required.' };
  }
  if (!VALID_DELIVERY.includes(deliveryMethod)) {
    return { ok: false, error: 'Invalid delivery method.' };
  }
  if (!VALID_PAYMENT.includes(paymentMethod)) {
    return { ok: false, error: 'Invalid payment method.' };
  }
  if (deliveryMethod === 'bosta-express' && streetAddress.length < 3) {
    return { ok: false, error: 'Street address is required for Bosta doorstep delivery.' };
  }
  if (!Array.isArray(obj.items) || obj.items.length === 0) {
    return { ok: false, error: 'Order must contain at least one capsule item.' };
  }

  const parsedItems = [];
  for (const item of obj.items) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'Malformed order line item.' };
    }
    const rec = item as Record<string, unknown>;
    const garmentId = typeof rec.garmentId === 'string' ? rec.garmentId : '';
    const size = rec.size as GarmentSize;
    const colorway = typeof rec.colorway === 'string' ? rec.colorway : 'Obsidian';
    const quantity = typeof rec.quantity === 'number' ? Math.floor(rec.quantity) : 0;

    if (!garmentId || !VALID_SIZES.includes(size) || quantity <= 0 || quantity > 20) {
      return { ok: false, error: 'Invalid garment ID, size, or quantity in bag.' };
    }
    parsedItems.push({ garmentId, size, colorway, quantity });
  }

  return {
    ok: true,
    data: {
      clientName,
      clientPhone,
      clientEmail,
      governorate: governorate || 'Cairo',
      streetAddress: streetAddress || 'Showroom Pickup',
      deliveryMethod,
      paymentMethod,
      items: parsedItems,
    },
  };
}

export function validateOrderStatus(raw: unknown): OrderStatus | null {
  if (!raw || typeof raw !== 'object') return null;
  const status = (raw as Record<string, unknown>).status as OrderStatus;
  return VALID_STATUS.includes(status) ? status : null;
}

export function validateEmailPayload(raw: unknown): string | null {
  if (!raw || typeof raw !== 'object') return null;
  const email = (raw as Record<string, unknown>).email;
  if (typeof email !== 'string') return null;
  const trimmed = email.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : null;
}

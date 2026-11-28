import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  EGYPT_BRANCHES,
  FREE_BOSTA_THRESHOLD_EGP,
  SEED_GARMENTS,
  STANDARD_BOSTA_FEE_EGP,
} from './catalogSeed.js';
import {
  CapsuleGarment,
  CapsuleOrder,
  CapsuleOrderItem,
  CreateOrderPayload,
  OrderStatus,
  PersistedStoreData,
} from './types.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

function createInitialStore(): PersistedStoreData {
  const stockByGarmentId: Record<string, number> = {};
  for (const g of SEED_GARMENTS) {
    stockByGarmentId[g.id] = g.stockLeft;
  }
  return {
    stockByGarmentId,
    orders: [],
    newsletterEmails: [],
  };
}

function readStore(): PersistedStoreData {
  try {
    if (!fs.existsSync(STORE_FILE)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const initial = createInitialStore();
      fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistedStoreData>;
    return {
      stockByGarmentId: parsed.stockByGarmentId ?? createInitialStore().stockByGarmentId,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      newsletterEmails: Array.isArray(parsed.newsletterEmails) ? parsed.newsletterEmails : [],
    };
  } catch {
    return createInitialStore();
  }
}

function writeStore(data: PersistedStoreData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export class StoreRepository {
  public getStorageMode(): 'supabase+json' | 'json-persistent' {
    return supabase ? 'supabase+json' : 'json-persistent';
  }

  public getProducts(): CapsuleGarment[] {
    const store = readStore();
    return SEED_GARMENTS.map((g) => ({
      ...g,
      stockLeft:
        typeof store.stockByGarmentId[g.id] === 'number'
          ? store.stockByGarmentId[g.id]
          : g.stockLeft,
    }));
  }

  public getProductByIdOrSku(idOrSku: string): CapsuleGarment | null {
    const needle = idOrSku.trim().toLowerCase();
    return (
      this.getProducts().find(
        (g) => g.id.toLowerCase() === needle || g.sku.toLowerCase() === needle
      ) ?? null
    );
  }

  public getBranchesConfig() {
    return {
      freeBostaThresholdEgp: FREE_BOSTA_THRESHOLD_EGP,
      standardBostaFeeEgp: STANDARD_BOSTA_FEE_EGP,
      branches: EGYPT_BRANCHES,
    };
  }

  public getOrders(): CapsuleOrder[] {
    return readStore().orders;
  }

  public getOrderByNumber(orderNumber: string): CapsuleOrder | null {
    const normalized = orderNumber.trim().toUpperCase();
    return (
      readStore().orders.find((o) => o.orderNumber.toUpperCase() === normalized) ?? null
    );
  }

  public async createOrder(
    payload: CreateOrderPayload
  ): Promise<{ ok: true; order: CapsuleOrder } | { ok: false; error: string }> {
    const store = readStore();
    const orderItems: CapsuleOrderItem[] = [];
    let subtotalEgp = 0;
    let subtotalUsd = 0;

    for (const reqItem of payload.items) {
      const seed = SEED_GARMENTS.find((g) => g.id === reqItem.garmentId);
      if (!seed) {
        return { ok: false, error: `Unknown garment: ${reqItem.garmentId}` };
      }
      const available =
        typeof store.stockByGarmentId[seed.id] === 'number'
          ? store.stockByGarmentId[seed.id]
          : seed.stockLeft;

      if (available <= 0) {
        return { ok: false, error: `${seed.name} is currently sold out.` };
      }

      subtotalEgp += seed.priceEgp * reqItem.quantity;
      subtotalUsd += seed.priceUsd * reqItem.quantity;

      orderItems.push({
        garmentId: seed.id,
        sku: seed.sku,
        name: seed.name,
        size: reqItem.size,
        colorway: reqItem.colorway,
        quantity: reqItem.quantity,
        unitEgp: seed.priceEgp,
        unitUsd: seed.priceUsd,
      });
    }

    // Decrement stock (floor at 1 during demo or 0 in strict inventory; floor at 0)
    for (const item of orderItems) {
      const prev =
        typeof store.stockByGarmentId[item.garmentId] === 'number'
          ? store.stockByGarmentId[item.garmentId]
          : 3;
      store.stockByGarmentId[item.garmentId] = Math.max(0, prev - item.quantity);
    }

    const shippingEgp =
      payload.deliveryMethod === 'bosta-express' && subtotalEgp < FREE_BOSTA_THRESHOLD_EGP
        ? STANDARD_BOSTA_FEE_EGP
        : 0;

    const order: CapsuleOrder = {
      id: `ord-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      orderNumber: `SV-M-${Math.floor(10000 + Math.random() * 90000)}`,
      clientName: payload.clientName,
      clientPhone: payload.clientPhone,
      clientEmail: payload.clientEmail,
      governorate: payload.governorate,
      streetAddress: payload.streetAddress,
      deliveryMethod: payload.deliveryMethod,
      paymentMethod: payload.paymentMethod,
      items: orderItems,
      subtotalEgp,
      shippingEgp,
      totalEgp: subtotalEgp + shippingEgp,
      totalUsd: subtotalUsd + (shippingEgp > 0 ? 2 : 0),
      status: 'Confirmed · Preparing Drop',
      createdAt: new Date().toISOString(),
    };

    store.orders = [order, ...store.orders];
    writeStore(store);

    if (supabase) {
      await supabase
        .from('capsule_orders')
        .insert({
          order_number: order.orderNumber,
          client_name: order.clientName,
          client_phone: order.clientPhone,
          client_email: order.clientEmail,
          governorate: order.governorate,
          street_address: order.streetAddress,
          delivery_method: order.deliveryMethod,
          payment_method: order.paymentMethod,
          items: order.items,
          subtotal_egp: order.subtotalEgp,
          shipping_egp: order.shippingEgp,
          total_egp: order.totalEgp,
          total_usd: order.totalUsd,
          status: order.status,
        })
        .then(() => undefined, () => undefined);
    }

    return { ok: true, order };
  }

  public updateOrderStatus(orderId: string, status: OrderStatus): CapsuleOrder | null {
    const store = readStore();
    let updatedOrder: CapsuleOrder | null = null;
    store.orders = store.orders.map((o) => {
      if (o.id === orderId) {
        updatedOrder = { ...o, status };
        return updatedOrder;
      }
      return o;
    });
    if (updatedOrder) {
      writeStore(store);
    }
    return updatedOrder;
  }

  public async addNewsletterSubscriber(email: string): Promise<{ alreadySubscribed: boolean }> {
    const store = readStore();
    const exists = store.newsletterEmails.some((e) => e.email === email);
    if (!exists) {
      store.newsletterEmails.push({
        email,
        subscribedAt: new Date().toISOString(),
      });
      writeStore(store);

      if (supabase) {
        await supabase
          .from('newsletter_subscribers')
          .upsert({ email })
          .then(() => undefined, () => undefined);
      }
    }
    return { alreadySubscribed: exists };
  }
}

export const repository = new StoreRepository();

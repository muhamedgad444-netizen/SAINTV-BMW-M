import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { CAPSULE_GARMENTS } from '../data/capsule';
import { CapsuleOrder } from '../types/atelier';

const STORAGE_ORDERS_KEY = 'saintv_bmwm:v2:orders';

const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '');
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const supabaseClient: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export function loadCapsuleOrdersLocal(): CapsuleOrder[] {
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CapsuleOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitCapsuleOrder(order: CapsuleOrder): Promise<CapsuleOrder[]> {
  const existing = loadCapsuleOrdersLocal();
  const next = [order, ...existing];
  try {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }

  // 1. Optional Backend REST API sync (when VITE_API_URL is configured)
  if (apiUrl) {
    await fetch(`${apiUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientName: order.clientName,
        clientPhone: order.clientPhone,
        clientEmail: order.clientEmail,
        governorate: order.governorate,
        streetAddress: order.streetAddress,
        deliveryMethod: order.deliveryMethod,
        paymentMethod: order.paymentMethod,
        items: order.items.map((item) => ({
          garmentId:
            CAPSULE_GARMENTS.find((g) => g.sku === item.sku)?.id ?? item.sku,
          size: item.size,
          colorway: item.colorway,
          quantity: item.quantity,
        })),
      }),
    }).then(() => undefined, () => undefined);
  }

  // 2. Optional direct Supabase PostgreSQL sync (matches public.capsule_orders schema)
  if (supabaseClient) {
    await supabaseClient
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

  return next;
}

export function updateCapsuleOrderStatusLocal(
  id: string,
  status: CapsuleOrder['status']
): CapsuleOrder[] {
  const next = loadCapsuleOrdersLocal().map((order) =>
    order.id === id ? { ...order, status } : order
  );
  try {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }

  if (apiUrl) {
    void fetch(`${apiUrl}/api/orders/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }).catch(() => undefined);
  }

  return next;
}

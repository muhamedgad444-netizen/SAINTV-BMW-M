import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { CapsuleOrder } from '../types/atelier';

const STORAGE_ORDERS_KEY = 'saintv_bmwm:v2:orders';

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

  if (supabaseClient) {
    await supabaseClient
      .from('acquisition_orders')
      .insert({
        order_number: order.orderNumber,
        order_type: 'capsule-apparel-order',
        client_name: order.clientName,
        client_email: order.clientEmail,
        delivery_city: `${order.governorate} — ${order.streetAddress}`,
        payment_method: order.paymentMethod,
        vehicle_name: `SAINTV × BMW M (${order.items.reduce((s, i) => s + i.quantity, 0)} pcs)`,
        marque: 'bmw',
        build_code: order.items.map((i) => `${i.sku}:${i.size}x${i.quantity}`).join(' | '),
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
  return next;
}

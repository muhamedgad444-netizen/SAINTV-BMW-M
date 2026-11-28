import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CAPSULE_GARMENTS } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';
import { CapsuleOrder } from '../types/atelier';

const STATUS_CYCLE: CapsuleOrder['status'][] = [
  'Confirmed · Preparing Drop',
  'Handed to Bosta Courier',
  'Delivered / Picked Up',
];

export const AdminPage: React.FC = () => {
  const { orders, changeOrderStatus, formatPrice } = useAtelier();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const totalRevenueEgp = orders.reduce((sum, o) => sum + o.totalEgp, 0);
  const totalRevenueUsd = orders.reduce((sum, o) => sum + o.totalUsd, 0);
  const totalStockUnits = CAPSULE_GARMENTS.reduce((sum, g) => sum + g.stockLeft, 0);

  return (
    <div className="min-h-screen bg-[#e0e0e0] text-[#030405] py-12 px-4 sm:px-8">
      <div className="max-w-[1680px] mx-auto space-y-10">
        <div className="pb-6 border-b border-black/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-1.5 pill-outline-ink text-[10.5px] mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              BACK TO SAINTV® × BMW M STOREFRONT
            </Link>
            <h1 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-[0.03em]">
              DROP FULFILLMENT & BOSTA DISPATCH DESK
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-4 rounded-[14px] bg-[#fcfcfc] border border-black/10">
              <div className="text-[10px] text-[#5a5a5d]">ACTIVE SKUS</div>
              <div className="text-lg font-bold text-[#030405] mt-0.5">
                {CAPSULE_GARMENTS.length} ({totalStockUnits} PCS)
              </div>
            </div>
            <div className="p-4 rounded-[14px] bg-[#fcfcfc] border border-black/10">
              <div className="text-[10px] text-[#5a5a5d]">DROP ORDERS</div>
              <div className="text-lg font-bold text-[#030405] mt-0.5">{orders.length}</div>
            </div>
            <div className="p-4 rounded-[14px] bg-[#fcfcfc] border border-black/10">
              <div className="text-[10px] text-[#5a5a5d]">GROSS SALES</div>
              <div className="text-lg font-bold text-[#d21212] mt-0.5">
                {formatPrice(totalRevenueEgp, totalRevenueUsd)}
              </div>
            </div>
          </div>
        </div>

        {/* Active Customer Drop Orders */}
        <div className="space-y-4">
          <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#5a5a5d] uppercase">
            CUSTOMER BOSTA & PICKUP QUEUE ({orders.length})
          </h2>

          {orders.length === 0 ? (
            <div className="p-8 rounded-[16px] bg-[#fcfcfc] border border-black/10 text-center space-y-2">
              <div className="font-display font-bold text-sm uppercase">
                NO CAPSULE ORDERS PLACED YET
              </div>
              <p className="font-mono text-xs text-[#5a5a5d]">
                Add garments to your bag on the storefront and complete an InstaPay or COD order to track fulfillment here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-[16px] bg-[#fcfcfc] border border-black/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="px-2.5 py-0.5 rounded-pill bg-[#020303] text-white font-bold">
                        {order.orderNumber}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-pill bg-[#f2f2f2] text-[#030405] uppercase">
                        {order.paymentMethod}
                      </span>
                      <span className="text-[#d21212] font-bold uppercase">
                        {order.deliveryMethod}
                      </span>
                    </div>
                    <div className="font-display font-black text-base uppercase">
                      {order.items.map((i) => `${i.name} (${i.size}) ×${i.quantity}`).join(' + ')}{' '}
                      — {formatPrice(order.totalEgp, order.totalUsd)}
                    </div>
                    <div className="font-mono text-xs text-[#5a5a5d]">
                      {order.clientName} · {order.clientPhone} · {order.governorate} (
                      {order.streetAddress})
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {STATUS_CYCLE.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => changeOrderStatus(order.id, st)}
                        className={`px-3.5 py-1.5 rounded-pill font-mono text-[10px] border transition-all flex items-center gap-1.5 ${
                          order.status === st
                            ? 'bg-[#020303] border-[#020303] text-white font-bold'
                            : 'bg-white border-black/15 text-[#5a5a5d] hover:text-[#030405]'
                        }`}
                      >
                        {order.status === st && (
                          <CheckCircle2 className="w-3 h-3 text-[#4ade80]" />
                        )}
                        <span>{st}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Capsule Garment Stock Table */}
        <div className="rounded-[20px] bg-[#fcfcfc] border border-black/10 overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-black/10 bg-[#f5f5f5] text-[#5a5a5d]">
              <tr>
                <th className="p-4">SKU</th>
                <th className="p-4">GARMENT</th>
                <th className="p-4">CATEGORY</th>
                <th className="p-4">SPEC / GSM</th>
                <th className="p-4">STOCK</th>
                <th className="p-4">PRICE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {CAPSULE_GARMENTS.map((g) => (
                <tr key={g.id} className="hover:bg-[#f9f9f9]">
                  <td className="p-4 text-[#5a5a5d]">{g.sku}</td>
                  <td className="p-4 font-sans font-bold text-[#030405] uppercase">{g.name}</td>
                  <td className="p-4">{g.category}</td>
                  <td className="p-4">{g.specs.gsm}</td>
                  <td className="p-4 text-[#166534] font-bold">{g.stockLeft} UNITS</td>
                  <td className="p-4 font-bold">{formatPrice(g.priceEgp, g.priceUsd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

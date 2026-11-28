import React from 'react';
import { Minus, Plus, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { CAPSULE_GARMENTS, STANDARD_BOSTA_FEE_EGP } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';

/**
 * SAINTV × BMW M Slide-Out Shopping Bag Drawer (inspired by VEGA® Egypt's slide-over cart):
 * - Complimentary Bosta 24–48h Express Shipping progress bar
 * - Itemized garments with size, colorway, +/- qty controls, and subtotal
 * - "YOU MAY ALSO LIKE" cross-sell recommendations with 1-click + ADD L
 */
export const GarageDrawer: React.FC = () => {
  const {
    bagOpen,
    setBagOpen,
    formatPrice,
    capsuleBag,
    capsuleBagCount,
    bagSubtotalEgp,
    bagSubtotalUsd,
    bostaShippingEgp,
    freeShippingProgressPct,
    remainingForFreeBostaEgp,
    addGarmentToBag,
    updateBagItemQty,
    clearCapsuleBag,
    setInspectedGarment,
    setCheckoutOpen,
  } = useAtelier();

  if (!bagOpen) return null;

  const bagGarmentIds = new Set(capsuleBag.map((i) => i.garmentId));
  const recommendations = CAPSULE_GARMENTS.filter((g) => !bagGarmentIds.has(g.id)).slice(0, 3);

  return (
    <div
      onClick={() => setBagOpen(false)}
      className="fixed inset-0 z-[70] flex justify-end bg-[#020303]/72 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] bg-[#fcfcfc] text-[#030405] h-full shadow-[-20px_0_50px_rgba(0,0,0,0.4)] flex flex-col justify-between overflow-hidden"
      >
        {/* Header + Free Bosta Express Shipping Progress Bar */}
        <div>
          <div className="px-6 pt-5 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display font-black text-base uppercase tracking-[0.06em]">
                SHOPPING BAG [{capsuleBagCount}]
              </h2>
              <p className="font-mono text-[10px] text-[#5a5a5d] uppercase mt-0.5 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#d21212] shrink-0" />
                <span>
                  {remainingForFreeBostaEgp === 0 && capsuleBagCount > 0
                    ? 'FREE BOSTA 24–48H EGYPT SHIPPING UNLOCKED'
                    : `ADD ${formatPrice(remainingForFreeBostaEgp)} FOR FREE BOSTA SHIPPING`}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBagOpen(false)}
              className="px-3.5 py-1.5 rounded-pill border border-black/20 hover:bg-[#020303] hover:text-white font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-colors"
            >
              CLOSE ×
            </button>
          </div>

          <div className="h-1.5 w-full bg-[#e0e0e0]">
            <div
              className="h-full bg-[#d21212] transition-all duration-300"
              style={{ width: `${capsuleBagCount === 0 ? 0 : freeShippingProgressPct}%` }}
            />
          </div>
        </div>

        {/* Scrollable Cart Body + VEGA-Style "You May Also Like" Cross-Sell */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          {capsuleBag.length === 0 ? (
            <div className="py-10 px-4 rounded-[16px] bg-[#f5f5f5] border border-black/[0.07] text-center space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#e0e0e0] flex items-center justify-center mx-auto text-[#030405]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="font-display font-bold text-sm uppercase">
                  YOUR SHOPPING BAG IS CURRENTLY EMPTY
                </div>
                <p className="font-mono text-[11px] text-[#5a5a5d]">
                  Explore the AW26 SAINTV® × BMW M capsule drop — heavyweight Giza-86 hoodies, calfskin leather, tees, and cargos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBagOpen(false);
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 pill-solid-dark text-[10.5px]"
              >
                CONTINUE SHOPPING →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5a5a5d] uppercase">
                <span>AW26 CAPSULE ITEMS</span>
                <button
                  type="button"
                  onClick={clearCapsuleBag}
                  className="hover:text-[#d21212] underline"
                >
                  CLEAR BAG
                </button>
              </div>

              {capsuleBag.map((item) => {
                const garment = CAPSULE_GARMENTS.find((g) => g.id === item.garmentId);
                if (!garment) return null;
                return (
                  <div
                    key={`${item.garmentId}-${item.size}-${item.colorway}`}
                    className="p-3.5 rounded-[14px] bg-[#f5f5f5] border border-black/[0.07] flex gap-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setBagOpen(false);
                        setInspectedGarment(garment);
                      }}
                      className="w-16 h-20 rounded-[9px] overflow-hidden bg-[#d6d6d6] border border-black/10 shrink-0"
                    >
                      <img
                        src={garment.image}
                        alt={garment.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="font-sans font-bold text-xs uppercase text-[#030405] leading-snug">
                          {garment.name}
                        </div>
                        <div className="font-mono text-[10px] text-[#5a5a5d] mt-0.5 uppercase">
                          SIZE {item.size} · {item.colorway}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center gap-2 rounded-pill bg-[#fcfcfc] border border-black/15 px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateBagItemQty(item.garmentId, item.size, item.colorway, -1)
                            }
                            className="w-5 h-5 flex items-center justify-center text-[#030405] hover:text-[#d21212]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-bold min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateBagItemQty(item.garmentId, item.size, item.colorway, 1)
                            }
                            className="w-5 h-5 flex items-center justify-center text-[#030405] hover:text-[#d21212]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-xs font-bold text-[#d21212]">
                          {formatPrice(
                            garment.priceEgp * item.quantity,
                            garment.priceUsd * item.quantity
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* VEGA Egypt Signature "YOU MAY ALSO LIKE" Recommendations */}
          {recommendations.length > 0 && (
            <div className="pt-4 border-t border-black/10 space-y-3">
              <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#5a5a5d] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#d21212]" />
                <span>YOU MAY ALSO LIKE</span>
              </div>

              <div className="space-y-2">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-2.5 rounded-[12px] bg-[#f7f7f7] border border-black/[0.06] flex items-center gap-3"
                  >
                    <img
                      src={rec.image}
                      alt={rec.name}
                      className="w-11 h-13 rounded-[7px] object-cover bg-[#d6d6d6] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-sans font-bold text-[11px] uppercase text-[#030405] truncate">
                        {rec.name}
                      </div>
                      <div className="font-mono text-[10px] font-bold text-[#d21212]">
                        {formatPrice(rec.priceEgp, rec.priceUsd)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addGarmentToBag(rec.id, 'L', undefined, false)}
                      className="px-3 py-1.5 pill-outline-ink text-[9.5px] shrink-0"
                    >
                      + ADD L
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky #fafafa Checkout Summary Footer */}
        <div className="p-6 bg-[#fafafa] border-t border-black/10 space-y-3">
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between text-[#5a5a5d]">
              <span>BOSTA EXPRESS EGYPT</span>
              <span className="font-bold text-[#030405]">
                {capsuleBagCount === 0
                  ? '—'
                  : bostaShippingEgp === 0
                  ? 'FREE'
                  : formatPrice(STANDARD_BOSTA_FEE_EGP, 2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5a5a5d] uppercase">SUBTOTAL ({capsuleBagCount} PCS)</span>
              <span className="font-bold text-base text-[#030405]">
                {formatPrice(bagSubtotalEgp, bagSubtotalUsd)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={capsuleBagCount === 0}
            onClick={() => {
              setBagOpen(false);
              setCheckoutOpen(true);
            }}
            className="w-full py-4 pill-solid-dark text-xs disabled:opacity-40 disabled:pointer-events-none"
          >
            PROCEED TO CHECKOUT (INSTAPAY / COD) →
          </button>
        </div>
      </div>
    </div>
  );
};

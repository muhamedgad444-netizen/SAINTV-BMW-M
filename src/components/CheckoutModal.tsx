import React, { useState } from 'react';
import { CheckCircle2, MapPin, Truck, X } from 'lucide-react';
import { STANDARD_BOSTA_FEE_EGP } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';
import { CapsuleOrder } from '../types/atelier';

const EGYPT_HUBS = [
  'New Cairo (5th Settlement)',
  'Sheikh Zayed / 6th of October',
  'Maadi / Zamalek',
  'Heliopolis / Nasr City',
  'Alexandria',
  'El Gouna / Red Sea',
];

/**
 * SAINTV® × BMW M Egyptian Streetwear Checkout Modal:
 * - Bosta 24–48h Doorstep Dispatch OR Free Same-Day Pickup (New Cairo / Sheikh Zayed)
 * - InstaPay (instant IPN handle), Cash on Delivery (Bosta COD), or Card / ValU 6M
 */
export const CheckoutModal: React.FC = () => {
  const {
    checkoutOpen,
    setCheckoutOpen,
    formatPrice,
    capsuleBagCount,
    bagSubtotalEgp,
    bagSubtotalUsd,
    bostaShippingEgp,
    placeOrder,
  } = useAtelier();

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [governorate, setGovernorate] = useState(EGYPT_HUBS[0]);
  const [streetAddress, setStreetAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] =
    useState<CapsuleOrder['deliveryMethod']>('bosta-express');
  const [paymentMethod, setPaymentMethod] =
    useState<CapsuleOrder['paymentMethod']>('instapay');
  const [completedOrder, setCompletedOrder] = useState<CapsuleOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!checkoutOpen) return null;

  const shippingFeeEgp = deliveryMethod === 'bosta-express' ? bostaShippingEgp : 0;
  const finalEgp = bagSubtotalEgp + shippingFeeEgp;
  const finalUsd = bagSubtotalUsd + (shippingFeeEgp > 0 ? 2 : 0);
  const valuMonthlyEgp = Math.max(1, Math.round(finalEgp / 6));

  const handleClose = () => {
    setCompletedOrder(null);
    setCheckoutOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const created = await placeOrder({
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      clientEmail: clientEmail.trim(),
      governorate,
      streetAddress:
        deliveryMethod === 'new-cairo-pickup'
          ? 'Pickup — New Cairo (The Yard / District 5 Flagship)'
          : deliveryMethod === 'sheikh-zayed-pickup'
          ? 'Pickup — Sheikh Zayed (Arkan Extension Gallery)'
          : streetAddress.trim(),
      deliveryMethod,
      paymentMethod,
    });
    setSubmitting(false);
    setCompletedOrder(created);
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#020303]/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[700px] rounded-[20px] bg-[#fcfcfc] text-[#030405] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-7 pt-7 pb-5 border-b border-black/10 flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#d21212] uppercase block">
              SAINTV® × BMW M CAPSULE CHECKOUT · BOSTA EXPRESS PARTNER
            </span>
            <h2 className="font-display font-black text-2xl uppercase tracking-[0.02em] mt-1">
              {completedOrder
                ? `ORDER ${completedOrder.orderNumber}`
                : `COMPLETE YOUR DROP (${capsuleBagCount} PCS)`}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-[#020303] hover:bg-[#d21212] text-[#fcfcfc] flex items-center justify-center transition-colors shrink-0"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-7 overflow-y-auto space-y-6">
          {completedOrder ? (
            <div className="py-4 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#166534]/12 text-[#166534] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#166534] uppercase">
                  ✦ DROP ORDER CONFIRMED & SERIALIZED
                </div>
                <h3 className="font-display font-black text-2xl uppercase">
                  TRACKING REF: {completedOrder.orderNumber}
                </h3>
                <p className="text-xs text-[#5a5a5d] max-w-md mx-auto leading-relaxed">
                  {completedOrder.deliveryMethod === 'bosta-express'
                    ? `Bosta SMS tracking link will be sent to ${completedOrder.clientPhone} for 24–48h doorstep delivery in ${completedOrder.governorate}.`
                    : `Your garments are reserved for same-day pickup at ${completedOrder.streetAddress}.`}
                </p>
              </div>

              <div className="p-4 rounded-[14px] bg-[#f5f5f5] font-mono text-xs space-y-2 text-left max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#5a5a5d]">PAYMENT</span>
                  <span className="font-bold text-[#030405] uppercase">
                    {completedOrder.paymentMethod === 'instapay'
                      ? 'INSTAPAY (@saintv@instapay)'
                      : completedOrder.paymentMethod === 'bosta-cod'
                      ? 'BOSTA CASH ON DELIVERY'
                      : 'CARD / VALU 6M'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a5a5d]">ITEMS</span>
                  <span className="font-bold text-[#030405]">
                    {completedOrder.items.map((i) => `${i.sku} (${i.size})×${i.quantity}`).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/10">
                  <span className="text-[#5a5a5d]">ORDER TOTAL</span>
                  <span className="font-bold text-[#d21212]">
                    {formatPrice(completedOrder.totalEgp, completedOrder.totalUsd)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="px-8 py-3.5 pill-solid-dark text-xs"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Order Summary Well */}
              <div className="p-4 rounded-[14px] bg-[#f5f5f5] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10.5px] text-[#5a5a5d] uppercase">
                    {capsuleBagCount} GARMENTS ·{' '}
                    {shippingFeeEgp === 0
                      ? 'FREE SHIPPING / PICKUP'
                      : `+LE ${STANDARD_BOSTA_FEE_EGP} BOSTA`}
                  </div>
                  <div className="text-xs font-semibold text-[#030405] mt-0.5">
                    Includes serialized SAINTV® × BMW M dustbag & 14-day size exchange
                  </div>
                </div>
                <div className="text-right font-mono">
                  <span className="block text-[9.5px] text-[#5a5a5d] uppercase">TOTAL PAYABLE</span>
                  <span className="text-xl font-bold text-[#d21212]">
                    {formatPrice(finalEgp, finalUsd)}
                  </span>
                </div>
              </div>

              {/* Delivery / Pickup Selector */}
              <div>
                <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-2">
                  FULFILLMENT METHOD
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('bosta-express')}
                    className={`p-3 rounded-[12px] border text-left font-mono text-[10px] uppercase transition-all ${
                      deliveryMethod === 'bosta-express'
                        ? 'bg-[#020303] text-white border-[#020303]'
                        : 'bg-[#fcfcfc] text-[#030405] border-black/20'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#ef3333]" />
                      <span>BOSTA 24–48H</span>
                    </div>
                    <div className="opacity-75 mt-0.5">Doorstep Egypt</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('new-cairo-pickup')}
                    className={`p-3 rounded-[12px] border text-left font-mono text-[10px] uppercase transition-all ${
                      deliveryMethod === 'new-cairo-pickup'
                        ? 'bg-[#020303] text-white border-[#020303]'
                        : 'bg-[#fcfcfc] text-[#030405] border-black/20'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#ef3333]" />
                      <span>NEW CAIRO</span>
                    </div>
                    <div className="opacity-75 mt-0.5">Free Pickup · Yard/D5</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('sheikh-zayed-pickup')}
                    className={`p-3 rounded-[12px] border text-left font-mono text-[10px] uppercase transition-all ${
                      deliveryMethod === 'sheikh-zayed-pickup'
                        ? 'bg-[#020303] text-white border-[#020303]'
                        : 'bg-[#fcfcfc] text-[#030405] border-black/20'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#ef3333]" />
                      <span>SHEIKH ZAYED</span>
                    </div>
                    <div className="opacity-75 mt-0.5">Free Pickup · Arkan</div>
                  </button>
                </div>
              </div>

              {/* Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-1.5">
                    FULL NAME
                  </label>
                  <input
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Youssef Mansour"
                    className="w-full px-4 py-2.5 rounded-pill bg-[#fcfcfc] border border-black/22 text-xs text-[#030405] focus:outline-none focus:border-[#020303]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-1.5">
                    EGYPT MOBILE (BOSTA SMS)
                  </label>
                  <input
                    required
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+20 100 123 4567"
                    className="w-full px-4 py-2.5 rounded-pill bg-[#fcfcfc] border border-black/22 text-xs text-[#030405] focus:outline-none focus:border-[#020303]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-1.5">
                    EMAIL
                  </label>
                  <input
                    required
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-2.5 rounded-pill bg-[#fcfcfc] border border-black/22 text-xs text-[#030405] focus:outline-none focus:border-[#020303]"
                  />
                </div>
              </div>

              {/* Governorate Quick-Pills + Street Address (when Bosta Express selected) */}
              {deliveryMethod === 'bosta-express' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-1.5">
                      GOVERNORATE / AREA
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {EGYPT_HUBS.map((hub) => (
                        <button
                          key={hub}
                          type="button"
                          onClick={() => setGovernorate(hub)}
                          className={`px-3 py-1.5 rounded-pill font-mono text-[10px] border transition-colors ${
                            governorate === hub
                              ? 'bg-[#020303] text-white border-[#020303] font-bold'
                              : 'bg-white text-[#030405] border-black/15 hover:border-[#020303]'
                          }`}
                        >
                          {hub}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mb-1.5">
                      STREET ADDRESS, COMPOUND & BUILDING
                    </label>
                    <input
                      required
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="Mivida / Palm Hills / Street 9, Villa or Apt #"
                      className="w-full px-4 py-2.5 rounded-pill bg-[#fcfcfc] border border-black/22 text-xs text-[#030405] focus:outline-none focus:border-[#020303]"
                    />
                  </div>
                </div>
              )}

              {/* Egyptian Payment Methods: InstaPay, Bosta COD, Card/ValU */}
              <div className="space-y-2.5">
                <label className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase">
                  PAYMENT METHOD
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('instapay')}
                    className={`py-2.5 px-3 rounded-pill border font-mono text-[10px] uppercase transition-all ${
                      paymentMethod === 'instapay'
                        ? 'bg-[#020303] text-white border-[#020303] font-bold'
                        : 'border-black/20 text-[#030405]'
                    }`}
                  >
                    INSTAPAY (INSTANT)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bosta-cod')}
                    className={`py-2.5 px-3 rounded-pill border font-mono text-[10px] uppercase transition-all ${
                      paymentMethod === 'bosta-cod'
                        ? 'bg-[#020303] text-white border-[#020303] font-bold'
                        : 'border-black/20 text-[#030405]'
                    }`}
                  >
                    CASH ON DELIVERY (COD)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('valu-card')}
                    className={`py-2.5 px-3 rounded-pill border font-mono text-[10px] uppercase transition-all ${
                      paymentMethod === 'valu-card'
                        ? 'bg-[#020303] text-white border-[#020303] font-bold'
                        : 'border-black/20 text-[#030405]'
                    }`}
                  >
                    CARD / VALU (~LE {valuMonthlyEgp.toLocaleString()}/M)
                  </button>
                </div>

                {paymentMethod === 'instapay' && (
                  <div className="p-3 rounded-[10px] bg-[#f5f5f5] border border-black/10 font-mono text-[10.5px] text-[#030405]">
                    Transfer instantly via CBE InstaPay to IPA:{' '}
                    <strong className="text-[#d21212]">saintv@instapay</strong> — include your mobile number in transfer notes.
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting || capsuleBagCount === 0}
                className="w-full py-4 pill-solid-dark text-xs disabled:opacity-40"
              >
                {submitting
                  ? 'CONFIRMING BOSTA DISPATCH...'
                  : `PLACE ORDER — ${formatPrice(finalEgp, finalUsd)}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

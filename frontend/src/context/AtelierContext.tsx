import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  CAPSULE_GARMENTS,
  FREE_BOSTA_THRESHOLD_EGP,
  STANDARD_BOSTA_FEE_EGP,
} from '../data/capsule';
import {
  loadCapsuleOrdersLocal,
  submitCapsuleOrder,
  updateCapsuleOrderStatusLocal,
} from '../lib/orderStore';
import { audioEngine } from '../lib/audioEngine';
import {
  CapsuleBagItem,
  CapsuleGarment,
  CapsuleOrder,
  CollectionFilter,
  CurrencyCode,
  GarmentSize,
} from '../types/atelier';

const BAG_STORAGE_KEY = 'saintv_bmwm:v2:bag';
const CURRENCY_STORAGE_KEY = 'saintv_bmwm:v2:currency';
const WISHLIST_STORAGE_KEY = 'saintv_bmwm:v2:wishlist';

function loadInitialBag(): CapsuleBagItem[] {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CapsuleBagItem[];
    return Array.isArray(parsed)
      ? parsed.filter((i) => CAPSULE_GARMENTS.some((g) => g.id === i.garmentId))
      : [];
  } catch {
    return [];
  }
}

function loadInitialCurrency(): CurrencyCode {
  try {
    const raw = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return raw === 'USD' ? 'USD' : 'EGP';
  } catch {
    return 'EGP';
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface AtelierContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatPrice: (egp: number, usd?: number) => string;
  activeCategory: CollectionFilter;
  setActiveCategory: (cat: CollectionFilter) => void;
  jumpToCollectionCategory: (cat: CollectionFilter) => void;
  inspectedGarment: CapsuleGarment | null;
  setInspectedGarment: (g: CapsuleGarment | null) => void;
  capsuleBag: CapsuleBagItem[];
  capsuleBagCount: number;
  bagSubtotalEgp: number;
  bagSubtotalUsd: number;
  bostaShippingEgp: number;
  freeShippingProgressPct: number;
  remainingForFreeBostaEgp: number;
  addGarmentToBag: (
    garmentId: string,
    size: GarmentSize,
    colorway?: string,
    openDrawer?: boolean
  ) => void;
  updateBagItemQty: (garmentId: string, size: GarmentSize, colorway: string, delta: number) => void;
  clearCapsuleBag: () => void;
  wishlistIds: string[];
  toggleWishlist: (garmentId: string) => void;
  toastMessage: string | null;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  orders: CapsuleOrder[];
  placeOrder: (
    payload: Omit<
      CapsuleOrder,
      | 'id'
      | 'orderNumber'
      | 'items'
      | 'subtotalEgp'
      | 'shippingEgp'
      | 'totalEgp'
      | 'totalUsd'
      | 'status'
      | 'createdAt'
    >
  ) => Promise<CapsuleOrder>;
  changeOrderStatus: (id: string, status: CapsuleOrder['status']) => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

export const AtelierProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => loadInitialCurrency());
  const [activeCategory, setActiveCategory] = useState<CollectionFilter>('ALL');
  const [inspectedGarment, setInspectedGarment] = useState<CapsuleGarment | null>(null);
  const [capsuleBag, setCapsuleBag] = useState<CapsuleBagItem[]>(() => loadInitialBag());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => loadInitialWishlist());
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState<CapsuleOrder[]>(() => loadCapsuleOrdersLocal());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  // Lock body scroll & support Escape key when any modal/drawer is open
  useEffect(() => {
    const anyOpen = Boolean(inspectedGarment) || bagOpen || checkoutOpen;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = anyOpen ? 'hidden' : '';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (inspectedGarment) setInspectedGarment(null);
        else if (checkoutOpen) setCheckoutOpen(false);
        else if (bagOpen) setBagOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, [inspectedGarment, bagOpen, checkoutOpen]);

  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      audioEngine.playUiClick(760);
      setCurrencyState(c);
      triggerToast(`CURRENCY SET TO ${c === 'EGP' ? 'EGYPTIAN POUNDS (LE EGP)' : 'US DOLLARS ($ USD)'}`);
      try {
        localStorage.setItem(CURRENCY_STORAGE_KEY, c);
      } catch {
        // Ignore
      }
    },
    [triggerToast]
  );

  const toggleCurrency = useCallback(() => {
    setCurrency(currency === 'EGP' ? 'USD' : 'EGP');
  }, [currency, setCurrency]);

  const formatPrice = useCallback(
    (egp: number, usd?: number) => {
      if (currency === 'EGP') {
        return `LE ${Math.round(egp).toLocaleString()} EGP`;
      }
      const resolvedUsd = usd ?? Math.max(1, Math.round(egp / 50));
      return `$${resolvedUsd.toLocaleString()} USD`;
    },
    [currency]
  );

  const jumpToCollectionCategory = useCallback((cat: CollectionFilter) => {
    audioEngine.playUiClick(720);
    setActiveCategory(cat);
    if (typeof document !== 'undefined') {
      window.requestAnimationFrame(() => {
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, []);

  const persistBag = (next: CapsuleBagItem[]) => {
    setCapsuleBag(next);
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addGarmentToBag = useCallback(
    (garmentId: string, size: GarmentSize, colorway?: string, openDrawer = true) => {
      audioEngine.playUiClick(840);
      const garment = CAPSULE_GARMENTS.find((g) => g.id === garmentId);
      if (!garment) return;
      const chosenColor = colorway ?? garment.colorways[0]?.name ?? 'Obsidian';

      setCapsuleBag((prev) => {
        const existingIdx = prev.findIndex(
          (item) =>
            item.garmentId === garmentId && item.size === size && item.colorway === chosenColor
        );
        const next =
          existingIdx >= 0
            ? prev.map((item, idx) =>
                idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
              )
            : [...prev, { garmentId, size, colorway: chosenColor, quantity: 1 }];
        try {
          localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      triggerToast(`ADDED ${garment.name} (${size}) TO BAG`);
      if (openDrawer) {
        setBagOpen(true);
      }
    },
    [triggerToast]
  );

  const updateBagItemQty = useCallback(
    (garmentId: string, size: GarmentSize, colorway: string, delta: number) => {
      audioEngine.playUiClick(680);
      setCapsuleBag((prev) => {
        const next = prev
          .map((item) =>
            item.garmentId === garmentId && item.size === size && item.colorway === colorway
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0);
        try {
          localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    []
  );

  const clearCapsuleBag = useCallback(() => {
    persistBag([]);
  }, []);

  const toggleWishlist = useCallback(
    (garmentId: string) => {
      audioEngine.playUiClick(780);
      const garment = CAPSULE_GARMENTS.find((g) => g.id === garmentId);
      setWishlistIds((prev) => {
        const removing = prev.includes(garmentId);
        const next = removing
          ? prev.filter((id) => id !== garmentId)
          : [...prev, garmentId];
        if (garment) {
          triggerToast(removing ? `REMOVED FROM SAVED PIECES` : `SAVED ${garment.name}`);
        }
        try {
          localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [triggerToast]
  );

  const capsuleBagCount = useMemo(
    () => capsuleBag.reduce((sum, item) => sum + item.quantity, 0),
    [capsuleBag]
  );

  const bagSubtotalEgp = useMemo(
    () =>
      capsuleBag.reduce((sum, item) => {
        const g = CAPSULE_GARMENTS.find((cg) => cg.id === item.garmentId);
        return sum + (g ? g.priceEgp * item.quantity : 0);
      }, 0),
    [capsuleBag]
  );

  const bagSubtotalUsd = useMemo(
    () =>
      capsuleBag.reduce((sum, item) => {
        const g = CAPSULE_GARMENTS.find((cg) => cg.id === item.garmentId);
        return sum + (g ? g.priceUsd * item.quantity : 0);
      }, 0),
    [capsuleBag]
  );

  const bostaShippingEgp =
    bagSubtotalEgp === 0 || bagSubtotalEgp >= FREE_BOSTA_THRESHOLD_EGP
      ? 0
      : STANDARD_BOSTA_FEE_EGP;

  const remainingForFreeBostaEgp = Math.max(0, FREE_BOSTA_THRESHOLD_EGP - bagSubtotalEgp);
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((bagSubtotalEgp / FREE_BOSTA_THRESHOLD_EGP) * 100)
  );

  const placeOrder = useCallback(
    async (
      payload: Omit<
        CapsuleOrder,
        | 'id'
        | 'orderNumber'
        | 'items'
        | 'subtotalEgp'
        | 'shippingEgp'
        | 'totalEgp'
        | 'totalUsd'
        | 'status'
        | 'createdAt'
      >
    ): Promise<CapsuleOrder> => {
      const items = capsuleBag
        .map((bi) => {
          const g = CAPSULE_GARMENTS.find((cg) => cg.id === bi.garmentId);
          if (!g) return null;
          return {
            sku: g.sku,
            name: g.name,
            size: bi.size,
            colorway: bi.colorway,
            quantity: bi.quantity,
            unitEgp: g.priceEgp,
            unitUsd: g.priceUsd,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const shipping =
        payload.deliveryMethod === 'bosta-express' ? bostaShippingEgp : 0;
      const totalEgp = bagSubtotalEgp + shipping;
      const totalUsd = bagSubtotalUsd + (shipping > 0 ? 2 : 0);

      const order: CapsuleOrder = {
        ...payload,
        id: `ord-${Date.now()}`,
        orderNumber: `SV-M-${Math.floor(10000 + Math.random() * 90000)}`,
        items,
        subtotalEgp: bagSubtotalEgp,
        shippingEgp: shipping,
        totalEgp,
        totalUsd,
        status: 'Confirmed · Preparing Drop',
        createdAt: new Date().toISOString(),
      };

      const updated = await submitCapsuleOrder(order);
      setOrders(updated);
      persistBag([]);
      return order;
    },
    [capsuleBag, bagSubtotalEgp, bagSubtotalUsd, bostaShippingEgp]
  );

  const changeOrderStatus = useCallback((id: string, status: CapsuleOrder['status']) => {
    setOrders(updateCapsuleOrderStatusLocal(id, status));
  }, []);

  return (
    <AtelierContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        formatPrice,
        activeCategory,
        setActiveCategory,
        jumpToCollectionCategory,
        inspectedGarment,
        setInspectedGarment,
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
        wishlistIds,
        toggleWishlist,
        toastMessage,
        bagOpen,
        setBagOpen,
        checkoutOpen,
        setCheckoutOpen,
        orders,
        placeOrder,
        changeOrderStatus,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
};

export function useAtelier(): AtelierContextValue {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error('useAtelier must be used inside AtelierProvider');
  }
  return ctx;
}

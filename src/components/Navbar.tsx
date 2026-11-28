import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CAPSULE_GARMENTS, FREE_BOSTA_THRESHOLD_EGP } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';
import { audioEngine } from '../lib/audioEngine';
import { CollectionFilter } from '../types/atelier';

const PROMO_SLIDES = [
  {
    text: 'SHOWROOM CAPSULE QUATTRO NOW LIVE — 04 LIMITED EDITION E46 GTR, E30 & M-STRIPE RELEASES',
    cta: 'VIEW QUATTRO',
    action: 'bmw-collab',
  },
  {
    text: `COMPLIMENTARY BOSTA 24–48H EXPRESS SHIPPING ACROSS EGYPT ON ORDERS OVER LE ${FREE_BOSTA_THRESHOLD_EGP.toLocaleString()} EGP`,
    cta: 'SHOP DROP',
    action: 'collection',
  },
  {
    text: 'INSTAPAY · CASH ON DELIVERY (COD) · SAME-DAY PICKUP IN NEW CAIRO & SHEIKH ZAYED',
    cta: 'BRANCHES',
    action: 'branches',
  },
];

/**
 * SAINTV® × BMW M Motorsport 3-Tier Fashion Chrome + Live Scroll-Progress Hairline
 */
export const Navbar: React.FC = () => {
  const {
    currency,
    toggleCurrency,
    formatPrice,
    activeCategory,
    jumpToCollectionCategory,
    setInspectedGarment,
    capsuleBagCount,
    setBagOpen,
    orders,
  } = useAtelier();

  const [promoIdx, setPromoIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    audioEngine.playUiClick(700);
    setMobileOpen(false);
    setSearchOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryNav = (cat: CollectionFilter) => {
    setMobileOpen(false);
    setSearchOpen(false);
    if (location.pathname !== '/') {
      window.location.href = '/#collection';
      return;
    }
    jumpToCollectionCategory(cat);
  };

  const q = searchQuery.trim().toLowerCase();
  const searchResults = q
    ? CAPSULE_GARMENTS.filter((g) =>
        `${g.name} ${g.subtitle} ${g.sku} ${g.category} ${g.specs.fabric} ${g.specs.gsm}`
          .toLowerCase()
          .includes(q)
      )
    : [];

  const currentPromo = PROMO_SLIDES[promoIdx] ?? PROMO_SLIDES[0];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* TIER 1: #020303 Obsidian Continuous Ticker Marquee */}
      <div className="h-8 bg-[#020303] text-[#fcfcfc] overflow-hidden flex items-center border-b border-white/10">
        <div className="animate-ticker font-mono text-[10px] tracking-[0.2em] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 pr-7 whitespace-nowrap">
              <span>SAINTV® × BMW M MOTORSPORT — AW26 COLLABORATION</span>
              <i className="live-red-dot" />
              <span>SHOWROOM CAPSULE QUATTRO (04 LIMITED EDITIONS)</span>
              <i className="live-red-dot" />
              <span>540GSM EGYPTIAN GIZA-86 HEAVYWEIGHT MILLING</span>
              <i className="live-red-dot" />
              <span>BOSTA 24–48H EXPRESS · INSTAPAY & CASH ON DELIVERY</span>
              <i className="live-red-dot" />
            </div>
          ))}
        </div>
      </div>

      {/* TIER 2: #d5d5d5 Concrete Promo Carousel Bar */}
      <div className="h-10 bg-[#d5d5d5] border-b border-black/[0.08] px-3 sm:px-8 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setPromoIdx((p) => (p - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)}
          className="w-6 h-6 rounded-full border border-black/20 hover:bg-[#020303] hover:text-white transition-colors flex items-center justify-center shrink-0"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center gap-3 min-w-0">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#030405] uppercase truncate">
            {currentPromo.text}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection(currentPromo.action)}
            className="hidden md:inline-block px-3 py-1 rounded-pill bg-[#020303] hover:bg-[#d21212] text-[#fcfcfc] font-sans text-[9.5px] font-bold tracking-[0.15em] uppercase transition-colors shrink-0"
          >
            {currentPromo.cta}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPromoIdx((p) => (p + 1) % PROMO_SLIDES.length)}
          className="w-6 h-6 rounded-full border border-black/20 hover:bg-[#020303] hover:text-white transition-colors flex items-center justify-center shrink-0"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* TIER 3: Frosted Concrete Header */}
      <header className="relative h-16 sm:h-[68px] bg-[#e0e0e0]/92 backdrop-blur-md border-b border-black/10">
        <div className="max-w-[1680px] h-full mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left Apparel Category Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-[11px] font-bold tracking-[0.13em] text-[#030405] uppercase whitespace-nowrap">
            <button
              type="button"
              onClick={() => scrollToSection('bmw-collab')}
              className="text-[#d21212] hover:opacity-80 transition-opacity"
            >
              QUATTRO <sup className="font-mono text-[9.5px] ml-0.5">04</sup>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('ALL')}
              className={`hover:text-[#d21212] transition-colors pb-0.5 ${
                activeCategory === 'ALL' ? 'border-b-[1.5px] border-[#030405]' : ''
              }`}
            >
              ALL DROP <sup className="font-mono text-[9.5px] text-[#d21212] ml-0.5">14</sup>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('OUTERWEAR')}
              className={`hover:text-[#d21212] transition-colors pb-0.5 ${
                activeCategory === 'OUTERWEAR' ? 'border-b-[1.5px] border-[#030405]' : ''
              }`}
            >
              OUTERWEAR <sup className="font-mono text-[9.5px] text-[#d21212] ml-0.5">04</sup>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('HOODIES')}
              className={`hover:text-[#d21212] transition-colors pb-0.5 ${
                activeCategory === 'HOODIES' ? 'border-b-[1.5px] border-[#030405]' : ''
              }`}
            >
              HOODIES <sup className="font-mono text-[9.5px] text-[#d21212] ml-0.5">02</sup>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('TEES & KNITS')}
              className={`hover:text-[#d21212] transition-colors pb-0.5 ${
                activeCategory === 'TEES & KNITS' ? 'border-b-[1.5px] border-[#030405]' : ''
              }`}
            >
              TEES & KNITS <sup className="font-mono text-[9.5px] text-[#d21212] ml-0.5">06</sup>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('BOTTOMS')}
              className={`hover:text-[#d21212] transition-colors pb-0.5 ${
                activeCategory === 'BOTTOMS' ? 'border-b-[1.5px] border-[#030405]' : ''
              }`}
            >
              BOTTOMS <sup className="font-mono text-[9.5px] text-[#d21212] ml-0.5">02</sup>
            </button>
          </nav>

          {/* Center Co-Branded Wordmark: SAINTV® ✦ BMW M */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 justify-self-start lg:justify-self-center"
            aria-label="SAINTV x BMW M Motorsport Home"
          >
            <span className="font-display font-black text-sm sm:text-lg tracking-[0.22em] text-[#030405]">
              SAINTV<sup className="text-[9px] font-sans ml-0.5">®</sup>
            </span>
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#d21212] transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110 shrink-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-center -skew-x-[22deg] overflow-hidden rounded-[1px]">
                <i className="w-1.5 h-3.5 bg-[#0066B1] block" />
                <i className="w-1.5 h-3.5 bg-[#003D78] block" />
                <i className="w-1.5 h-3.5 bg-[#E2001A] block" />
              </span>
              <span className="font-display font-black text-sm sm:text-lg tracking-[0.18em] text-[#030405]">
                BMW M
              </span>
            </span>
          </Link>

          {/* Right Pill Controls */}
          <div className="flex items-center justify-end gap-2">
            <Link
              to="/admin"
              className="hidden xl:inline-flex items-center px-3 py-1.5 rounded-pill border border-black/20 font-mono text-[10px] tracking-[0.14em] text-[#030405] hover:bg-[#020303] hover:text-white transition-colors whitespace-nowrap"
            >
              ORDERS · {orders.length}
            </Link>

            <button
              type="button"
              onClick={toggleCurrency}
              title="Switch currency between Egyptian Pounds (EGP) and US Dollars (USD)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill border border-black/25 bg-[#fcfcfc]/80 hover:bg-[#020303] hover:text-white font-mono text-[10px] font-bold tracking-[0.12em] text-[#030405] transition-colors whitespace-nowrap"
            >
              <span>{currency === 'EGP' ? 'EG · LE EGP' : 'INTL · $ USD'}</span>
              <span className="text-[#d21212]">⇄</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="w-9 h-9 rounded-pill border border-black/20 hover:bg-[#020303] hover:text-white transition-colors flex items-center justify-center text-[#030405]"
              aria-label="Search garments"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="px-4 py-2 pill-solid-dark text-[11px] whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>BAG [{capsuleBagCount}]</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-pill border border-black/20 flex items-center justify-center text-[#030405]"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Bavarian M / Crimson Live Scroll-Progress Hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none">
          <div
            className="h-full transition-all duration-150"
            style={{
              width: `${scrollPct}%`,
              background: 'linear-gradient(90deg, #0066B1 0%, #003D78 35%, #d21212 100%)',
            }}
          />
        </div>
      </header>

      {/* Instant Garment Search Popdown */}
      {searchOpen && (
        <div className="bg-[#ebebeb]/95 backdrop-blur-xl border-b border-black/10 px-4 py-4">
          <div className="max-w-[860px] mx-auto space-y-3">
            <div className="flex items-center bg-[#fcfcfc] border border-[#020303] rounded-pill px-5 py-2.5 gap-3">
              <Search className="w-4 h-4 text-[#5a5a5d]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH DROP (E.G. QUATTRO, E46 GTR, E30, F30, 540GSM HOODIE, CARGOS)..."
                className="flex-1 bg-transparent font-mono text-xs text-[#030405] placeholder:text-[#5a5a5d] focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchOpen(false);
                }}
                className="font-mono text-[10px] tracking-[0.15em] text-[#5a5a5d] hover:text-[#030405]"
              >
                ESC ×
              </button>
            </div>

            {searchResults.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto">
                {searchResults.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setInspectedGarment(g);
                      setSearchOpen(false);
                    }}
                    className="p-2.5 rounded-xl bg-[#fcfcfc] border border-black/10 hover:border-[#020303] flex items-center gap-3 text-left"
                  >
                    <img
                      src={g.image}
                      alt={g.name}
                      className="w-12 h-14 rounded-lg object-cover bg-[#d6d6d6] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-bold text-xs uppercase text-[#030405] truncate">
                        {g.name}
                      </div>
                      <div className="font-mono text-[10px] text-[#5a5a5d] truncate">
                        {g.isLimitedQuattro ? 'LIMITED QUATTRO · ' : ''}
                        {g.specs.gsm}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#d21212] shrink-0">
                      {formatPrice(g.priceEgp, g.priceUsd)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fcfcfc] border-b border-black/15 px-5 py-5 space-y-2.5">
          {[
            { label: '01 // SHOWROOM CAPSULE QUATTRO (04)', action: () => scrollToSection('bmw-collab') },
            { label: '02 // ALL AW26 DROP (14)', action: () => handleCategoryNav('ALL') },
            { label: '03 // OUTERWEAR & SETS (04)', action: () => handleCategoryNav('OUTERWEAR') },
            { label: '04 // 540GSM HOODIES & ZIPS (02)', action: () => handleCategoryNav('HOODIES') },
            { label: '05 // OVERSIZED TEES & KNITS (06)', action: () => handleCategoryNav('TEES & KNITS') },
            { label: '06 // WIDE CARGOS & SWEATPANTS (02)', action: () => handleCategoryNav('BOTTOMS') },
            { label: '07 // CAIRO FLAGSHIPS & BOSTA SHIPPING', action: () => scrollToSection('branches') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="block w-full text-left py-2 border-b border-black/10 font-display font-bold text-xs tracking-[0.12em] text-[#030405]"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-left py-2 font-mono text-xs tracking-[0.14em] text-[#d21212]"
          >
            08 // BOSTA & DROP FULFILLMENT DESK ({orders.length})
          </Link>
        </div>
      )}
    </div>
  );
};

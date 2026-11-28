import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Ruler, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CAPSULE_GARMENTS } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';
import { CapsuleGarment, CollectionFilter, GarmentSize } from '../types/atelier';

const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];
const CATEGORY_TABS: Array<{ id: CollectionFilter; label: string }> = [
  { id: 'ALL', label: 'ALL DROP' },
  { id: 'LIMITED', label: 'LIMITED QUATTRO' },
  { id: 'OUTERWEAR', label: 'OUTERWEAR' },
  { id: 'HOODIES', label: 'HOODIES' },
  { id: 'TEES & KNITS', label: 'TEES & KNITS' },
  { id: 'BOTTOMS', label: 'BOTTOMS' },
];

/**
 * Full 14-Piece SAINTV® × BMW M Fashion Collection Grid (#collection) + Split PDP & CM Size-Guide Modal
 */
export const CapsuleSection: React.FC = () => {
  const {
    formatPrice,
    activeCategory,
    setActiveCategory,
    inspectedGarment,
    setInspectedGarment,
    addGarmentToBag,
    wishlistIds,
    toggleWishlist,
  } = useAtelier();

  const [sizeFilter, setSizeFilter] = useState<'ALL' | GarmentSize>('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'bestsellers'>(
    'featured'
  );
  const [filterQuery, setFilterQuery] = useState('');
  const [cardColorIdx, setCardColorIdx] = useState<Record<string, number>>({});

  // PDP Modal State
  const [modalView, setModalView] = useState<'studio' | 'lookbook' | 'size-guide'>('studio');
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  useEffect(() => {
    if (inspectedGarment) {
      setModalView('studio');
      setSelectedSize('L');
      setSelectedColorIdx(0);
    }
  }, [inspectedGarment]);

  const countForTab = (tab: CollectionFilter) => {
    if (tab === 'ALL') return CAPSULE_GARMENTS.length;
    if (tab === 'LIMITED') return CAPSULE_GARMENTS.filter((g) => g.isLimitedQuattro).length;
    return CAPSULE_GARMENTS.filter((g) => g.category === tab).length;
  };

  const visibleGarments = CAPSULE_GARMENTS.filter((item) => {
    const catOk =
      activeCategory === 'ALL'
        ? true
        : activeCategory === 'LIMITED'
        ? Boolean(item.isLimitedQuattro)
        : item.category === activeCategory;
    const sizeOk =
      sizeFilter === 'ALL' ||
      item.sizeChart.some((s) => s.size === sizeFilter && s.inStock);
    const q = filterQuery.trim().toLowerCase();
    const qOk =
      !q ||
      `${item.name} ${item.subtitle} ${item.sku} ${item.specs.fabric} ${item.specs.gsm}`
        .toLowerCase()
        .includes(q);
    return catOk && sizeOk && qOk;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.priceEgp - b.priceEgp;
    if (sortBy === 'price-desc') return b.priceEgp - a.priceEgp;
    if (sortBy === 'bestsellers') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    return 0;
  });

  const getDiscountPct = (item: CapsuleGarment) => {
    if (!item.compareAtEgp || item.compareAtEgp <= item.priceEgp) return null;
    return Math.round(((item.compareAtEgp - item.priceEgp) / item.compareAtEgp) * 100);
  };

  return (
    <section
      id="collection"
      className="scroll-mt-28 py-20 sm:py-28 bg-[#e0e0e0] text-[#030405] border-b border-black/12"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Section Header + Category Pills */}
        <div className="pb-5 border-b border-black/12 flex flex-col xl:flex-row xl:items-end justify-between gap-5">
          <div>
            <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#d21212] uppercase mb-1.5">
              AW26 CAPSULE COLLECTION // CAIRO × MUNICH
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-[0.02em]">
              GARMENT ARCHIVE{' '}
              <sup className="font-mono text-base text-[#d21212] ml-1">
                {String(visibleGarments.length).padStart(2, '0')}
              </sup>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              const isLtd = tab.id === 'LIMITED';
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-pill font-sans text-[10.5px] font-bold tracking-[0.13em] uppercase border transition-all inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#020303] text-[#fcfcfc] border-[#020303]'
                      : isLtd
                      ? 'border-[#d21212]/40 bg-[#d21212]/[0.06] text-[#d21212] hover:bg-[#d21212] hover:text-white'
                      : 'border-black/22 text-[#030405] hover:bg-[#020303] hover:text-white'
                  }`}
                >
                  {isLtd && <Sparkles className="w-3 h-3" />}
                  <span>{tab.label}</span>
                  <span className="font-mono opacity-75">({countForTab(tab.id)})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VEGA Egypt Inspired Filter & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#d6d6d6]/75 border border-black/[0.08] rounded-[16px] p-3.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#5a5a5d] uppercase mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>IN-STOCK SIZE:</span>
            </span>
            <button
              type="button"
              onClick={() => setSizeFilter('ALL')}
              className={`px-3 py-1 rounded-pill font-mono text-[10px] font-bold uppercase border transition-colors ${
                sizeFilter === 'ALL'
                  ? 'bg-[#020303] text-white border-[#020303]'
                  : 'bg-[#fcfcfc] text-[#030405] border-black/15'
              }`}
            >
              ALL
            </button>
            {ALL_SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSizeFilter(sz)}
                className={`w-8 h-7 rounded-pill font-mono text-[10px] font-bold uppercase border transition-colors ${
                  sizeFilter === sz
                    ? 'bg-[#020303] text-white border-[#020303]'
                    : 'bg-[#fcfcfc] text-[#030405] border-black/15 hover:border-[#020303]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-[#fcfcfc] border border-black/15">
              <Search className="w-3.5 h-3.5 text-[#5a5a5d]" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter fabric, GSM, model..."
                className="bg-transparent font-mono text-[11px] text-[#030405] placeholder:text-[#5a5a5d] focus:outline-none w-36 sm:w-44"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort garments"
              className="px-4 py-1.5 rounded-pill bg-[#fcfcfc] border border-black/15 font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#030405] uppercase focus:outline-none cursor-pointer"
            >
              <option value="featured">SORT: FEATURED DROP</option>
              <option value="bestsellers">SORT: BEST SELLERS</option>
              <option value="price-asc">PRICE: LOW → HIGH</option>
              <option value="price-desc">PRICE: HIGH → LOW</option>
            </select>
          </div>
        </div>

        {/* 4-Column SAINTV × VEGA Concrete Apparel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9">
          {visibleGarments.map((item, idx) => {
            const discountPct = getDiscountPct(item);
            const wished = wishlistIds.includes(item.id);
            const chosenColorIdx = cardColorIdx[item.id] ?? 0;
            const chosenColorName = item.colorways[chosenColorIdx]?.name;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                className="group flex flex-col"
              >
                <div
                  className={`relative aspect-[4/5] rounded-[14px] border overflow-hidden p-3 flex flex-col justify-between transition-shadow duration-300 group-hover:shadow-xl ${
                    item.isLimitedQuattro
                      ? 'bg-[#1a1c20] border-black/20'
                      : 'bg-[#d6d6d6] border-black/[0.08]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setInspectedGarment(item)}
                    className="absolute inset-0 w-full h-full text-left"
                    aria-label={`Inspect ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>

                  {/* Top Row: Stacked Pills + Wishlist Heart */}
                  <div className="relative z-10 flex items-start justify-between gap-2 pointer-events-none">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.isLimitedQuattro ? (
                        <span className="px-2.5 py-1 rounded-pill bg-[#d21212] text-white font-mono text-[8.5px] font-bold tracking-[0.14em] uppercase">
                          {item.quattroEdition ?? 'LIMITED QUATTRO'}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-pill bg-[#020303] text-[#fcfcfc] font-mono text-[8.5px] tracking-[0.14em] uppercase">
                          {item.specs.gsm.split(' ').slice(0, 2).join(' ')}
                        </span>
                      )}

                      {discountPct && !item.isLimitedQuattro && (
                        <span className="px-2.5 py-1 rounded-pill bg-[#d21212] text-white font-mono text-[8.5px] font-bold tracking-[0.12em] uppercase">
                          -{discountPct}% DROP
                        </span>
                      )}

                      {item.stockLeft <= 3 && (
                        <span className="px-2.5 py-1 rounded-pill bg-[#fcfcfc]/95 text-[#030405] border border-black/15 font-mono text-[8.5px] font-bold tracking-[0.12em] uppercase">
                          ONLY {item.stockLeft} LEFT
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label="Save to wishlist"
                      className={`pointer-events-auto w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                        wished
                          ? 'bg-[#d21212] border-[#d21212] text-white'
                          : 'bg-[#fcfcfc]/90 border-black/15 text-[#030405] hover:bg-[#020303] hover:text-white'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Sliding XS / S / M / L / XL Quick-Add Pill Bar */}
                  <div className="relative z-10 translate-y-2 opacity-95 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300 bg-[#fcfcfc]/95 backdrop-blur-md rounded-pill px-3 py-1.5 shadow-lg flex items-center justify-between gap-1.5">
                    <span className="font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#030405] uppercase pl-1">
                      ADD:
                    </span>
                    <div className="flex items-center gap-1">
                      {ALL_SIZES.map((sz) => {
                        const sizeSpec = item.sizeChart.find((s) => s.size === sz);
                        const inStock = sizeSpec ? sizeSpec.inStock : true;
                        return (
                          <button
                            key={sz}
                            type="button"
                            disabled={!inStock}
                            onClick={() => addGarmentToBag(item.id, sz, chosenColorName)}
                            className={`w-[26px] h-[26px] rounded-full border font-mono text-[9.5px] font-bold transition-colors ${
                              inStock
                                ? 'border-black/20 hover:bg-[#020303] hover:text-white text-[#030405]'
                                : 'border-black/10 text-black/30 line-through cursor-not-allowed'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Product Card Info Footer */}
                <div className="pt-3.5 text-center space-y-1">
                  <div className="font-mono text-[9.5px] tracking-[0.15em] text-[#5a5a5d] uppercase">
                    {item.mInspirationTag}
                  </div>

                  <button
                    type="button"
                    onClick={() => setInspectedGarment(item)}
                    className="font-sans font-bold text-xs tracking-[0.07em] uppercase text-[#030405] hover:text-[#d21212] transition-colors block mx-auto"
                  >
                    {item.name}
                  </button>

                  <div className="font-mono text-xs flex items-center justify-center gap-2 pt-0.5">
                    <span className="font-bold text-[#d21212]">
                      {formatPrice(item.priceEgp, item.priceUsd)}
                    </span>
                    {item.compareAtEgp && (
                      <span className="line-through text-[#5a5a5d] text-[11px]">
                        {formatPrice(item.compareAtEgp, item.compareAtUsd)}
                      </span>
                    )}
                  </div>

                  <div className="pt-1.5 flex items-center justify-center gap-2">
                    {item.colorways.map((cw, idx2) => (
                      <button
                        key={cw.name}
                        type="button"
                        title={cw.name}
                        onClick={() =>
                          setCardColorIdx((prev) => ({ ...prev, [item.id]: idx2 }))
                        }
                        className={`w-3.5 h-3.5 rounded-full transition-transform ${
                          chosenColorIdx === idx2
                            ? 'swatch-halo-concrete scale-110'
                            : 'border border-black/20'
                        }`}
                        style={{ backgroundColor: cw.hex }}
                        aria-label={cw.name}
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* SIGNATURE #fcfcfc ROUNDED-20PX SPLIT GARMENT PDP & CM SIZE-GUIDE MODAL */}
      {inspectedGarment && (
        <div
          onClick={() => setInspectedGarment(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#020303]/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1000px] rounded-[20px] bg-[#fcfcfc] text-[#030405] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[92vh] overflow-y-auto"
          >
            {/* Left 50%: Studio Photo / Campaign Shot / Boxy Streetwear CM Size Table */}
            <div
              className={`relative min-h-[360px] sm:min-h-[520px] flex flex-col justify-between p-5 ${
                inspectedGarment.isLimitedQuattro ? 'bg-[#1a1c20]' : 'bg-[#d6d6d6]'
              }`}
            >
              {modalView === 'size-guide' ? (
                <div className="my-auto bg-[#fcfcfc] rounded-[16px] p-5 border border-black/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] text-[#d21212] uppercase">
                        SAINTV® BOXY CUT SPEC
                      </div>
                      <h4 className="font-display font-black text-base uppercase">
                        GARMENT MEASUREMENTS (CM)
                      </h4>
                    </div>
                    <Ruler className="w-4 h-4 text-[#5a5a5d]" />
                  </div>

                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-black/10 text-[#5a5a5d] text-[10px]">
                        <th className="py-2">SIZE</th>
                        <th className="py-2">
                          {inspectedGarment.category === 'BOTTOMS' ? 'WAIST' : 'HALF CHEST'}
                        </th>
                        <th className="py-2">LENGTH</th>
                        <th className="py-2">
                          {inspectedGarment.category === 'BOTTOMS' ? 'THIGH' : 'SHOULDER'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {inspectedGarment.sizeChart.map((row) => (
                        <tr
                          key={row.size}
                          className={
                            selectedSize === row.size ? 'bg-[#020303] text-white font-bold' : ''
                          }
                        >
                          <td className="py-2.5 pl-2">{row.size}</td>
                          <td className="py-2.5">{row.chestCm} cm</td>
                          <td className="py-2.5">{row.lengthCm} cm</td>
                          <td className="py-2.5">{row.shoulderCm} cm</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="font-mono text-[10px] text-[#5a5a5d] leading-relaxed">
                    Model is 183cm / 76kg wearing size <strong>L</strong> for signature SAINTV × VEGA relaxed boxy drape. Take your normal size for an oversized fit.
                  </p>
                </div>
              ) : (
                <img
                  src={
                    modalView === 'studio' ? inspectedGarment.image : inspectedGarment.altImage
                  }
                  alt={inspectedGarment.name}
                  className={`absolute inset-0 w-full h-full ${
                    inspectedGarment.isLimitedQuattro && modalView === 'studio'
                      ? 'object-contain p-3'
                      : 'object-cover object-center'
                  }`}
                />
              )}

              <div className="relative z-10 mt-auto inline-flex items-center p-1 rounded-pill bg-[#020303]/90 text-[#fcfcfc] self-start">
                <button
                  type="button"
                  onClick={() => setModalView('studio')}
                  className={`px-3.5 py-1.5 rounded-pill font-sans text-[10px] font-bold tracking-[0.14em] uppercase ${
                    modalView === 'studio' ? 'bg-[#fcfcfc] text-[#020303]' : 'text-zinc-300'
                  }`}
                >
                  STUDIO 2K
                </button>
                <button
                  type="button"
                  onClick={() => setModalView('lookbook')}
                  className={`px-3.5 py-1.5 rounded-pill font-sans text-[10px] font-bold tracking-[0.14em] uppercase ${
                    modalView === 'lookbook' ? 'bg-[#fcfcfc] text-[#020303]' : 'text-zinc-300'
                  }`}
                >
                  CAMPAIGN LOOK
                </button>
                <button
                  type="button"
                  onClick={() => setModalView('size-guide')}
                  className={`px-3.5 py-1.5 rounded-pill font-sans text-[10px] font-bold tracking-[0.14em] uppercase ${
                    modalView === 'size-guide' ? 'bg-[#fcfcfc] text-[#020303]' : 'text-zinc-300'
                  }`}
                >
                  SIZE CHART (CM)
                </button>
              </div>
            </div>

            {/* Right 50%: Garment Spec Sheet, Fit Meter & Add-to-Bag CTA */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5 relative">
              <button
                type="button"
                onClick={() => setInspectedGarment(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#020303] hover:bg-[#d21212] text-white flex items-center justify-center transition-colors"
                aria-label="Close garment inspector"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4 pr-10">
                <div className="font-mono text-[10.5px] tracking-[0.16em] text-[#5a5a5d] uppercase">
                  SAINTV® × BMW M · {inspectedGarment.sku} · {inspectedGarment.mInspirationTag}
                </div>

                <h3 className="font-display font-black text-2xl uppercase leading-[1.03]">
                  {inspectedGarment.name}
                </h3>

                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-pill bg-[#c86800]/10 text-[#b44700] font-mono text-[10.5px] font-bold uppercase">
                  ✦ {inspectedGarment.quattroEdition ?? 'LIMITED DROP'} · Only{' '}
                  {inspectedGarment.stockLeft} left in {selectedSize}
                </div>

                <div className="font-mono flex items-baseline gap-3">
                  <span className="font-bold text-xl text-[#d21212]">
                    {formatPrice(inspectedGarment.priceEgp, inspectedGarment.priceUsd)}
                  </span>
                  {inspectedGarment.compareAtEgp && (
                    <span className="line-through text-sm text-[#5a5a5d]">
                      {formatPrice(inspectedGarment.compareAtEgp, inspectedGarment.compareAtUsd)}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#5a5a5d] leading-relaxed">
                  {inspectedGarment.description}
                </p>

                {/* Colorway Selector */}
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase">
                  <span className="text-[#5a5a5d]">COLORWAY:</span>
                  {inspectedGarment.colorways.map((cw, idx) => (
                    <button
                      key={cw.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`w-4 h-4 rounded-full ${
                        selectedColorIdx === idx ? 'swatch-halo-light' : 'border border-black/20'
                      }`}
                      style={{ backgroundColor: cw.hex }}
                      aria-label={cw.name}
                    />
                  ))}
                  <strong className="text-[#030405]">
                    {inspectedGarment.colorways[selectedColorIdx]?.name}
                  </strong>
                </div>

                {/* 2x2 #f5f5f5 Textile & Milling Spec Grid */}
                <dl className="grid grid-cols-2 gap-3.5 p-4 rounded-[12px] bg-[#f5f5f5]">
                  <div>
                    <dt className="font-mono text-[9.5px] text-[#5a5a5d] uppercase">TEXTILE</dt>
                    <dd className="font-sans font-bold text-xs text-[#030405] mt-0.5">
                      {inspectedGarment.specs.fabric}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] text-[#5a5a5d] uppercase">WEIGHT / GSM</dt>
                    <dd className="font-sans font-bold text-xs text-[#030405] mt-0.5">
                      {inspectedGarment.specs.gsm}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] text-[#5a5a5d] uppercase">FINISH</dt>
                    <dd className="font-sans font-bold text-xs text-[#030405] mt-0.5">
                      {inspectedGarment.specs.wash}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] text-[#5a5a5d] uppercase">SILHOUETTE</dt>
                    <dd className="font-sans font-bold text-xs text-[#030405] mt-0.5">
                      {inspectedGarment.specs.silhouette}
                    </dd>
                  </div>
                </dl>

                {/* Size Selector Pills */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase">
                      SELECT SIZE
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setModalView(modalView === 'size-guide' ? 'studio' : 'size-guide')
                      }
                      className="font-mono text-[10px] underline text-[#5a5a5d] hover:text-[#030405]"
                    >
                      {modalView === 'size-guide' ? 'BACK TO PHOTO' : 'VIEW CM SIZE GUIDE'}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    {ALL_SIZES.map((sz) => {
                      const sizeSpec = inspectedGarment.sizeChart.find((s) => s.size === sz);
                      const inStock = sizeSpec ? sizeSpec.inStock : true;
                      return (
                        <button
                          key={sz}
                          type="button"
                          disabled={!inStock}
                          onClick={() => setSelectedSize(sz)}
                          className={`w-11 h-9 rounded-pill font-sans text-xs font-bold border transition-all ${
                            !inStock
                              ? 'opacity-35 line-through border-black/15 cursor-not-allowed'
                              : selectedSize === sz
                              ? 'bg-[#020303] text-white border-[#020303]'
                              : 'bg-white text-[#030405] border-black/20 hover:border-[#020303]'
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5-Segment Fit Meter */}
                <div className="p-3.5 rounded-[12px] bg-[#f3f3f3] space-y-2">
                  <div className="flex items-center justify-between font-mono text-[9.5px] font-bold uppercase">
                    <span>SLIM</span>
                    <span>TRUE / BOXY CUT</span>
                    <span>OVERSIZED</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 items-center">
                    {[1, 2, 3, 4, 5].map((seg) => (
                      <span
                        key={seg}
                        className={`rounded-pill ${
                          seg === inspectedGarment.fitIndex ||
                          seg === inspectedGarment.fitIndex - 1
                            ? 'h-[7px] bg-[#020303]'
                            : 'h-[5px] bg-black/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    addGarmentToBag(
                      inspectedGarment.id,
                      selectedSize,
                      inspectedGarment.colorways[selectedColorIdx]?.name
                    );
                    setInspectedGarment(null);
                  }}
                  className="w-full py-4 pill-solid-dark text-xs"
                >
                  ADD TO BAG ({selectedSize}) —{' '}
                  {formatPrice(inspectedGarment.priceEgp, inspectedGarment.priceUsd)}
                </button>

                <div className="pt-3 border-t border-black/10 grid grid-cols-3 text-center font-mono text-[9px] text-[#5a5a5d] uppercase">
                  <span>BOSTA 24–48H EGYPT</span>
                  <span>INSTAPAY & COD</span>
                  <span>14-DAY SIZE SWAP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

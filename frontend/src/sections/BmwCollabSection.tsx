import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Plus, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CAPSULE_GARMENTS } from '../data/capsule';
import { useAtelier } from '../context/AtelierContext';
import { audioEngine } from '../lib/audioEngine';
import { GarmentSize } from '../types/atelier';

const QUATTRO_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];

/**
 * SAINTV® × BMW M Rotating Showroom & "SHOWROOM CAPSULE QUATTRO" Showcase (#bmw-collab):
 * - Top Stage: 360° Rotating BMW M3 GTR Showroom Video + Active Quattro Edition Spotlight Inspector
 * - Bottom Stage: 4-Column "SHOWROOM CAPSULE QUATTRO" Gallery displaying all 4 Limited Edition 2K pieces
 */
export const BmwCollabSection: React.FC = () => {
  const { formatPrice, setInspectedGarment, addGarmentToBag, jumpToCollectionCategory } =
    useAtelier();

  const showroomVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeQuattroIdx, setActiveQuattroIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');

  const quattroPieces = CAPSULE_GARMENTS.filter((g) => g.isLimitedQuattro);
  const activePiece = quattroPieces[activeQuattroIdx] ?? quattroPieces[0];

  const toggleMute = () => {
    audioEngine.playUiClick(760);
    const next = !isMuted;
    setIsMuted(next);
    if (showroomVideoRef.current) {
      showroomVideoRef.current.muted = next;
    }
  };

  const togglePlay = () => {
    audioEngine.playUiClick(700);
    if (!showroomVideoRef.current) return;
    if (showroomVideoRef.current.paused) {
      showroomVideoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      showroomVideoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="bmw-collab"
      className="scroll-mt-28 py-20 sm:py-28 bg-[#020303] text-[#fcfcfc] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Top Collaboration Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#ef3333] uppercase">
              <span className="inline-flex items-center -skew-x-[22deg] overflow-hidden">
                <i className="w-1.5 h-3.5 bg-[#0066B1] block" />
                <i className="w-1.5 h-3.5 bg-[#003D78] block" />
                <i className="w-1.5 h-3.5 bg-[#E2001A] block" />
              </span>
              <span>OFFICIAL COLLABORATION SHOWROOM // SAINTV® × BMW M MOTORSPORT</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-[0.02em] leading-[0.96]">
              SHOWROOM CAPSULE QUATTRO
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-mono text-xs text-zinc-400 max-w-md leading-relaxed uppercase">
              Four numbered collector releases unveiled alongside the 360° E46 M3 GTR showroom vault — hand-distressed motorsport jerseys & Bavarian tri-stripe wide cargo sets.
            </p>
            <button
              type="button"
              onClick={() => jumpToCollectionCategory('LIMITED')}
              className="px-5 py-3 pill-outline-paper text-[10.5px] shrink-0 self-start sm:self-auto"
            >
              FILTER QUATTRO (04) ↓
            </button>
          </div>
        </motion.div>

        {/* STAGE 1: 12-Column 360° Showroom Video + Active Quattro Edition Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: 1080p Rotating BMW M3 GTR Showroom Video */}
          <div className="lg:col-span-7 rounded-[22px] overflow-hidden bg-[#0a0b0d] border border-white/15 relative min-h-[360px] sm:min-h-[500px] flex flex-col justify-between p-5 sm:p-7">
            <video
              ref={showroomVideoRef}
              src="/media/bmw-showroom.mp4"
              poster="/showroom/bmw-m3-e46-gtr.jpg"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(2,3,3,0.46) 0%, rgba(2,3,3,0.06) 46%, rgba(2,3,3,0.88) 100%)',
              }}
            />

            {/* Top Floating Showroom Controls */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-[#020303]/85 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.16em] uppercase">
                <i className="live-red-dot" />
                <span>360° BMW M SHOWROOM // E46 GTR VAULT</span>
              </div>

              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="px-3.5 py-1.5 rounded-pill bg-[#020303]/85 backdrop-blur-md border border-white/20 hover:border-white/50 font-mono text-[10px] tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#ef3333]" />
                  )}
                  <span>{isMuted ? 'AUDIO' : 'LIVE'}</span>
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause showroom video' : 'Play showroom video'}
                  className="w-8 h-8 rounded-full bg-[#020303]/85 backdrop-blur-md border border-white/20 hover:border-white/50 flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Bottom Showroom Brushed Chrome Accent Rail */}
            <div className="relative z-10 space-y-3 pt-28">
              <div className="metallic-rail w-full opacity-90" />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-[10.5px] tracking-[0.15em] uppercase">
                <span className="text-white font-bold">
                  P60B40 V8 HOMOLOGATION ARCHIVE · MUNICH × CAIRO ATELIER
                </span>
                <span className="text-zinc-300">
                  QUATTRO LIMITED CAPSULE · 04 COLLECTOR PIECES
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Active Quattro Piece Interactive Spotlight */}
          {activePiece && (
            <div className="lg:col-span-5 rounded-[22px] bg-[#121416] border border-white/15 p-5 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-[#d21212] text-white font-mono text-[10px] font-bold tracking-[0.15em] uppercase">
                    <Sparkles className="w-3 h-3" />
                    <span>{activePiece.quattroEdition ?? 'LIMITED QUATTRO'}</span>
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                    ONLY {activePiece.stockLeft} UNITS REMAINING
                  </span>
                </div>

                {/* High-Res 2K Quattro Preview Image */}
                <button
                  type="button"
                  onClick={() => setInspectedGarment(activePiece)}
                  className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#1a1c20] border border-white/10 group block text-left"
                >
                  <img
                    src={activePiece.image}
                    alt={activePiece.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-pill bg-[#020303]/85 backdrop-blur-md border border-white/20 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase inline-flex items-center gap-1">
                    <span>OPEN 2K INSPECTOR</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>

                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                    {activePiece.sku} · {activePiece.specs.gsm}
                  </div>
                  <h3 className="font-display font-black text-xl sm:text-2xl uppercase leading-tight text-white">
                    {activePiece.name}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                    {activePiece.description}
                  </p>
                </div>
              </div>

              {/* Price + Inline XS-XL Selector + Add CTA */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-mono flex items-baseline gap-2.5">
                    <span className="text-lg sm:text-xl font-bold text-[#ef3333]">
                      {formatPrice(activePiece.priceEgp, activePiece.priceUsd)}
                    </span>
                    {activePiece.compareAtEgp && (
                      <span className="text-xs line-through text-zinc-500">
                        {formatPrice(activePiece.compareAtEgp, activePiece.compareAtUsd)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {QUATTRO_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`w-8 h-8 rounded-full font-mono text-[10px] font-bold border transition-all ${
                          selectedSize === sz
                            ? 'bg-[#fcfcfc] text-[#020303] border-[#fcfcfc]'
                            : 'border-white/20 text-zinc-300 hover:border-white'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => addGarmentToBag(activePiece.id, selectedSize)}
                    className="py-3.5 px-5 pill-solid-white text-[11px]"
                  >
                    ADD QUATTRO ({selectedSize}) TO BAG
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedGarment(activePiece)}
                    className="py-3.5 px-5 pill-outline-paper text-[11px]"
                  >
                    SIZE CHART & SPEC
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* STAGE 2: 4-Column "SHOWROOM CAPSULE QUATTRO" Collector Strip */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10.5px] tracking-[0.18em] uppercase">
            <span className="text-zinc-300 font-bold">
              SHOWROOM CAPSULE QUATTRO // SELECT EDITION (01 – 04)
            </span>
            <span className="text-[#ef3333]">LIMITED SERIALIZED RUN</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quattroPieces.map((piece, idx) => {
              const isSelected = idx === activeQuattroIdx;
              return (
                <div
                  key={piece.id}
                  onMouseEnter={() => setActiveQuattroIdx(idx)}
                  className={`rounded-[16px] p-3 transition-all duration-300 border flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#fcfcfc] text-[#030405] border-[#fcfcfc] -translate-y-1 shadow-2xl'
                      : 'bg-[#121416] text-[#fcfcfc] border-white/12 hover:border-white/35'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playUiClick(720 + idx * 30);
                        setActiveQuattroIdx(idx);
                        setInspectedGarment(piece);
                      }}
                      className="relative w-full aspect-[16/10] rounded-[11px] overflow-hidden bg-[#1a1c20] block text-left group"
                    >
                      <img
                        src={piece.image}
                        alt={piece.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-pill bg-[#020303]/90 text-white font-mono text-[8.5px] tracking-[0.14em] uppercase">
                        0{idx + 1} / 04
                      </span>
                      <span className="absolute top-2 right-2 px-2.5 py-0.5 rounded-pill bg-[#d21212] text-white font-mono text-[8.5px] font-bold uppercase">
                        {piece.stockLeft} LEFT
                      </span>
                    </button>

                    <div className="pt-3 px-0.5 space-y-1">
                      <div
                        className={`font-mono text-[9px] tracking-[0.15em] uppercase ${
                          isSelected ? 'text-[#5a5a5d]' : 'text-zinc-400'
                        }`}
                      >
                        {piece.subtitle}
                      </div>
                      <button
                        type="button"
                        onClick={() => setInspectedGarment(piece)}
                        className="font-sans font-bold text-xs uppercase tracking-[0.05em] text-left line-clamp-1 hover:text-[#d21212] transition-colors"
                      >
                        {piece.name}
                      </button>
                    </div>
                  </div>

                  <div
                    className={`mt-3 pt-2.5 border-t flex items-center justify-between ${
                      isSelected ? 'border-black/10' : 'border-white/10'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-[#d21212]' : 'text-[#ef3333]'
                      }`}
                    >
                      {formatPrice(piece.priceEgp, piece.priceUsd)}
                    </span>

                    <button
                      type="button"
                      onClick={() => addGarmentToBag(piece.id, selectedSize)}
                      className={`px-3 py-1.5 rounded-pill font-mono text-[9.5px] font-bold uppercase inline-flex items-center gap-1 transition-colors ${
                        isSelected
                          ? 'bg-[#020303] text-white hover:bg-[#d21212]'
                          : 'bg-white/10 text-white hover:bg-[#fcfcfc] hover:text-[#020303]'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                      <span>ADD {selectedSize}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

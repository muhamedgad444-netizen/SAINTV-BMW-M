import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { GarmentCategory } from '../types/atelier';

/**
 * SAINTV® × BMW M Rounded-Top Obsidian Fashion Manifesto Footer
 */
export const Footer: React.FC = () => {
  const { jumpToCollectionCategory, setBagOpen } = useAtelier();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  const categories: Array<{ label: string; cat: 'ALL' | 'LIMITED' | GarmentCategory }> = [
    { label: 'Showroom Capsule Quattro (04)', cat: 'LIMITED' },
    { label: 'All AW26 Capsule Drop (14)', cat: 'ALL' },
    { label: 'Outerwear & Calfskin Leather (04)', cat: 'OUTERWEAR' },
    { label: '540gsm Giza-86 Hoodies & Zips (02)', cat: 'HOODIES' },
    { label: '320gsm Tees & Jacquard Knits (06)', cat: 'TEES & KNITS' },
    { label: 'Wide Paddock Cargos & Sweatpants (02)', cat: 'BOTTOMS' },
  ];

  return (
    <div className="bg-[#e0e0e0] pt-4">
      <footer className="bg-[#020303] text-[#fcfcfc] rounded-t-[26px] sm:rounded-t-[38px] px-4 sm:px-8 pt-16 sm:pt-24 pb-12">
        <div className="max-w-[1680px] mx-auto space-y-14">
          {/* Top Manifesto Statement + Rotating 4-Point Compass-Star */}
          <div className="pb-14 border-b border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="font-mono text-xs tracking-[0.22em] text-[#ef3333] uppercase">
                SAINTV® × BMW M MOTORSPORT // CAIRO × MUNICH CAPSULE
              </div>
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-[0.02em] leading-[1.02]">
                CRAFTED FOR THE BOLD. HEAVYWEIGHT STREETWEAR ENGINEERED WITH MOTORSPORT PRECISION.
              </h2>
            </div>

            <svg
              viewBox="0 0 24 24"
              className="w-16 h-16 sm:w-24 sm:h-24 text-[#d21212] hover:rotate-90 transition-transform duration-700 shrink-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          </div>

          {/* 3-Column Fashion Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Column 1: Early Drop SMS / Email List */}
            <div className="space-y-4">
              <div className="font-mono text-xs tracking-[0.18em] text-zinc-300 uppercase">
                EARLY DROP ACCESS (CAIRO & GLOBAL)
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Unlock private password access 2 hours before public SAINTV® drops and restocks in New Cairo & Sheikh Zayed.
              </p>

              {joined ? (
                <div className="font-mono text-xs text-[#4ade80]">
                  ✦ REGISTERED FOR SAINTV® × BMW M DROP ALERTS.
                </div>
              ) : (
                <form onSubmit={handleJoin} className="flex items-center gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 px-4 py-2.5 rounded-pill bg-white/[0.08] border border-white/25 font-mono text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 pill-solid-white text-[11px] shrink-0"
                  >
                    JOIN
                  </button>
                </form>
              )}
            </div>

            {/* Column 2: Shop Categories */}
            <div className="space-y-3">
              <div className="font-mono text-xs tracking-[0.18em] text-zinc-300 uppercase">
                SHOP COLLECTIONS
              </div>
              <ul className="space-y-2 font-mono text-xs text-zinc-400">
                {categories.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => jumpToCollectionCategory(item.cat)}
                      className="group inline-flex items-center gap-1.5 hover:text-white transition-colors uppercase"
                    >
                      <span>{item.label}</span>
                      <span className="transition-transform group-hover:translate-x-1">↗</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Client Care, Bosta Shipping & Flagships */}
            <div className="space-y-3">
              <div className="font-mono text-xs tracking-[0.18em] text-zinc-300 uppercase">
                CLIENT CARE & FLAGSHIPS
              </div>
              <ul className="space-y-2 font-mono text-xs text-zinc-400 uppercase">
                <li>
                  <a
                    href="#bmw-collab"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>BMW M3 GTR Showroom Collab</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#branches"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>New Cairo & Sheikh Zayed Stores</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setBagOpen(true)}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors uppercase"
                  >
                    <span>Shopping Bag & Bosta Status</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </button>
                </li>
                <li>
                  <Link
                    to="/admin"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>Order & Bosta Dispatch Desk</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Hairline Bar */}
          <div className="pt-8 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10.5px] tracking-[0.16em] text-zinc-500 uppercase">
            <span>© 2026 SAINTV® ✦ BMW M COLLABORATION · NEW CAIRO · SHEIKH ZAYED · MUNICH</span>
            <span>BOSTA EXPRESS · INSTAPAY · CASH ON DELIVERY</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

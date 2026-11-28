import React from 'react';
import { MapPin, ShieldCheck, Truck } from 'lucide-react';
import { EGYPT_BRANCHES } from '../data/capsule';

const TEXTILE_PILLARS = [
  {
    code: 'SPEC 01 // EGYPTIAN MILLING',
    title: '540GSM GIZA-86 CONCRETE FLEECE',
    body: 'Custom-knitted in Egypt from extra-long-staple Giza-86 organic cotton, enzyme-tumbled and mineral-dyed to replicate raw brutalist concrete.',
    img: '/capsule/collab-hoodie-concrete.jpg',
  },
  {
    code: 'SPEC 02 // MOTORSPORT ARMOR',
    title: '1.4MM DRUM-DYED G82 CALFSKIN',
    body: 'Supple matte-finished full-grain leather engineered with articulated driving shoulder gussets and concealed Bavarian tri-color collar piping.',
    img: '/capsule/collab-leather-jacket.jpg',
  },
  {
    code: 'SPEC 03 // JACQUARD TELEMETRY',
    title: 'NORDSCHLEIFE CONTOUR KNITWEAR',
    body: '5-gauge brushed cotton-merino knitwear mapping Nürburgring elevation lines into tactile tonal streetwear silhouettes.',
    img: '/capsule/collab-knit-sweater.jpg',
  },
];

/**
 * SAINTV × BMW M Textile Engineering & Cairo Flagship Retail / Bosta Dispatch Section (#branches)
 */
export const BranchesSection: React.FC = () => {
  return (
    <section
      id="branches"
      className="scroll-mt-28 py-20 sm:py-28 bg-[#e0e0e0] text-[#030405]"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 space-y-16">
        {/* Part 1: 3-Column Textile & Craftsmanship Matrix */}
        <div className="space-y-6">
          <div className="border-b border-black/12 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#d21212] uppercase mb-1">
                ATELIER TEXTILE LAB // MATERIAL SPECIFICATION
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-[0.02em]">
                HEAVYWEIGHT CRAFTSMANSHIP
              </h2>
            </div>
            <span className="font-mono text-xs text-[#5a5a5d] uppercase">
              SPUN IN EGYPT · CO-DESIGNED WITH MUNICH
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEXTILE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-[18px] bg-[#fcfcfc] border border-black/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/11] bg-[#d6d6d6] overflow-hidden">
                  <img
                    src={pillar.img}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#d21212] uppercase">
                    {pillar.code}
                  </div>
                  <h3 className="font-display font-black text-lg uppercase">{pillar.title}</h3>
                  <p className="text-xs text-[#5a5a5d] leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: VEGA Egypt Inspired Local Flagships & Bosta Courier Network */}
        <div className="rounded-[22px] bg-[#fcfcfc] border border-black/12 p-6 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-black/10 pb-6">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#d21212] uppercase mb-1">
                EGYPT FLAGSHIPS & NATIONWIDE LOGISTICS
              </div>
              <h3 className="font-display font-black text-2xl sm:text-4xl uppercase tracking-[0.02em]">
                NEW CAIRO · SHEIKH ZAYED · BOSTA 24–48H
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
              <span className="px-3.5 py-1.5 rounded-pill bg-[#020303] text-white font-bold inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#ef3333]" />
                <span>BOSTA EXPRESS PARTNER</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-pill bg-[#f2f2f2] text-[#030405] border border-black/10 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#166534]" />
                <span>INSTAPAY & COD ACCEPTED</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EGYPT_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="p-6 rounded-[16px] bg-[#f5f5f5] border border-black/[0.07] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#d21212] font-bold uppercase">
                    <span>{branch.district}</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-display font-black text-lg uppercase text-[#030405]">
                    {branch.venue}
                  </h4>
                  <p className="text-xs text-[#5a5a5d] leading-relaxed">{branch.services}</p>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between font-mono text-[10px] text-[#030405] uppercase">
                  <span className="font-bold">{branch.hours}</span>
                  <span className="text-[#5a5a5d]">{branch.coordinates}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

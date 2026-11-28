import React, { useRef, useState } from 'react';
import { ArrowDown, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useAtelier } from '../context/AtelierContext';
import { audioEngine } from '../lib/audioEngine';

/**
 * Full-Bleed 100% Widescreen Cinema Hero (VEGA Egypt Full-Bleed Hero × SAINTV Obsidian Pill System)
 */
export const HeroSection: React.FC = () => {
  const { jumpToCollectionCategory } = useAtelier();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleToggleMute = () => {
    audioEngine.playUiClick(780);
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleTogglePlay = () => {
    audioEngine.playUiClick(700);
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100svh-140px)] bg-[#020303] text-[#fcfcfc] overflow-hidden flex flex-col justify-between border-b border-black/15"
    >
      {/* Full-Viewport Background Hero Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/media/hero-video.mp4"
          poster="/capsule/collab-lookbook-hero.jpg"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-center"
        />

        {/* Balanced Cinema Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(2,3,3,0.48) 0%, rgba(2,3,3,0.08) 42%, rgba(2,3,3,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 15% 80%, rgba(210, 18, 18, 0.22), transparent 52%)',
          }}
        />
      </div>

      {/* Top Controls Bar */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 pt-6 sm:pt-9 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-pill bg-[#020303]/75 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.18em] uppercase">
          <i className="live-red-dot" />
          <span>SAINTV® × BMW M MOTORSPORT · AW26 DROP LIVE</span>
        </div>

        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMute}
            className={`px-4 py-1.5 rounded-pill backdrop-blur-md border font-mono text-[10px] tracking-[0.15em] uppercase inline-flex items-center gap-1.5 transition-all ${
              !isMuted
                ? 'bg-[#d21212] border-[#d21212] text-white font-bold'
                : 'bg-[#020303]/75 border-white/20 text-white hover:border-white/50'
            }`}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isMuted ? 'UNMUTE SOUND' : 'SOUND LIVE'}</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause hero video' : 'Play hero video'}
            className="w-8 h-8 rounded-full bg-[#020303]/75 backdrop-blur-md border border-white/20 hover:border-white/50 text-white flex items-center justify-center transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Bottom Full-Width Editorial Statement & CTAs */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 pb-8 sm:pb-14 pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#ef3333] uppercase">
            <span className="inline-flex items-center -skew-x-[22deg] overflow-hidden">
              <i className="w-1.5 h-3.5 bg-[#0066B1] block" />
              <i className="w-1.5 h-3.5 bg-[#003D78] block" />
              <i className="w-1.5 h-3.5 bg-[#E2001A] block" />
            </span>
            <span>AW26 BLACKLIST CAPSULE // CAIRO × MUNICH</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl xl:text-[76px] uppercase tracking-[-0.02em] leading-[0.92] text-[#fcfcfc]">
            CRAFTED FOR THE BOLD.
          </h1>

          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed max-w-xl">
            SAINTV® architectural streetwear engineered alongside BMW M Motorsport. Drum-dyed G82 calfskin outerwear, 540gsm Egyptian Giza-86 concrete fleece, and wide-leg paddock cargos.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => jumpToCollectionCategory('ALL')}
              className="px-7 py-4 pill-solid-white text-xs"
            >
              SHOP AW26 COLLECTION (14)
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById('bmw-collab')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-4 pill-outline-paper text-xs inline-flex items-center gap-2"
            >
              <span>SHOWROOM CAPSULE QUATTRO</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Metadata Strip */}
        <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
          <span className="px-3.5 py-1.5 rounded-pill bg-[#020303]/75 backdrop-blur-md border border-white/15">
            540GSM EGYPTIAN GIZA-86 COTTON
          </span>
          <span className="px-3.5 py-1.5 rounded-pill bg-[#020303]/75 backdrop-blur-md border border-white/15">
            BOSTA 24–48H EGYPT · INSTAPAY & COD
          </span>
        </div>
      </div>
    </section>
  );
};

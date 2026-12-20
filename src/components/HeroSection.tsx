import { memo, useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/storeConfig';

export const HeroSection = memo(function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-9 sm:pb-12 text-center"
    >
      {/* Lightweight radial ambient wash (zero expensive blur-3xl GPU layer) */}
      <div
        aria-hidden="true"
        className="hero-ambient pointer-events-none absolute inset-x-0 top-0 h-72 opacity-80 dark:opacity-100"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Game Emblem */}
        <div className="mb-6 h-28 w-28 sm:h-[124px] sm:w-[124px] rounded-[24px] overflow-hidden bg-[#0a1320] logo-emblem-shell p-[2px] flex items-center justify-center ring-1 ring-inset ring-white/15">
          <div className="h-full w-full overflow-hidden rounded-[22px] bg-[#08121e] flex items-center justify-center">
            {!imgError ? (
              <img
                src={SITE_CONFIG.logoImage}
                alt="Steal An Egg game emblem"
                width={124}
                height={124}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <Gamepad2 className="h-12 w-12 text-sky-400" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Display Headline */}
        <h1
          className="font-display max-w-2xl text-[2rem] leading-[1.06] sm:text-5xl md:text-[3.35rem] font-extrabold tracking-[-0.03em] text-slate-900 dark:bg-gradient-to-b dark:from-white dark:via-white dark:to-slate-300 dark:bg-clip-text dark:text-transparent"
          style={{ textWrap: 'balance' }}
        >
          {SITE_CONFIG.heroHeadline}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-lg text-[15px] sm:text-[17px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
          {SITE_CONFIG.heroSubtitle}
        </p>

        {/* Activity Indicator — zero fabricated counts */}
        <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 px-4 py-2 text-[11px] sm:text-xs font-bold tracking-[0.06em] text-slate-800 shadow-xs dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-slate-200">
          <span
            className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
            aria-hidden="true"
          />
          <span className="font-display whitespace-nowrap">
            {SITE_CONFIG.liveIndicatorText}
          </span>
        </div>
      </div>
    </section>
  );
});

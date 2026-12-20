import { memo } from 'react';
import { Flame, ShieldCheck, Sparkles, Trophy, Zap, Egg } from 'lucide-react';
import { ANNOUNCEMENTS, type Announcement } from '../data/storeConfig';

const ICON_MAP: Record<Announcement['icon'], typeof Zap> = {
  zap: Zap,
  egg: Egg,
  sparkles: Sparkles,
  trophy: Trophy,
  shield: ShieldCheck,
  flame: Flame,
};

const ACCENT_MAP: Record<Announcement['accent'], string> = {
  cyan: 'text-sky-600 dark:text-sky-400',
  purple: 'text-violet-600 dark:text-violet-400',
  amber: 'text-amber-600 dark:text-amber-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
};

const REPEATED_ANNOUNCEMENTS = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

export const AnnouncementTicker = memo(function AnnouncementTicker() {
  return (
    <div
      className="ticker-wrap relative w-full overflow-hidden border-b border-slate-200/80 bg-white py-2 text-xs font-medium dark:border-white/[0.06] dark:bg-[#070b13]"
      role="region"
      aria-label="Catalog updates"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent dark:from-[#070b13]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent dark:from-[#070b13]" />

      <div className="animate-ticker flex items-center gap-10 pr-10">
        {REPEATED_ANNOUNCEMENTS.map((item, idx) => {
          const Icon = ICON_MAP[item.icon];
          return (
            <div
              key={`${item.id}-${idx}`}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-slate-600 dark:text-slate-300"
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${ACCENT_MAP[item.accent]}`}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="font-semibold text-slate-900 dark:text-white">
                {item.tag}
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>{item.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

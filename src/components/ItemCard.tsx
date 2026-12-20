import { memo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RARITY_STYLES, type StoreItem } from '../data/storeConfig';

interface ItemCardProps {
  item: StoreItem;
  onClaim: (item: StoreItem) => void;
  isQueued?: boolean;
  priority?: boolean;
}

export const ItemCard = memo(function ItemCard({
  item,
  onClaim,
  isQueued = false,
  priority = false,
}: ItemCardProps) {
  const [imgError, setImgError] = useState(false);
  const rarityStyle = RARITY_STYLES[item.rarity];
  const metaLine =
    typeof item.stock === 'number'
      ? `x${item.stock} in Stock`
      : item.subtitle ?? 'Available';

  return (
    <article
      className={`card-cv premium-card group relative flex items-center gap-3.5 sm:gap-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#0b121f] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] ${rarityStyle.borderHover} ${rarityStyle.glow}`}
    >
      {/* Subtle top specular rim highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/[0.14]"
      />

      {/* Seamless Studio Collectible Pedestal */}
      <div className="item-pedestal relative h-[76px] w-[76px] sm:h-[84px] sm:w-[84px] shrink-0 overflow-hidden rounded-xl ring-1 ring-inset ring-black/5 dark:ring-white/[0.1] flex items-center justify-center p-1">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            width={84}
            height={84}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain mix-blend-lighten transition-transform duration-150 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-1 text-center">
            <Sparkles className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <span className="text-[9px] font-bold leading-tight text-slate-300 line-clamp-2">
              {item.name}
            </span>
          </div>
        )}
      </div>

      {/* Item Info Hierarchy */}
      <div className="min-w-0 flex-1 flex flex-col items-start justify-center gap-1">
        <h3 className="font-display w-full truncate text-[15px] sm:text-base font-bold tracking-[-0.01em] text-slate-900 dark:text-white leading-tight">
          {item.name}
        </h3>

        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums leading-none">
          {metaLine}
          {isQueued && (
            <span className="ml-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
              · Requested
            </span>
          )}
        </p>

        <span
          className={`mt-1.5 inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase leading-tight whitespace-nowrap ${rarityStyle.badge}`}
        >
          {item.rarity}
        </span>
      </div>

      {/* Machined Primary Action Button */}
      <button
        type="button"
        onClick={() => onClaim(item)}
        aria-label={`Claim ${item.name}`}
        className="primary-action-btn font-display shrink-0 whitespace-nowrap rounded-xl bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-bold tracking-[0.04em] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0b121f]"
      >
        CLAIM
      </button>
    </article>
  );
});

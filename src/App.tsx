import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  SITE_CONFIG,
  STORE_ITEMS,
  type StoreCategory,
  type StoreItem,
} from './data/storeConfig';
import { AnnouncementTicker } from './components/AnnouncementTicker';
import { HeaderBar } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { ItemCard } from './components/ItemCard';
import { ClaimModal, type ClaimRecord } from './components/ClaimModal';

const STORAGE_KEY_THEME = 'sae-theme';
const STORAGE_KEY_REQUESTS = 'sae-claim-requests';

const ITEMS_LIST = STORE_ITEMS.filter((item) => item.category === 'items');
const BOOSTS_LIST = STORE_ITEMS.filter((item) => item.category === 'boosts');

function CandyIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <g transform="rotate(-38 16 16)">
        <path
          d="M3 11.5L9 15V17L3 20.5V11.5Z"
          fill="#ef4444"
          stroke="#1e293b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M29 11.5L23 15V17L29 20.5V11.5Z"
          fill="#ef4444"
          stroke="#1e293b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect
          x="8"
          y="9.5"
          width="16"
          height="13"
          rx="6.5"
          fill="#f8fafc"
          stroke="#1e293b"
          strokeWidth="1.8"
        />
        <path d="M12.5 10L10.5 22" stroke="#ef4444" strokeWidth="2.8" />
        <path d="M17 10L15 22" stroke="#ef4444" strokeWidth="2.8" />
        <path d="M21.5 10L19.5 22" stroke="#ef4444" strokeWidth="2.8" />
      </g>
    </svg>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState<StoreCategory>('items');
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);
  const [savedRequests, setSavedRequests] = useState<ClaimRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_REQUESTS);
      return raw ? (JSON.parse(raw) as ClaimRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((d) => !d);
  }, []);

  const handleTabChange = useCallback((tab: StoreCategory) => {
    setActiveTab(tab);
  }, []);

  const handleClaim = useCallback((item: StoreItem) => {
    setSelectedItem(item);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const handleSaveRequest = useCallback((record: ClaimRecord) => {
    setSavedRequests((prev) => {
      const next = [record, ...prev].slice(0, 50);
      try {
        window.localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const queuedItemIds = useMemo(
    () => new Set(savedRequests.map((r) => r.itemId)),
    [savedRequests]
  );

  const visibleItems = activeTab === 'items' ? ITEMS_LIST : BOOSTS_LIST;

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Animated Top Announcement Bar */}
      <AnnouncementTicker />

      {/* 2. Compact Responsive Header */}
      <HeaderBar isDark={isDark} onToggleTheme={handleToggleTheme} />

      {/* 3. Hero Section */}
      <main className="flex-1">
        <HeroSection />

        {/* 4. Store Panel Section */}
        <section
          id="store"
          aria-label="Rewards store"
          className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24"
        >
          {/* Removed heavy backdrop-blur-xl on large scrolling container for silky 60/120fps mobile scrolling */}
          <div className="overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/95 shadow-[0_16px_44px_-24px_rgba(15,23,42,0.16)] dark:border-white/[0.08] dark:bg-[#080d17] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.7)]">
            {/* Store Header Bar with Recessed Segmented Control */}
            <div className="studio-dot-surface flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/90 bg-slate-50 px-4 sm:px-6 py-4 dark:border-white/[0.07] dark:bg-[#0d1522]">
              <div className="flex items-center gap-2.5">
                <CandyIcon />
                <h2 className="font-display text-xl sm:text-[1.4rem] font-extrabold tracking-tight text-slate-900 dark:text-white">
                  STORE
                </h2>
              </div>

              <div
                className="flex items-center gap-1 rounded-xl border border-slate-200/90 bg-slate-200/60 p-1 dark:border-white/[0.07] dark:bg-black/35"
                role="tablist"
                aria-label="Store categories"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'items'}
                  onClick={() => handleTabChange('items')}
                  className={`font-display rounded-lg px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-bold tracking-[0.04em] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    activeTab === 'items'
                      ? 'bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_-2px_rgba(14,165,233,0.45)]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  ITEMS
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'boosts'}
                  onClick={() => handleTabChange('boosts')}
                  className={`font-display rounded-lg px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-bold tracking-[0.04em] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    activeTab === 'boosts'
                      ? 'bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_-2px_rgba(14,165,233,0.45)]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  BOOSTS
                </button>
              </div>
            </div>

            {/* Responsive Cards Grid */}
            <div
              key={activeTab}
              role="tabpanel"
              className="animate-fade-slide p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {visibleItems.map((item, idx) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onClaim={handleClaim}
                    isQueued={queuedItemIds.has(item.id)}
                    priority={idx < 6}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200/80 py-7 px-4 text-center dark:border-white/[0.06]">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-500">
          {SITE_CONFIG.footerNote}
        </p>
      </footer>

      {/* Two-Step Claim Interaction Modal */}
      <ClaimModal
        item={selectedItem}
        onClose={handleCloseModal}
        onSaveRequest={handleSaveRequest}
      />
    </div>
  );
}

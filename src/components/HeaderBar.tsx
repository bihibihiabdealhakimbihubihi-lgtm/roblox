import { memo } from 'react';
import { Moon, Sun } from 'lucide-react';

interface HeaderBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const HeaderBar = memo(function HeaderBar({
  isDark,
  onToggleTheme,
}: HeaderBarProps) {
  return (
    <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-1 flex items-center justify-end">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-600 shadow-xs transition-colors duration-150 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-amber-300 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {isDark ? (
          <Moon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Sun className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
        )}
      </button>
    </header>
  );
});

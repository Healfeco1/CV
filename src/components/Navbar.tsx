import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { profileData, uiLabels, type Language } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCvModal: () => void;
}

const navLinks = [
  { href: '#overview', key: 'overview' },
  { href: '#work', key: 'brands' },
  { href: '#experience', key: 'experience' },
  { href: '#stack', key: 'stack' },
  { href: '#credentials', key: 'credentials' },
] as const;

export function Navbar({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  onOpenCvModal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/75"
      >
        <a
          href="#overview"
          className="flex items-center gap-2.5 pl-2 text-sm font-semibold tracking-tight text-zinc-950 dark:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 font-mono-tech text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
            {profileData.monogram}
          </span>
          <span className="hidden sm:inline">{profileData.shortName}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-white"
              >
                {uiLabels.nav[item.key][lang]}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="rounded-full border border-zinc-200 px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenCvModal}
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-zinc-950"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{uiLabels.actions.downloadCv[lang]}</span>
            <span className="sm:hidden">CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 md:hidden dark:border-zinc-800 dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-zinc-200/90 bg-white/95 p-2 shadow-lg backdrop-blur-xl md:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  {uiLabels.nav[item.key][lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

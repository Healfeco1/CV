import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CredentialsSection } from './components/CredentialsSection';
import { CvExportModal } from './components/CvExportModal';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { PrintCvSheet } from './components/PrintCvSheet';
import { StackSection } from './components/StackSection';
import { WorkSection } from './components/WorkSection';
import { profileData, type Language } from './data/portfolioData';
import { trackEvent } from './utils/analytics';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState(true);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.lang = lang;
  }, [isDark, lang]);

  return (
    <>
      <div className="no-print bg-arch-grid min-h-screen">
        <Navbar
          lang={lang}
          onToggleLang={() => {
            const next = lang === 'en' ? 'es' : 'en';
            trackEvent('toggle_language', { language: next });
            setLang(next);
          }}
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            trackEvent('toggle_theme', { theme: next ? 'dark' : 'light' });
            setIsDark(next);
          }}
          onOpenCvModal={() => {
            trackEvent('open_cv_modal', { source: 'navbar' });
            setCvModalOpen(true);
          }}
        />

        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <HeroBento lang={lang} onOpenCvModal={() => setCvModalOpen(true)} />
          <WorkSection lang={lang} />
          <ExperienceSection lang={lang} />
          <StackSection lang={lang} />
          <CredentialsSection lang={lang} />
        </main>

        <footer className="mx-auto mt-8 w-full max-w-6xl border-t border-zinc-200/80 px-4 py-8 sm:px-6 dark:border-zinc-800/80">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {profileData.fullName}
              </p>
              <p className="mt-0.5 font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400">
                © {CURRENT_YEAR} · {profileData.location[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                {profileData.contact.email}
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profileData.contact.trailblazer}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                Trailblazer
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <CvExportModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} lang={lang} />
      <PrintCvSheet lang={lang} />
    </>
  );
}

export default App;

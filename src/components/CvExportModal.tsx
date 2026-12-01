import { Download, FileCheck2, Printer, X } from 'lucide-react';
import { profileData, uiLabels, type Language } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

interface CvExportModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function CvExportModal({ open, onClose, lang }: CvExportModalProps) {
  if (!open) return null;

  const handlePrint = () => {
    trackEvent('print_cv_pdf', { language: lang });
    onClose();
    setTimeout(() => window.print(), 120);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export CV"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Curriculum Vitae
            </span>
            <h3 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
              {lang === 'en' ? 'Choose CV Format' : 'Elige el formato de tu CV'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 hover:text-zinc-950 dark:border-zinc-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {lang === 'en'
            ? 'Print the live minimalist CV in the active language or download your pre-compiled PDF editions.'
            : 'Imprime/guarda en PDF la versión minimalista en el idioma actual o descarga tus ediciones PDF ya compiladas.'}
        </p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="flex w-full items-center justify-between rounded-xl bg-zinc-950 px-4 py-3 text-left text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-950"
          >
            <span className="flex items-center gap-2.5">
              <Printer className="h-4 w-4" />
              <span>
                {uiLabels.actions.printPage[lang]} ({lang.toUpperCase()})
              </span>
            </span>
            <span className="font-mono-tech text-[10px] opacity-75">A4 / Letter</span>
          </button>

          <a
            href={profileData.pdfs.standard}
            download="Hector_Felix_CV.pdf"
            onClick={() => trackEvent('download_cv_pdf', { format: 'visual_en' })}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
          >
            <span className="flex items-center gap-2.5">
              <Download className="h-4 w-4 text-zinc-500" />
              <span>{uiLabels.actions.downloadStandardPdf[lang]}</span>
            </span>
            <span className="font-mono-tech text-[10px] text-zinc-500">PDF</span>
          </a>

          <a
            href={profileData.pdfs.ats}
            download="Hector_Felix_CV_Executive_ATS.pdf"
            onClick={() => trackEvent('download_cv_pdf', { format: 'executive_ats_en' })}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
          >
            <span className="flex items-center gap-2.5">
              <FileCheck2 className="h-4 w-4 text-zinc-500" />
              <span>{uiLabels.actions.downloadAtsPdf[lang]}</span>
            </span>
            <span className="font-mono-tech text-[10px] text-zinc-500">ATS PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}

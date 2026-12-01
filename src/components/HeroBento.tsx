import { ArrowUpRight, Award, Check, Copy, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { profileData, uiLabels, type Language } from '../data/portfolioData';
import { BentoCard } from './BentoCard';

interface HeroBentoProps {
  lang: Language;
  onOpenCvModal: () => void;
}

const brandStrip = [
  'Under Armour',
  'New Balance',
  'Montblanc',
  'Vans',
  'Sears',
  'Sanborns',
  'Rotter & Krauss',
  'Fantasilandia',
  'ArticFox',
];

export function HeroBento({ lang, onOpenCvModal }: HeroBentoProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.contact.email}`;
    }
  };

  return (
    <section id="overview" className="pt-8 pb-10 sm:pt-12">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Main Hero Bento Card */}
        <BentoCard className="lg:col-span-8 flex flex-col justify-between p-7 sm:p-9">
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profileData.availability[lang]}
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5" />
                {profileData.location[lang]}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.06] dark:text-white">
              {profileData.fullName}
            </h1>

            <p className="mt-3 font-mono-tech text-sm font-medium text-zinc-600 sm:text-base dark:text-zinc-300">
              {profileData.role[lang]}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
              {profileData.summary[lang]}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:opacity-85 dark:bg-white dark:text-zinc-950"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? uiLabels.actions.copied[lang] : `${uiLabels.actions.copyEmail[lang]} · ${profileData.contact.email}`}
            </button>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-transparent px-5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <FileText className="h-3.5 w-3.5" />
              {uiLabels.actions.downloadCv[lang]}
            </button>
          </div>
        </BentoCard>

        {/* Right Stack: Metrics + Contact Channels */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-4">
          {profileData.metrics.map((metric) => (
            <BentoCard key={metric.value + metric.label.en} className="flex flex-col justify-between p-5">
              <span className="font-mono-tech text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                {metric.value}
              </span>
              <span className="mt-3 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                {metric.label[lang]}
              </span>
            </BentoCard>
          ))}

          {/* Contact Links Tile spanning 2 cols */}
          <BentoCard className="col-span-2 flex flex-col justify-between p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {lang === 'en' ? 'Direct Channels' : 'Contacto Directo'}
              </span>
              <span className="font-mono-tech text-[11px] text-zinc-400">SFCC · 3x Cert</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-zinc-600"
              >
                <span className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-zinc-500" />
                  Email
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={profileData.contact.phoneHref}
                className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-zinc-600"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-zinc-500" />
                  {profileData.contact.phone}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={profileData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-zinc-600"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={profileData.contact.trailblazer}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-zinc-600"
              >
                <span className="flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-zinc-500" />
                  Trailblazer
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Subtle Enterprise Brand Strip */}
      <div className="mt-4 rounded-2xl border border-zinc-200/70 bg-white/60 px-5 py-3.5 backdrop-blur-sm dark:border-zinc-800/70 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            {lang === 'en' ? 'Production Storefronts Delivered' : 'Marcas y Tiendas en Producción'}
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            {brandStrip.map((brand) => (
              <span
                key={brand}
                className="text-xs font-semibold tracking-tight text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

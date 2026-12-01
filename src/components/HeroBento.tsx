import { ArrowUpRight, Award, Check, Copy, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { profileData, uiLabels, type Language } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { BentoCard } from './BentoCard';

interface HeroBentoProps {
  lang: Language;
  onOpenCvModal: () => void;
}

type BrandSector = 'all' | 'retail' | 'saas' | 'energy' | 'media';

const brandStrip: {
  name: string;
  group: 'retail' | 'tech';
  sector: Exclude<BrandSector, 'all'>;
  url?: string;
}[] = [
  { name: 'HabitOS', group: 'tech', sector: 'saas', url: 'https://habit-os.com.mx/' },
  { name: 'Under Armour', group: 'retail', sector: 'retail', url: 'https://www.underarmour.com.ar/' },
  { name: 'New Balance', group: 'retail', sector: 'retail', url: 'https://www.newbalance.com.ar/' },
  { name: 'Montblanc', group: 'retail', sector: 'retail', url: 'https://www.montblanc.com/en-ae' },
  { name: 'MySamsung', group: 'tech', sector: 'saas', url: 'https://www.mysamsung.com.mx/' },
  { name: 'PAE Agro', group: 'tech', sector: 'energy', url: 'https://www.axionenergy.com/agro-360/#01' },
  { name: 'PAE Spot', group: 'tech', sector: 'energy', url: 'https://www.spottogo.com.ar/' },
  { name: 'Flecha Bus', group: 'tech', sector: 'energy', url: 'https://www.flechabus.com.ar/' },
  { name: 'Vocento · Oferplan', group: 'tech', sector: 'media', url: 'https://www.vocento.com/' },
  { name: 'Rotter & Krauss', group: 'retail', sector: 'retail', url: 'https://www.ryk.cl/' },
  { name: 'Landmark', group: 'retail', sector: 'retail', url: 'https://www.landmark.com.ar/' },
  { name: 'Chic Denim', group: 'retail', sector: 'retail', url: 'https://chicdenim.com.ar/' },
  { name: 'Indian', group: 'retail', sector: 'retail', url: 'https://www.indian.ar/' },
  { name: 'DAX', group: 'retail', sector: 'retail', url: 'https://www.dax.com.mx/' },
  { name: 'Pastelería Lety', group: 'tech', sector: 'retail', url: 'https://www.pastelerialety.com/' },
  { name: 'Pits2Go', group: 'tech', sector: 'retail', url: 'https://www.pits2go.com/' },
  { name: 'Fantasilandia', group: 'tech', sector: 'media', url: 'https://www.fantasilandia.cl/' },
  { name: 'Sears', group: 'retail', sector: 'retail' },
  { name: 'Sanborns', group: 'retail', sector: 'retail' },
  { name: 'Vans', group: 'retail', sector: 'retail' },
];

const sectorButtons: { id: BrandSector; label: { en: string; es: string } }[] = [
  { id: 'all', label: { en: 'All', es: 'Todas' } },
  { id: 'retail', label: { en: 'Retail', es: 'Retail' } },
  { id: 'saas', label: { en: 'SaaS', es: 'SaaS' } },
  { id: 'energy', label: { en: 'Energy & Travel', es: 'Energía y Viajes' } },
  { id: 'media', label: { en: 'Media', es: 'Medios' } },
];

export function HeroBento({ lang, onOpenCvModal }: HeroBentoProps) {
  const [copied, setCopied] = useState(false);
  const [activeSector, setActiveSector] = useState<BrandSector>('all');

  const retailBrands = brandStrip.filter((b) => b.group === 'retail');
  const techBrands = brandStrip.filter((b) => b.group === 'tech');
  const filteredBrands =
    activeSector === 'all' ? brandStrip : brandStrip.filter((b) => b.sector === activeSector);

  const handleCopyEmail = async () => {
    trackEvent('copy_email', { source: 'hero' });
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

      {/* Combined Kinetic Editorial & Focus Index Brand Showcase */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200/70 bg-white/60 backdrop-blur-sm dark:border-zinc-800/70 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/60 px-5 py-3 dark:border-zinc-800/70">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            {lang === 'en' ? 'Production Storefronts & Products' : 'Marcas y Productos en Producción'}
          </span>

          <div className="flex flex-wrap items-center gap-1">
            {sectorButtons.map((btn) => {
              const isActive = activeSector === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveSector((prev) => (prev === btn.id && btn.id !== 'all' ? 'all' : btn.id))}
                  className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-medium transition-all ${
                    isActive
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-white'
                  }`}
                >
                  {btn.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {activeSector !== 'all' ? (
          <div className="dim-focus-group flex flex-wrap items-baseline gap-x-6 gap-y-3 px-5 py-5">
            {filteredBrands.map((brand, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const itemClasses =
                'dim-focus-item group inline-flex items-baseline gap-1 text-sm font-bold tracking-tight text-zinc-800 transition-opacity duration-200 hover:text-zinc-950 sm:text-base dark:text-zinc-200 dark:hover:text-white';
              const inner = (
                <>
                  <span
                    className={
                      brand.url
                        ? 'underline decoration-zinc-300/80 underline-offset-4 group-hover:decoration-zinc-900 dark:decoration-zinc-700 dark:group-hover:decoration-white'
                        : ''
                    }
                  >
                    {brand.name}
                  </span>
                  <sup className="font-mono-tech text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                    {num}
                  </sup>
                </>
              );

              return brand.url ? (
                <a
                  key={brand.name}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_brand', { brand_name: brand.name, sector: brand.sector })}
                  className={itemClasses}
                >
                  {inner}
                </a>
              ) : (
                <span key={brand.name} className={itemClasses}>
                  {inner}
                </span>
              );
            })}
          </div>
        ) : (
          <div className="marquee-wrapper space-y-4 py-5">
          {/* Row 1: Retail, Fashion & Luxury */}
          <div>
            <p className="mb-2 px-5 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {lang === 'en' ? '01 / Retail, Fashion & Luxury' : '01 / Retail, Moda y Lujo'}
            </p>
            <div className="marquee-mask overflow-hidden">
              <div className="marquee-track dim-focus-group items-baseline gap-6">
                {[0, 1].map((dup) => (
                  <div key={dup} aria-hidden={dup === 1} className="flex items-baseline gap-6 pr-6">
                    {retailBrands.map((brand, idx) => {
                      const num = String(idx + 1).padStart(2, '0');
                      const itemClasses =
                        'dim-focus-item group inline-flex shrink-0 items-baseline gap-1 text-sm font-bold tracking-tight text-zinc-800 transition-opacity duration-200 hover:text-zinc-950 sm:text-base dark:text-zinc-200 dark:hover:text-white';
                      const inner = (
                        <>
                          <span
                            className={
                              brand.url
                                ? 'underline decoration-zinc-300/80 underline-offset-4 group-hover:decoration-zinc-900 dark:decoration-zinc-700 dark:group-hover:decoration-white'
                                : ''
                            }
                          >
                            {brand.name}
                          </span>
                          <sup className="font-mono-tech text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                            {num}
                          </sup>
                          <span className="ml-4 font-mono-tech text-xs text-zinc-300 dark:text-zinc-700">
                            /
                          </span>
                        </>
                      );

                      return brand.url ? (
                        <a
                          key={`${dup}-${brand.name}`}
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={dup === 1 ? -1 : undefined}
                          className={itemClasses}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span key={`${dup}-${brand.name}`} className={itemClasses}>
                          {inner}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: SaaS, Energy, Travel & Media */}
          <div>
            <p className="mb-2 px-5 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {lang === 'en' ? '02 / SaaS, Energy, Media & Travel' : '02 / SaaS, Energía, Medios y Viajes'}
            </p>
            <div className="marquee-mask overflow-hidden">
              <div className="marquee-track-reverse dim-focus-group items-baseline gap-6">
                {[0, 1].map((dup) => (
                  <div key={dup} aria-hidden={dup === 1} className="flex items-baseline gap-6 pr-6">
                    {techBrands.map((brand, idx) => {
                      const num = String(retailBrands.length + idx + 1).padStart(2, '0');
                      const itemClasses =
                        'dim-focus-item group inline-flex shrink-0 items-baseline gap-1 text-sm font-bold tracking-tight text-zinc-700 transition-opacity duration-200 hover:text-zinc-950 sm:text-base dark:text-zinc-300 dark:hover:text-white';
                      const inner = (
                        <>
                          <span
                            className={
                              brand.url
                                ? 'underline decoration-zinc-300/80 underline-offset-4 group-hover:decoration-zinc-900 dark:decoration-zinc-700 dark:group-hover:decoration-white'
                                : ''
                            }
                          >
                            {brand.name}
                          </span>
                          <sup className="font-mono-tech text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                            {num}
                          </sup>
                          <span className="ml-4 font-mono-tech text-xs text-zinc-300 dark:text-zinc-700">
                            ◇
                          </span>
                        </>
                      );

                      return brand.url ? (
                        <a
                          key={`${dup}-${brand.name}`}
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={dup === 1 ? -1 : undefined}
                          className={itemClasses}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span key={`${dup}-${brand.name}`} className={itemClasses}>
                          {inner}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        )}
      </div>
    </section>
  );
}

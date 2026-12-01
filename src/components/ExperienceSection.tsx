import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { experiences, uiLabels, type Language } from '../data/portfolioData';
import { BentoCard } from './BentoCard';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    viseo: true,
    solucionet: true,
  });

  const toggleRole = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-12">
      <div className="mb-8">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          02 / {uiLabels.nav.experience[lang]}
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {uiLabels.sections.experienceTitle[lang]}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          {uiLabels.sections.experienceSubtitle[lang]}
        </p>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => {
          const isExpanded = Boolean(expandedIds[exp.id]);
          const hasMultipleBullets = exp.bullets[lang].length > 1;

          return (
            <BentoCard key={exp.id} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* Date & Status Column */}
                <div className="flex flex-row items-center justify-between gap-2 md:col-span-3 md:flex-col md:items-start md:justify-start">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        exp.current
                          ? 'bg-emerald-500 ring-4 ring-emerald-500/15'
                          : exp.featured
                            ? 'bg-zinc-900 dark:bg-zinc-100'
                            : 'bg-zinc-400 dark:bg-zinc-600'
                      }`}
                    />
                    <span className="font-mono-tech text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {exp.period[lang]}
                    </span>
                  </div>

                  {exp.current && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {lang === 'en' ? 'Current' : 'Actual'}
                    </span>
                  )}
                </div>

                {/* Role & Details Column */}
                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-zinc-950 sm:text-lg dark:text-white">
                        {exp.role[lang]}
                      </h3>
                      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                        {exp.company}
                      </p>
                    </div>

                    {hasMultipleBullets && (
                      <button
                        type="button"
                        onClick={() => toggleRole(exp.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
                      >
                        {isExpanded
                          ? uiLabels.actions.collapseDetails[lang]
                          : uiLabels.actions.expandDetails[lang]}
                        {isExpanded ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>
                    )}
                  </div>

                  {exp.brands && exp.brands.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {exp.brands.map((brand) => (
                        <span
                          key={brand}
                          className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-950 dark:text-zinc-200"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="mt-3 space-y-2">
                    {(isExpanded || !hasMultipleBullets
                      ? exp.bullets[lang]
                      : exp.bullets[lang].slice(0, 1)
                    ).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}

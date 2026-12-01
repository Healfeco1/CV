import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { showcaseProjects, uiLabels, type Language, type ShowcaseProject } from '../data/portfolioData';
import { BentoCard } from './BentoCard';

interface WorkSectionProps {
  lang: Language;
}

type FilterKey = 'all' | ShowcaseProject['category'];

const filterKeys: FilterKey[] = ['all', 'headless', 'sfra', 'integrations', 'fullstack'];

export function WorkSection({ lang }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? showcaseProjects
      : showcaseProjects.filter((item) => item.category === activeFilter);

  return (
    <section id="work" className="py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            01 / {uiLabels.nav.brands[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            {uiLabels.sections.brandsTitle[lang]}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {uiLabels.sections.brandsSubtitle[lang]}
          </p>
        </div>

        {/* Minimalist segmented filter */}
        <div className="flex flex-wrap gap-1.5 lg:flex-nowrap lg:shrink-0">
          {filterKeys.map((key) => {
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'border border-zinc-200 bg-white/70 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                }`}
              >
                {uiLabels.filters[key][lang]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <BentoCard
            key={project.id}
            className={`flex flex-col justify-between p-6 sm:p-7 ${
              project.featured && activeFilter === 'all' ? 'md:col-span-1' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                  <Layers className="h-3 w-3 text-zinc-500" />
                  {project.categoryLabel[lang]}
                </span>
                <span className="font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400">
                  {project.period[lang]}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                {project.title}
              </h3>

              <p className="mt-1 font-mono-tech text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {project.clientOrContext}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.summary[lang]}
              </p>

              <ul className="mt-4 space-y-1.5">
                {project.highlights[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {project.links && project.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/80">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}

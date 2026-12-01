import { Code2, Cpu, Database, Terminal } from 'lucide-react';
import { skillGroups, uiLabels, type Language } from '../data/portfolioData';
import { BentoCard } from './BentoCard';

interface StackSectionProps {
  lang: Language;
}

const iconMap: Record<string, typeof Cpu> = {
  'sfcc-core': Cpu,
  'apis-integrations': Terminal,
  'bm-ops': Database,
  'web-leadership': Code2,
};

export function StackSection({ lang }: StackSectionProps) {
  return (
    <section id="stack" className="py-12">
      <div className="mb-8">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          03 / {uiLabels.nav.stack[lang]}
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {uiLabels.sections.stackTitle[lang]}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          {uiLabels.sections.stackSubtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = iconMap[group.id] ?? Code2;
          return (
            <BentoCard key={group.id} className="p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                    {group.title[lang]}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {group.description[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-200 dark:hover:border-zinc-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}

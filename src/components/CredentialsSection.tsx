import { ArrowUpRight, Award, BookOpen, GraduationCap, Languages, ShieldCheck } from 'lucide-react';
import {
  certifications,
  courses,
  education,
  profileData,
  spokenLanguages,
  uiLabels,
  type Language,
} from '../data/portfolioData';
import { BentoCard } from './BentoCard';

interface CredentialsSectionProps {
  lang: Language;
}

export function CredentialsSection({ lang }: CredentialsSectionProps) {
  return (
    <section id="credentials" className="py-12">
      <div className="mb-8">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          04 / {uiLabels.nav.credentials[lang]}
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {uiLabels.sections.credentialsTitle[lang]}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: Certifications + Languages */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <BentoCard className="p-6">
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                  <Award className="h-4 w-4 text-zinc-800 dark:text-zinc-200" />
                </div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                  {lang === 'en' ? 'Official Certifications' : 'Certificaciones Oficiales'}
                </h3>
              </div>

              <a
                href={profileData.contact.trailblazer}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                {uiLabels.actions.viewTrailblazer[lang]}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {cert.issuer}
                      </span>
                      {cert.primary && (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold leading-snug text-zinc-950 dark:text-white">
                      {cert.name}
                    </h4>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 font-mono-tech text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                    <span>ID: {cert.credentialId}</span>
                    <span>{cert.date[lang]}</span>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                <Languages className="h-4 w-4 text-zinc-800 dark:text-zinc-200" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                {lang === 'en' ? 'Languages' : 'Idiomas'}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {spokenLanguages.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/60 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono-tech text-[11px] font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      {item.code}
                    </span>
                    <span className="text-sm font-bold text-zinc-950 dark:text-white">
                      {item.name[lang]}
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs text-zinc-500 dark:text-zinc-400">
                    {item.level[lang]}
                  </span>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>

        {/* Education & Compliance Column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <BentoCard className="p-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                <GraduationCap className="h-4 w-4 text-zinc-800 dark:text-zinc-200" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                {lang === 'en' ? 'Education' : 'Educación'}
              </h3>
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-bold text-zinc-950 dark:text-white">
                {education.degree[lang]}
              </h4>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {education.institution}
              </p>
              <span className="mt-2 inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {education.year}
              </span>
            </div>
          </BentoCard>

          <BentoCard className="flex-1 p-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                <BookOpen className="h-4 w-4 text-zinc-800 dark:text-zinc-200" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                {lang === 'en' ? 'Courses & Compliance' : 'Cursos y Cumplimiento'}
              </h3>
            </div>

            <ul className="mt-4 space-y-3">
              {courses.map((course) => (
                <li
                  key={course.name.en}
                  className="border-b border-zinc-200/70 pb-3 last:border-none last:pb-0 dark:border-zinc-800/70"
                >
                  <p className="text-xs font-medium leading-snug text-zinc-800 dark:text-zinc-200">
                    {course.name[lang]}
                  </p>
                  <div className="mt-1 flex items-center gap-2 font-mono-tech text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>{course.date[lang]}</span>
                    {course.provider && <span>· {course.provider}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

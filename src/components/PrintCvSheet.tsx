import {
  certifications,
  courses,
  education,
  experiences,
  profileData,
  skillGroups,
  spokenLanguages,
  type Language,
} from '../data/portfolioData';

interface PrintCvSheetProps {
  lang: Language;
}

/**
 * Clean monochrome printable CV sheet shown exclusively when printing / saving as PDF.
 */
export function PrintCvSheet({ lang }: PrintCvSheetProps) {
  return (
    <article className="print-only mx-auto max-w-[8in] bg-white text-zinc-950">
      <header className="border-b-2 border-zinc-950 pb-3">
        <h1 className="text-2xl font-extrabold tracking-tight">{profileData.fullName}</h1>
        <p className="mt-0.5 text-sm font-semibold text-zinc-700">{profileData.role[lang]}</p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[9pt] text-zinc-600">
          <span>{profileData.contact.email}</span>
          <span>{profileData.contact.phone}</span>
          <span>{profileData.contact.linkedinLabel}</span>
          <span>{profileData.contact.trailblazerLabel}</span>
        </div>
      </header>

      <section className="mt-3">
        <h2 className="border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
          {lang === 'en' ? 'Professional Summary' : 'Resumen Profesional'}
        </h2>
        <p className="mt-1.5 text-[9pt] leading-snug text-zinc-800">{profileData.summary[lang]}</p>
      </section>

      <section className="mt-3">
        <h2 className="border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
          {lang === 'en' ? 'Experience' : 'Experiencia Profesional'}
        </h2>
        <div className="mt-2 space-y-2.5">
          {experiences.map((exp) => (
            <div key={exp.id} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[10pt] font-bold">
                  {exp.role[lang]} — <span className="font-semibold text-zinc-700">{exp.company}</span>
                </h3>
                <span className="font-mono-tech text-[8.5pt] text-zinc-600">{exp.period[lang]}</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.7pt] leading-snug text-zinc-800">
                {exp.bullets[lang].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="mt-0.5 font-mono-tech text-[8pt] text-zinc-600">
                {exp.technologies.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-3 break-inside-avoid">
        <h2 className="border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
          {lang === 'en' ? 'Technical Architecture & Skills' : 'Arquitectura Técnica y Habilidades'}
        </h2>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className="text-[8.8pt] font-bold">{group.title[lang]}</h3>
              <p className="text-[8.3pt] text-zinc-700">{group.skills.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-3 grid grid-cols-2 gap-4 break-inside-avoid">
        <div>
          <h2 className="border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
            {lang === 'en' ? 'Certifications' : 'Certificaciones'}
          </h2>
          <ul className="mt-1.5 space-y-1 text-[8.5pt]">
            {certifications.map((cert) => (
              <li key={cert.id}>
                <span className="font-semibold">{cert.name}</span>{' '}
                <span className="font-mono-tech text-[8pt] text-zinc-600">
                  (ID: {cert.credentialId} · {cert.date[lang]})
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
            {lang === 'en' ? 'Education & Compliance' : 'Educación y Cursos'}
          </h2>
          <p className="mt-1.5 text-[8.8pt] font-semibold">{education.degree[lang]}</p>
          <p className="text-[8.3pt] text-zinc-700">
            {education.institution} ({education.year})
          </p>
          <ul className="mt-1 space-y-0.5 text-[8pt] text-zinc-700">
            {courses.map((course) => (
              <li key={course.name.en}>
                • {course.name[lang]} ({course.date[lang]})
              </li>
            ))}
          </ul>

          <h2 className="mt-2.5 border-b border-zinc-300 pb-0.5 text-xs font-bold uppercase tracking-wider">
            {lang === 'en' ? 'Languages' : 'Idiomas'}
          </h2>
          <p className="mt-1 text-[8.3pt] text-zinc-800">
            {spokenLanguages.map((item) => `${item.name[lang]} (${item.level[lang]})`).join(' · ')}
          </p>
        </div>
      </section>
    </article>
  );
}

import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export default function EducationSection() {
  const [logoError, setLogoError] = useState(false);
  const [thumbnailError, setThumbnailError] = useState(false);

  return (
    <section id="education" className="border-b border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">
              04. Educational Background
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
              Academic foundation in Information Technology.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-2">
                  {!logoError ? (
                    <img
                      src={EDUCATION_DATA.logoSrc}
                      alt={EDUCATION_DATA.logoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <GraduationCap className="h-8 w-8 text-[#1E3A8A]" aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-zinc-950 sm:text-xl">
                      {EDUCATION_DATA.institution}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[#1E3A8A] tabular-nums">
                      Academic Year: {EDUCATION_DATA.academicYear}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-zinc-800">
                    {EDUCATION_DATA.degree}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">{EDUCATION_DATA.location}</p>

                  <div className="mt-6 border-t border-zinc-200/80 pt-5">
                    <div className="flex items-center gap-4">
                      {!thumbnailError && (
                        <a
                          href="#projects"
                          aria-label="View ScholarTrackJava academic project"
                          className="w-24 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-[#1B144D] transition-transform duration-150 hover:scale-[1.02] sm:w-32"
                        >
                          <img
                            src={EDUCATION_DATA.projectThumbnailSrc}
                            alt={EDUCATION_DATA.projectThumbnailAlt}
                            referrerPolicy="no-referrer"
                            onError={() => setThumbnailError(true)}
                            className="aspect-[3/2] w-full object-cover"
                          />
                        </a>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-zinc-500">Relevant Academic Project</p>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                          {EDUCATION_DATA.relevantProject}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

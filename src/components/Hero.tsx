import { useState } from 'react';
import { ArrowDownRight, Download, ExternalLink, MapPin } from 'lucide-react';
import { HERO_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="home" className="border-b border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-10 sm:px-6 sm:pt-14 sm:pb-14 md:pt-20 md:pb-16">
        <div className="grid grid-cols-12 items-end gap-x-3 gap-y-5 sm:items-stretch sm:gap-x-8 sm:gap-y-0 lg:gap-x-12">
          <div className="col-span-7 self-center sm:col-span-7 sm:self-start">
            <p className="text-xs font-medium tracking-tight text-[#1E3A8A] sm:text-sm">
              {PERSONAL_INFO.professionalTitle}
            </p>

            <h1 className="mt-2.5 font-display text-[1.65rem] leading-[1.12] font-bold tracking-tight text-zinc-950 text-balance sm:mt-4 sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08]">
              {PERSONAL_INFO.headline}
            </h1>
          </div>

          <div className="col-span-5 sm:col-span-5 sm:row-span-2">
            <div className="relative flex h-[172px] items-end justify-center overflow-hidden sm:h-full sm:min-h-[360px] lg:min-h-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-8 bottom-2 rounded-full bg-[#1E3A8A]/[0.045] blur-2xl sm:inset-x-10 sm:top-16 sm:bottom-4 sm:blur-3xl"
              />
              {!portraitFailed ? (
                <>
                  <img
                    src={PERSONAL_INFO.portraitSrc}
                    alt="Portrait of Jan Lawrence F. Grumo wearing a navy polo shirt"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="relative z-10 h-full max-h-[172px] w-full object-contain object-bottom mix-blend-multiply transition-transform duration-300 ease-out hover:scale-[1.015] sm:max-h-[430px] sm:pt-2"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/75 to-transparent sm:h-20"
                  />
                </>
              ) : (
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white/70 p-4 text-center sm:p-8">
                  <span className="font-display text-2xl font-bold tracking-tight text-[#1E3A8A] sm:text-3xl">
                    JLG
                  </span>
                  <span className="mt-1.5 text-xs font-medium text-zinc-600 sm:mt-2 sm:text-sm">
                    {PERSONAL_INFO.fullName}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-7 sm:flex sm:flex-col sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:mt-5 sm:text-base lg:text-[17px]">
              {PERSONAL_INFO.shortIntro}
            </p>

            <div className="mt-6 sm:mt-8">
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#09090B] px-3 py-2.5 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <span>View My Projects</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.resumePdfSrc}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-[13px] font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0 text-zinc-600" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              <div className="mt-5 flex flex-col gap-2 text-xs text-zinc-500 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <span aria-hidden="true" className="hidden text-zinc-300 lg:inline">
                  ·
                </span>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-zinc-600 transition-colors hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded-sm"
                >
                  <span>{PERSONAL_INFO.githubHandle}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:mt-12 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="bg-white px-4 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[11px] text-zinc-500 sm:text-xs">{item.label}</p>
              <p className="mt-1 font-display text-[13px] font-semibold text-zinc-950 tabular-nums sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Download, Eye, FileText } from 'lucide-react';
import { EDUCATION_DATA, FEATURED_PROJECT, PERSONAL_INFO } from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export default function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="border-b border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFA] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">05. Resume / CV</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
                View or download my curriculum vitae.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                Includes my academic background at USTP, technical skills across Java, Python,
                HTML, CSS, JavaScript, and MySQL, and project experience with ScholarTrackJava.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:w-auto cursor-pointer"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <a
                  href={PERSONAL_INFO.resumePdfSrc}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0 text-zinc-600" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-start gap-3 border-b border-zinc-200/80 pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-[#F8FAFC]">
                    <FileText className="h-5 w-5 text-[#1E3A8A]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-zinc-950 truncate">
                      {PERSONAL_INFO.resumeDownloadName}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      PDF Document · Updated Curriculum Vitae
                    </p>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Candidate</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {PERSONAL_INFO.fullName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Program</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      BSIT · {EDUCATION_DATA.shortInstitution}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-zinc-500">Project Highlight</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      {FEATURED_PROJECT.title}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

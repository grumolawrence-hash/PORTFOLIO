import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  EDUCATION_DATA,
  FEATURED_PROJECT,
  PERSONAL_INFO,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>('document');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col gap-2.5 border-b border-zinc-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5">
          <div className="flex items-start justify-between gap-3 min-w-0">
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-display text-sm font-semibold text-zinc-950 truncate"
              >
                Curriculum Vitae — {PERSONAL_INFO.fullName}
              </h3>
              <p className="font-mono text-xs text-zinc-500 truncate">
                {PERSONAL_INFO.resumeDownloadName}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 sm:hidden cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Resume display mode"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'document'}
                onClick={() => setViewMode('document')}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'document'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                CV Sheet
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                PDF Embed
              </button>
            </div>

            <a
              href={PERSONAL_INFO.resumePdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 whitespace-nowrap hover:bg-zinc-50 sm:min-h-[38px]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open PDF Tab</span>
              <span className="sm:hidden">Open</span>
            </a>

            <a
              href={PERSONAL_INFO.resumePdfSrc}
              download={PERSONAL_INFO.resumeDownloadName}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#09090B] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#1E3A8A] sm:min-h-[38px]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {viewMode === 'document' ? (
          <div className="flex-1 overflow-y-auto bg-zinc-100 p-4 sm:p-8">
            <article className="mx-auto max-w-[760px] rounded-lg border border-zinc-200 bg-white px-6 py-7 text-zinc-800 shadow-sm sm:px-12 sm:py-10">
              <header className="text-center">
                <h4 className="font-display text-xl font-bold tracking-tight text-[#1E3A5F] uppercase sm:text-2xl">
                  {PERSONAL_INFO.fullName}
                </h4>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#3B6E8C] uppercase sm:text-[13px]">
                  {PERSONAL_INFO.professionalTitle}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 rounded bg-[#EDF2F7] px-4 py-3 text-left text-xs text-zinc-700 sm:grid-cols-2">
                  <span>{PERSONAL_INFO.location}</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-medium text-[#2B5B84] hover:underline sm:text-right"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <span>{EDUCATION_DATA.shortInstitution} · Academic Year {EDUCATION_DATA.academicYear}</span>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#2B5B84] hover:underline sm:text-right"
                  >
                    {PERSONAL_INFO.githubHandle}
                  </a>
                </div>
              </header>

              <div className="mt-6 space-y-5 text-[13px] leading-relaxed">
                <section>
                  <h5 className="border-b border-[#1E3A5F]/20 pb-1 font-display text-xs font-bold tracking-wider text-[#1E3A5F] uppercase">
                    Professional Summary
                  </h5>
                  <p className="mt-2 text-zinc-700">{PERSONAL_INFO.shortIntro}</p>
                </section>

                <section>
                  <h5 className="border-b border-[#1E3A5F]/20 pb-1 font-display text-xs font-bold tracking-wider text-[#1E3A5F] uppercase">
                    Education
                  </h5>
                  <div className="mt-2 space-y-0.5">
                    <p className="font-semibold text-zinc-950">{EDUCATION_DATA.degree}</p>
                    <p className="text-zinc-700">{EDUCATION_DATA.institution}</p>
                    <p className="text-xs italic text-zinc-500">
                      Academic Year: {EDUCATION_DATA.academicYear}
                    </p>
                  </div>
                </section>

                <section>
                  <h5 className="border-b border-[#1E3A5F]/20 pb-1 font-display text-xs font-bold tracking-wider text-[#1E3A5F] uppercase">
                    Technical Skills
                  </h5>
                  <div className="mt-2 overflow-hidden rounded border border-zinc-200 text-xs sm:text-[13px]">
                    <div className="grid grid-cols-12 bg-[#F4F7FA] px-3 py-2">
                      <span className="col-span-4 font-semibold text-zinc-900">Programming</span>
                      <span className="col-span-8 text-zinc-700">Java, Python</span>
                    </div>
                    <div className="grid grid-cols-12 border-t border-zinc-200/80 px-3 py-2">
                      <span className="col-span-4 font-semibold text-zinc-900">Frontend</span>
                      <span className="col-span-8 text-zinc-700">HTML, CSS, JavaScript</span>
                    </div>
                    <div className="grid grid-cols-12 border-t border-zinc-200/80 bg-[#F4F7FA] px-3 py-2">
                      <span className="col-span-4 font-semibold text-zinc-900">Database</span>
                      <span className="col-span-8 text-zinc-700">MySQL</span>
                    </div>
                    <div className="grid grid-cols-12 border-t border-zinc-200/80 px-3 py-2">
                      <span className="col-span-4 font-semibold text-zinc-900">Tools</span>
                      <span className="col-span-8 text-zinc-700">
                        Visual Studio Code, GitHub, Figma
                      </span>
                    </div>
                  </div>
                </section>

                <section>
                  <h5 className="border-b border-[#1E3A5F]/20 pb-1 font-display text-xs font-bold tracking-wider text-[#1E3A5F] uppercase">
                    Academic Project
                  </h5>
                  <div className="mt-2 space-y-1.5">
                    <p className="font-semibold text-zinc-950">
                      {FEATURED_PROJECT.title} | {FEATURED_PROJECT.subtitle}
                    </p>
                    <p className="text-zinc-700">{FEATURED_PROJECT.description}</p>
                    <p className="text-zinc-700">
                      <span className="font-semibold text-zinc-900">Technologies:</span>{' '}
                      {FEATURED_PROJECT.technologies.join(', ')}
                    </p>
                    <p className="text-zinc-700">
                      <span className="font-semibold text-zinc-900">Role:</span>{' '}
                      {FEATURED_PROJECT.role} — contributed to application development, user
                      interface design, database connection, and scholarship application features.
                    </p>
                    <p className="text-zinc-700">
                      <span className="font-semibold text-zinc-900">Repository:</span>{' '}
                      <a
                        href={FEATURED_PROJECT.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2B5B84] hover:underline break-all"
                      >
                        {FEATURED_PROJECT.repoDisplay}
                      </a>
                    </p>
                  </div>
                </section>

                <section>
                  <h5 className="border-b border-[#1E3A5F]/20 pb-1 font-display text-xs font-bold tracking-wider text-[#1E3A5F] uppercase">
                    Personal Strengths
                  </h5>
                  <p className="mt-2 text-zinc-800">
                    Willingness to learn · Patience · Creativity · Problem-solving · Adaptability
                  </p>
                  <p className="mt-1.5 text-xs italic text-zinc-500">
                    References available upon request.
                  </p>
                </section>
              </div>

              <footer className="mt-8 border-t border-zinc-200 pt-3 text-right text-[10px] tracking-wider text-zinc-500 uppercase">
                JAN LAWRENCE F. GRUMO | CURRICULUM VITAE
              </footer>
            </article>
          </div>
        ) : (
          <div className="flex flex-1 flex-col bg-zinc-100">
            <object
              data={PERSONAL_INFO.resumePdfSrc}
              type="application/pdf"
              aria-label="Jan Lawrence F. Grumo Resume PDF Viewer"
              className="h-full w-full flex-1"
            >
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white">
                  <FileText className="h-6 w-6 text-[#1E3A8A]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-sm font-semibold text-zinc-950">
                  Inline PDF preview is not available in this browser
                </p>
                <p className="mt-1 max-w-sm text-xs text-zinc-500">
                  Switch to the CV Sheet tab to read your resume immediately, or download the
                  original PDF file below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('document')}
                    className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-50 cursor-pointer"
                  >
                    View CV Sheet
                  </button>
                  <a
                    href={PERSONAL_INFO.resumePdfSrc}
                    download={PERSONAL_INFO.resumeDownloadName}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090B] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A8A]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </object>
          </div>
        )}
      </div>
    </div>
  );
}

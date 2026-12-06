import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-zinc-500">
          <span className="font-medium text-zinc-900">{PERSONAL_INFO.fullName}</span>
          <span aria-hidden="true" className="mx-2 text-zinc-300">
            ·
          </span>
          <span>{PERSONAL_INFO.shortLocation}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs text-zinc-500">
          <a href="#home" className="hover:text-zinc-950 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-zinc-950 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-zinc-950 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-zinc-950 transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-zinc-950 transition-colors">
            Education
          </a>
          <a href="#resume" className="hover:text-zinc-950 transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-zinc-950 transition-colors">
            Contact
          </a>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-zinc-950 transition-colors cursor-pointer"
            >
              Admin
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}

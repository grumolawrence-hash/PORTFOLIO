import { ABOUT_DATA } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">01. About Me</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
              Learning through building practical software.
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-zinc-600">
              <p>{ABOUT_DATA.intro}</p>
              <div className="border-t border-zinc-200/80 pt-5">
                <h3 className="font-display text-sm font-semibold text-zinc-950">Career Goals</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
                  {ABOUT_DATA.careerGoal}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
              <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
                <h3 className="font-display text-sm font-semibold text-zinc-950">Interests</h3>
                <ul className="sm:col-span-2 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-zinc-600">
                  {ABOUT_DATA.interests.map((interest) => (
                    <li key={interest} className="leading-relaxed">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
                <h3 className="font-display text-sm font-semibold text-zinc-950">
                  Technical Focus
                </h3>
                <ul className="sm:col-span-2 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-zinc-600">
                  {ABOUT_DATA.technicalInterests.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
                <h3 className="font-display text-sm font-semibold text-zinc-950">
                  Personal Strengths
                </h3>
                <p className="sm:col-span-2 text-sm leading-relaxed text-zinc-700">
                  {ABOUT_DATA.personalStrengths.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

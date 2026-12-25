import { GraduationCap, Compass, Target } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { Profile } from '../../types/portfolio';

interface AboutSectionProps {
  profile: Profile | null;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Engineering software systems. Decoding what the data reveals."
            description="A grounded foundation in Computer Applications, combining practical web engineering with analytical thinking."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="space-y-6 text-lg font-light leading-relaxed text-zinc-200 sm:text-xl">
              <p>
                {profile?.aboutText ||
                  'I am a BCA student with a strong interest in Full Stack Development and Data Analytics. I enjoy building useful web applications, working with databases, exploring datasets, and transforming raw information into meaningful insights.'}
              </p>
              <p className="text-base text-zinc-400 sm:text-lg">
                {profile?.aboutSecondary ||
                  'My focus is on continuous learning, practical projects, and developing solutions to real-world problems.'}
              </p>
            </div>

            {profile?.technicalInterests && profile.technicalInterests.length > 0 && (
              <div className="mt-10 border-t border-white/[0.08] pt-8">
                <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <Compass className="h-3.5 w-3.5 text-sky-300" />
                  Technical Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="border border-white/[0.1] bg-white/[0.02] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-300/40 hover:text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Reveal>

          <Reveal className="space-y-4 lg:col-span-5 lg:pl-6" delay={0.16}>
            <div className="glass-panel p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
                  <GraduationCap className="h-4 w-4" />
                  Education Snapshot
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Active
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-zinc-100">
                {profile?.degree || 'Bachelor of Computer Applications (BCA)'}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                {profile?.college || 'G. H. Raisoni SkillTech University'}
              </p>

              {profile?.cgpa && (
                <div className="mt-6 flex items-baseline gap-3 border-t border-white/[0.08] pt-5">
                  <span className="font-display text-4xl font-semibold tracking-tight text-white">
                    {profile.cgpa}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
                      CGPA
                    </p>
                    <p className="text-xs text-zinc-500">Current Academic Standing</p>
                  </div>
                </div>
              )}
            </div>

            {profile?.professionalGoals && (
              <div className="glass-panel p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">
                  <Target className="h-4 w-4" />
                  Professional Direction
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {profile.professionalGoals}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

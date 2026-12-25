import { Compass, GraduationCap, Target } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { resolveMediaUrl } from '../../api/client';
import type { Profile } from '../../types/portfolio';

interface AboutSectionProps {
  profile: Profile | null;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const fullName = profile?.fullName || 'Abhishek Mutthalkar';
  const avatarSrc = resolveMediaUrl(profile?.avatarUrl);

  return (
    <section id="about" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Engineering software systems. Decoding what the data reveals."
            description="A grounded academic foundation in Computer Applications, combining practical full-stack web engineering with analytical thinking."
            accent="dev"
          />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Photo Spread (Real Uploaded Photo) */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <div className="editorial-card overflow-hidden bg-surface p-3 shadow-editorialSoft">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-linen">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={fullName}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center font-mono text-xs text-muted">
                    Upload your profile photo in Admin
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>{fullName}</span>
                <span className="text-slateEd">Developer &amp; Analyst</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Bio Column */}
          <Reveal className="lg:col-span-8" delay={0.12}>
            <div className="space-y-6">
              <p className="font-display text-2xl font-normal leading-snug text-ink sm:text-3xl">
                {profile?.aboutText ||
                  'I am a BCA student with a strong interest in Full Stack Development and Data Analytics. I enjoy building useful web applications, working with databases, exploring datasets, and transforming raw information into meaningful insights.'}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {profile?.aboutSecondary ||
                  'My focus is on continuous learning, practical projects, and developing solutions to real-world problems.'}
              </p>
            </div>

            {profile?.technicalInterests && profile.technicalInterests.length > 0 && (
              <div className="mt-9 border-t border-rule pt-7">
                <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slateEd">
                  <Compass className="h-3.5 w-3.5" />
                  Core Focus Areas
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="border border-rule bg-surface px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Two-column Editorial Cards */}
            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="editorial-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slateEd">
                    <GraduationCap className="h-4 w-4" />
                    Education Snapshot
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    Active
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {profile?.degree || 'Bachelor of Computer Applications (BCA)'}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {profile?.college || 'G. H. Raisoni SkillTech University'}
                </p>
                <div className="mt-5 flex items-baseline gap-6 border-t border-rule pt-4">
                  <div>
                    <span className="font-display text-3xl font-semibold text-ink">
                      {profile?.sgpa || '9.96'}
                    </span>
                    <span className="ml-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slateEd">
                      SGPA
                    </span>
                  </div>
                  <div>
                    <span className="font-display text-3xl font-semibold text-ink">
                      {profile?.cgpa || '9.50'}
                    </span>
                    <span className="ml-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      CGPA
                    </span>
                  </div>
                </div>
              </div>

              <div className="editorial-card flex flex-col justify-between p-6">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    <Target className="h-4 w-4" />
                    Direction
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    {profile?.professionalGoals ||
                      'To build reliable, scalable software products and empower decision-making through clear, accurate data analysis.'}
                  </p>
                </div>
                <p className="mt-5 border-t border-rule pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Open to Internships &amp; Entry-Level Roles
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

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
    <section id="about" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Software Engineering & Analytical Clarity."
            description="Grounded in Computer Applications, combining practical full-stack web engineering with structured data analysis."
          />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Monochrome Portrait */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <figure className="border border-rule bg-surface p-3">
              <div className="aspect-[4/5] w-full overflow-hidden bg-linen">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={fullName}
                    className="editorial-photo h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center font-mono text-xs text-subtle">
                    Profile Photo
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                <span>Fig. 01 — {fullName}</span>
                <span className="text-ink">Monochrome</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Editorial Bio Spread */}
          <Reveal className="lg:col-span-8" delay={0.12}>
            <p className="font-display text-2xl font-medium leading-[1.22] tracking-[-0.02em] text-ink sm:text-3xl lg:text-4xl">
              {profile?.aboutText ||
                'I am a BCA student with a strong interest in Full Stack Development and Data Analytics. I enjoy building useful web applications, working with databases, exploring datasets, and transforming raw information into meaningful insights.'}
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {profile?.aboutSecondary ||
                'My focus is on continuous learning, practical projects, and developing solutions to real-world problems.'}
            </p>

            {profile?.technicalInterests && profile.technicalInterests.length > 0 && (
              <div className="mt-10 border-t border-rule pt-7">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="border border-rule bg-surface px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
              <div className="bg-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Education
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  {profile?.degree || 'Bachelor of Computer Applications (BCA)'}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {profile?.college || 'G. H. Raisoni SkillTech University'}
                </p>
                <div className="mt-5 flex items-baseline gap-6 border-t border-rule pt-4 font-mono">
                  <div>
                    <span className="text-2xl font-bold text-ink">{profile?.sgpa || '9.96'}</span>
                    <span className="ml-1.5 text-[10px] uppercase text-subtle">SGPA</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-ink">{profile?.cgpa || '9.50'}</span>
                    <span className="ml-1.5 text-[10px] uppercase text-subtle">CGPA</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-surface p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    Direction
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    {profile?.professionalGoals ||
                      'To build reliable, scalable software products and empower decision-making through clear, accurate data analysis.'}
                  </p>
                </div>
                <p className="mt-5 border-t border-rule pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  Open to Internships &amp; Collaborations
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

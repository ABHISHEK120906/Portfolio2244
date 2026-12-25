import { useEffect, useState } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { apiFetch } from '../api/client';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { GlobalUniverseCanvas } from '../components/three/GlobalUniverseCanvas';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { TwoWorldsSection } from '../components/sections/TwoWorldsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { JobSimulationsSection } from '../components/sections/JobSimulationsSection';
import { AcademicRecordsSection } from '../components/sections/AcademicRecordsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { ContactSection } from '../components/sections/ContactSection';
import type { GitHubSummary, PortfolioPayload } from '../types/portfolio';

export function HomePage() {
  const [data, setData] = useState<PortfolioPayload | null>(null);
  const [github, setGithub] = useState<GitHubSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPortfolio = async () => {
    setLoading(true);
    setError(null);
    try {
      const portfolioRes = await apiFetch<PortfolioPayload>('/api/portfolio');
      setData(portfolioRes);

      // Load GitHub REST API data independently so slow GitHub responses never block page render
      apiFetch<GitHubSummary>('/api/github')
        .then(setGithub)
        .catch(() => setGithub(null));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the portfolio API.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-5">
        <div className="h-10 w-10 animate-spin border border-white/15 border-t-sky-300" />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.26em] text-zinc-400">
          Loading My Digital Universe
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-5 text-center">
        <div className="glass-panel max-w-md p-8">
          <AlertTriangle className="mx-auto h-8 w-8 text-amber-400" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-white">
            Portfolio API Unavailable
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {error || 'No data returned from the backend API.'}
          </p>
          <p className="mt-3 font-mono text-[11px] text-zinc-500">
            Verify that the Express backend and Neon PostgreSQL database are running and configured.
          </p>
          <button
            type="button"
            onClick={loadPortfolio}
            className="mt-6 inline-flex items-center gap-2 bg-zinc-100 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-obsidian-950 hover:bg-sky-200"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-obsidian-950 text-zinc-100">
      <GlobalUniverseCanvas />
      <Navbar />
      <main className="relative z-10">
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <TwoWorldsSection
          skills={data.skills}
          analytics={data.analytics}
          github={github}
        />
        <ProjectsSection projects={data.projects} />
        <CertificationsSection
          certifications={data.certifications.filter(
            (c) =>
              !c.issuer.toLowerCase().includes('forage') &&
              !c.title.toLowerCase().includes('job simulation')
          )}
        />
        <JobSimulationsSection
          simulations={data.certifications.filter(
            (c) =>
              c.issuer.toLowerCase().includes('forage') ||
              c.title.toLowerCase().includes('job simulation')
          )}
        />
        <AcademicRecordsSection
          profile={data.profile}
          education={data.education}
          academicRecords={data.academicRecords ?? []}
          achievements={data.experiences.filter((e) => e.type === 'ACHIEVEMENT')}
        />
        <ExperienceSection
          experiences={data.experiences}
          certifications={data.certifications.filter(
            (c) =>
              !c.issuer.toLowerCase().includes('forage') &&
              !c.title.toLowerCase().includes('job simulation')
          )}
        />
        <ResumeSection profile={data.profile} />
        <ContactSection profile={data.profile} />
      </main>
      <div className="relative z-10">
        <Footer profile={data.profile} />
      </div>
    </div>
  );
}


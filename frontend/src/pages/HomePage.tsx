import { useEffect, useState } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { apiFetch } from '../api/client';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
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
      <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-5">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-rule border-t-accent" />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-muted">
          Loading Editorial Portfolio
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-5 text-center">
        <div className="editorial-card max-w-md p-8 shadow-editorialSoft">
          <AlertTriangle className="mx-auto h-8 w-8 text-accent" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
            Portfolio API Unavailable
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {error || 'No data returned from the backend API.'}
          </p>
          <p className="mt-3 font-mono text-[11px] text-muted">
            Verify that the Express backend and Neon PostgreSQL database are running and configured.
          </p>
          <button
            type="button"
            onClick={loadPortfolio}
            className="btn-editorial-primary mt-6 inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.15em]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const courseCertificates = data.certifications.filter(
    (c) =>
      !c.issuer.toLowerCase().includes('forage') &&
      !c.title.toLowerCase().includes('job simulation')
  );

  const jobSimulations = data.certifications.filter(
    (c) =>
      c.issuer.toLowerCase().includes('forage') ||
      c.title.toLowerCase().includes('job simulation')
  );

  return (
    <div className="relative min-h-screen bg-paper text-ink">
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
        <CertificationsSection certifications={courseCertificates} />
        <JobSimulationsSection simulations={jobSimulations} />
        <AcademicRecordsSection
          profile={data.profile}
          education={data.education}
          academicRecords={data.academicRecords ?? []}
          achievements={data.experiences.filter((e) => e.type === 'ACHIEVEMENT')}
        />
        <ExperienceSection
          experiences={data.experiences}
          certifications={courseCertificates}
        />
        <ResumeSection profile={data.profile} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}

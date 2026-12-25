import { useEffect, useState } from 'react';
import { Menu, X, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'simulations', label: 'Simulations' },
  { id: 'academics', label: 'Academics' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-obsidian-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-100"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/[0.03] font-display text-xs font-semibold tracking-normal transition-colors group-hover:border-sky-300/60">
            AM
          </span>
          <span className="hidden text-zinc-300 transition-colors group-hover:text-white sm:inline">
            My Digital Universe
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative whitespace-nowrap px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors xl:px-2.5 xl:text-[11px] xl:tracking-[0.14em] ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
                {isActive && <span className="absolute inset-x-2 -bottom-px h-px bg-sky-300" />}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            title="Admin Dashboard"
            className="hidden items-center gap-1.5 border border-white/[0.1] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-100 sm:inline-flex"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.12] text-zinc-200 transition-colors hover:border-white/30 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/[0.08] bg-obsidian-950/98 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-5 py-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`border-l px-3 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'border-sky-300 bg-white/[0.04] text-white'
                      : 'border-white/[0.06] text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 mt-2 inline-flex items-center justify-center gap-2 border border-white/[0.12] px-3 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-300"
            >
              <Lock className="h-3.5 w-3.5" />
              Admin Portal
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

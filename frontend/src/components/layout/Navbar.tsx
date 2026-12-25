import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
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
      { rootMargin: '-32% 0px -56% 0px', threshold: [0.08, 0.3, 0.6] }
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
          ? 'border-b border-rule bg-paper/95 backdrop-blur-md shadow-editorialSoft'
          : 'border-b border-rule/60 bg-paper/80 backdrop-blur-sm'
      }`}
    >
      {/* Editorial Reading Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink bg-ink font-display text-sm font-semibold italic text-paper transition-colors group-hover:border-accent group-hover:bg-accent">
            A
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:inline">
            Abhishek<span className="text-accent">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary navigation">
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
                className={`relative whitespace-nowrap px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors xl:px-2.5 xl:text-[11px] xl:tracking-[0.13em] ${
                  isActive ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-2 -bottom-px h-[2px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin"
            title="Admin Dashboard"
            className="hidden items-center gap-1.5 border border-rule bg-surface px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink sm:inline-flex"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule bg-paper shadow-editorial lg:hidden">
          <nav className="mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-5 py-4" aria-label="Mobile navigation">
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
                  className={`border-l-2 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'border-accent bg-surface font-medium text-ink'
                      : 'border-rule text-muted hover:border-slateEd hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 mt-2 inline-flex items-center justify-center gap-2 border border-ink bg-ink px-3 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-paper"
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

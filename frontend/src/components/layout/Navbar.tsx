import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Lock, Menu, X } from 'lucide-react';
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
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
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
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-rule transition-colors duration-200 ${
        scrolled ? 'bg-surface/95 backdrop-blur-md' : 'bg-surface'
      }`}
    >
      {/* Thin black reading progress rule */}
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-ink"
      />

      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center bg-ink text-[10px] font-semibold text-surface">
            AM
          </span>
          <span className="hidden sm:inline">Abhishek Mutthalkar</span>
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
                className={`relative whitespace-nowrap px-2 py-1 font-mono text-[10px] uppercase tracking-[0.11em] transition-colors xl:px-2.5 ${
                  isActive ? 'font-medium text-ink' : 'text-subtle hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="bw-nav-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-x-2 -bottom-[17px] h-[2px] bg-ink"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/admin"
            title="Admin Dashboard"
            className="hidden items-center gap-1.5 border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:bg-ink hover:text-surface sm:inline-flex"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule bg-surface lg:hidden">
          <nav className="grid grid-cols-2 gap-1 px-5 py-4" aria-label="Mobile navigation">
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
                  className={`border-l-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
                    isActive
                      ? 'border-ink bg-paper font-medium text-ink'
                      : 'border-rule text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 mt-2 inline-flex items-center justify-center gap-2 bg-ink px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-surface"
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

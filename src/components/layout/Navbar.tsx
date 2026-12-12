import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

export interface NavbarProps {
  activeRoute?: 'home' | 'resq-net' | 'uav-drone';
  onNavigateHome?: (sectionId?: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeRoute = 'home', onNavigateHome }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const isHomeRoute = activeRoute === 'home';

  // Keep Projects highlighted when viewing a dedicated project page
  useEffect(() => {
    if (!isHomeRoute) {
      setActiveId('projects');
    }
  }, [isHomeRoute]);

  // Track header scroll elevation and top/bottom scroll-spy edge cases
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 16);

      if (!isHomeRoute) return;

      if (scrollY < 100) {
        setActiveId('home');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId('contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomeRoute]);

  // Scroll-spy using IntersectionObserver for all navigation sections on the home view
  useEffect(() => {
    if (!isHomeRoute) return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size > 0) {
          let bestId = '';
          let bestRatio = -1;
          for (const item of NAV_ITEMS) {
            const ratio = visibleMap.get(item.id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = item.id;
            }
          }
          if (bestId) {
            setActiveId(bestId);
          }
        }
      },
      {
        rootMargin: '-18% 0px -58% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHomeRoute]);

  // Close mobile menu on Escape key or desktop resize
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setMobileMenuOpen(false);
    if (!isHomeRoute && onNavigateHome) {
      event.preventDefault();
      setActiveId(sectionId);
      onNavigateHome(sectionId);
      return;
    }
    setActiveId(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-slate-800/80 bg-[#06080D]/85 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.85)] backdrop-blur-md'
          : 'border-b border-slate-800/40 bg-[#06080D]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Precision Brand Mark */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          aria-label="Madheshwaran A.K. — Back to top"
          className="group inline-flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-md border border-cyan-400/30 bg-[#0B0F17] font-mono text-xs font-semibold tracking-wider text-cyan-300 transition-colors group-hover:border-cyan-400/60 group-hover:bg-cyan-500/10">
            {profile.initials}
            <span
              className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-slate-100 uppercase">
              MK <span className="text-cyan-400">//</span> ECE
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase sm:inline">
              {profile.name}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-md px-3 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:bg-slate-800/45 hover:text-slate-50'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute right-2.5 bottom-0.5 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-electric-500 to-cyan-400"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Resume Download + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumePath}
            download="Madheshwaran_AK_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium tracking-wide text-cyan-200 transition-all hover:border-cyan-400/70 hover:bg-cyan-500/20 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/80 bg-[#0B0F17] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Slide-Down Menu */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#080C14]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200'
                        : 'border-transparent text-slate-300 hover:border-slate-800 hover:bg-slate-900/70 hover:text-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <div className="mt-3 border-t border-slate-800/80 pt-3">
                <a
                  href={profile.resumePath}
                  download="Madheshwaran_AK_Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

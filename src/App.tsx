import { lazy, Suspense, useCallback, useEffect, useState, type MouseEvent } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ContactSection } from '@/components/sections/ContactSection';

const ResQNetPage = lazy(() =>
  import('@/pages/ResQNetPage').then((mod) => ({ default: mod.ResQNetPage })),
);
const UavDronePage = lazy(() =>
  import('@/pages/UavDronePage').then((mod) => ({ default: mod.UavDronePage })),
);

type ActiveRoute = 'home' | 'resq-net' | 'uav-drone';

const ROUTE_TITLES: Record<ActiveRoute, string> = {
  home: 'Madheshwaran A.K. | Electronics & EV Hardware Engineer',
  'resq-net': 'ResQ-Net (AegisMesh) | Madheshwaran A.K. — Embedded & RF Systems',
  'uav-drone': 'UAV Drone (F450) | Madheshwaran A.K. — Aerial Survey & Monitoring',
};

function parseRouteFromHash(hash: string): ActiveRoute {
  const normalized = hash.trim().toLowerCase().replace(/\/+$/, '');
  if (normalized === '#/projects/resq-net') {
    return 'resq-net';
  }
  if (normalized === '#/projects/uav-drone') {
    return 'uav-drone';
  }
  return 'home';
}

function scrollToSectionAfterMount(sectionId?: string) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(() =>
    parseRouteFromHash(window.location.hash),
  );

  // Sync route on browser Back/Forward or direct hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      if (nextHash.trim().toLowerCase() === '#main-content') {
        return;
      }
      const nextRoute = parseRouteFromHash(nextHash);
      setActiveRoute((prevRoute) => {
        if (nextRoute !== 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        } else if (prevRoute !== 'home') {
          const cleanSectionId = nextHash.replace(/^#\/?/, '').trim();
          const isSectionAnchor =
            cleanSectionId.length > 0 && !cleanSectionId.includes('/');
          scrollToSectionAfterMount(isSectionAnchor ? cleanSectionId : undefined);
        }
        return nextRoute;
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title cleanly per active route
  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute];
  }, [activeRoute]);

  const handleOpenProjectPage = useCallback((route: string) => {
    const normalizedHash = route.startsWith('#') ? route : `#${route}`;
    const nextRoute = parseRouteFromHash(normalizedHash);
    if (window.location.hash !== normalizedHash) {
      window.location.hash = normalizedHash;
    }
    setActiveRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateHome = useCallback((sectionId?: string) => {
    setActiveRoute('home');
    if (sectionId) {
      const nextHash = `#${sectionId}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      scrollToSectionAfterMount(sectionId);
    } else {
      if (window.location.hash) {
        window.history.pushState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`,
        );
      }
      scrollToSectionAfterMount(undefined);
    }
  }, []);

  const handleSkipToContent = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const mainEl = document.getElementById('main-content');
      if (mainEl) {
        mainEl.focus();
        mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06080D] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Accessible Skip-to-Content Link */}
        <a
          href="#main-content"
          onClick={handleSkipToContent}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#06080D] focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar
          activeRoute={activeRoute}
          onNavigateHome={handleNavigateHome}
        />

        {activeRoute === 'resq-net' ? (
          <main id="main-content" tabIndex={-1} className="relative focus:outline-none">
            <Suspense
              fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-[#06080D] font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                  Loading ResQ-Net (AegisMesh) Engineering Dossier...
                </div>
              }
            >
              <ResQNetPage onNavigateHome={handleNavigateHome} />
            </Suspense>
          </main>
        ) : activeRoute === 'uav-drone' ? (
          <main id="main-content" tabIndex={-1} className="relative focus:outline-none">
            <Suspense
              fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-[#06080D] font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                  Loading F450 UAV Engineering Dossier...
                </div>
              }
            >
              <UavDronePage onNavigateHome={handleNavigateHome} />
            </Suspense>
          </main>
        ) : (
          <main id="main-content" tabIndex={-1} className="relative focus:outline-none">
            <HeroSection />
            <div className="hairline-divider" aria-hidden="true" />
            <AboutSection />
            <div className="hairline-divider" aria-hidden="true" />
            <SkillsSection />
            <div className="hairline-divider" aria-hidden="true" />
            <ProjectsSection onOpenProjectPage={handleOpenProjectPage} />
            <div className="hairline-divider" aria-hidden="true" />
            <ExperienceSection />
            <div className="hairline-divider" aria-hidden="true" />
            <AchievementsSection />
            <div className="hairline-divider" aria-hidden="true" />
            <EducationSection />
            <div className="hairline-divider" aria-hidden="true" />
            <ResumeSection />
            <div className="hairline-divider" aria-hidden="true" />
            <ContactSection />
          </main>
        )}

        <Footer />
      </div>
    </MotionConfig>
  );
}

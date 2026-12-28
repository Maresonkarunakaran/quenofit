import { useCallback, useEffect, useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OneScreenShowcase from './components/OneScreenShowcase';
import PainPoints from './components/PainPoints';
import ImpactStats from './components/ImpactStats';
import FeaturesBento from './components/FeaturesBento';
import RoleSwitcher from './components/RoleSwitcher';
import HowItWorks from './components/HowItWorks';
import PricingSection from './components/PricingSection';
import { FaqSection, PrivacyPromise } from './components/SecurityAndFaq';
import FinalCtaFooter from './components/FinalCtaFooter';
import { Reveal } from './components/ui/reveal';

const VALID_ROUTES = new Set([
  '/',
  '/features',
  '/who-uses-it',
  '/how-it-works',
  '/pricing',
  '/faq',
]);

function normalizePath(path) {
  if (!path) return '/';
  const cleaned = path.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(cleaned) ? cleaned : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [preselectedPlan, setPreselectedPlan] = useState(null);
  const [isHeroSettled, setIsHeroSettled] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) !== '/' : false
  );
  const [isTransitionLocked, setIsTransitionLocked] = useState(false);

  useEffect(() => {
    if (currentPath !== '/') {
      setIsHeroSettled(true);
      setIsTransitionLocked(false);
      return;
    }

    if (isHeroSettled) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    let touchStartX = 0;
    let touchStartY = 0;

    const triggerHeroTransition = () => {
      setIsTransitionLocked(true);
      setIsHeroSettled(true);
    };

    const handleWheel = (e) => {
      if (e.deltaY > 0 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        triggerHeroTransition();
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length === 1) {
        const dy = touchStartY - e.touches[0].clientY;
        const dx = Math.abs(touchStartX - e.touches[0].clientX);
        if (dy > 16 && dy > dx) {
          e.preventDefault();
          triggerHeroTransition();
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        triggerHeroTransition();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentPath, isHeroSettled]);

  // Hold scroll briefly after Stage 1 -> Stage 2 starts so hard trackpad/mouse
  // momentum does not skip past or shake the Hero section while it smoothly reveals.
  useEffect(() => {
    if (!isTransitionLocked) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const preventDefault = (e) => {
      e.preventDefault();
    };
    const preventScrollKeys = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventDefault, { passive: false });
    window.addEventListener('touchmove', preventDefault, { passive: false });
    window.addEventListener('keydown', preventScrollKeys);

    const unlockTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setIsTransitionLocked(false);
    }, 1000);

    return () => {
      clearTimeout(unlockTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', preventDefault);
      window.removeEventListener('touchmove', preventDefault);
      window.removeEventListener('keydown', preventScrollKeys);
    };
  }, [isTransitionLocked]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path) => {
    const next = normalizePath(path);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    setIsHeroSettled(next !== '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToDemo = (planName = null) => {
    if (planName) {
      setPreselectedPlan(planName);
    }
    const el = document.getElementById('demo-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPageContent = () => {
    switch (currentPath) {
      case '/features':
        return (
          <Reveal key="features" immediate>
            <FeaturesBento />
          </Reveal>
        );
      case '/who-uses-it':
        return (
          <div key="who-uses-it">
            <Reveal immediate>
              <RoleSwitcher />
            </Reveal>
            <Reveal>
              <PrivacyPromise />
            </Reveal>
          </div>
        );
      case '/how-it-works':
        return (
          <Reveal key="how-it-works" immediate>
            <HowItWorks />
          </Reveal>
        );
      case '/pricing':
        return (
          <Reveal key="pricing" immediate>
            <PricingSection onSelectPlan={(plan) => scrollToDemo(plan)} />
          </Reveal>
        );
      case '/faq':
        return (
          <div key="faq">
            <Reveal immediate>
              <FaqSection />
            </Reveal>
            <Reveal>
              <PrivacyPromise />
            </Reveal>
          </div>
        );
      case '/':
      default:
        return (
          <div key="home">
            <HeroSection
              onBookDemo={() => scrollToDemo()}
              onSeeHowItWorks={() => navigate('/how-it-works')}
              isHeroSettled={isHeroSettled}
              onEnterHero={() => {
                setIsTransitionLocked(true);
                setIsHeroSettled(true);
              }}
            />
            <Reveal>
              <OneScreenShowcase
                onBookDemo={() => scrollToDemo()}
                onViewPricing={() => navigate('/pricing')}
              />
            </Reveal>
            <Reveal>
              <PainPoints />
            </Reveal>
            <Reveal>
              <ImpactStats
                onBookDemo={() => scrollToDemo()}
                onSeePricing={() => navigate('/pricing')}
              />
            </Reveal>
          </div>
        );
    }
  };

  return (
    <LayoutGroup>
      <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F4F7F5] text-[#0B1F17]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onBookDemo={() => scrollToDemo()}
        showNavbar={currentPath !== '/' || isHeroSettled}
      />

      <main className={`flex-1 ${currentPath !== '/' ? 'pt-20 lg:pt-24' : ''}`}>
        {renderPageContent()}
      </main>

      <FinalCtaFooter preselectedPlan={preselectedPlan} onNavigate={navigate} />
      </div>
    </LayoutGroup>
  );
}

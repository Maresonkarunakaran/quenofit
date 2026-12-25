import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CreditCard,
  HelpCircle,
  Home,
  ListChecks,
  Sparkles,
  Users,
} from 'lucide-react';
import { TubelightNavbar } from './ui/tubelight-navbar';
import { QuenofitAnimatedMark } from './ui/quenofit-logo';

export const QUENOFIT_NAV_ITEMS = [
  { name: 'Home', url: '/', icon: Home },
  { name: 'Features', url: '/features', icon: Sparkles },
  { name: 'Who Uses It', url: '/who-uses-it', icon: Users },
  { name: 'How It Works', url: '/how-it-works', icon: ListChecks },
  { name: 'Pricing', url: '/pricing', icon: CreditCard },
  { name: 'FAQ', url: '/faq', icon: HelpCircle },
];

export function QuenofitLogo({ dark = false, onNavigate }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="/"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate('/');
        }
      }}
      className="inline-flex items-center gap-2.5 rounded-lg group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
    >
      <QuenofitAnimatedMark dark={dark} isHovered={isHovered} className="h-10 w-auto" />
      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-[#0F141A]'
          }`}
        >
          QUENO<span className="text-[#DC2626]">FIT</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wider uppercase ${
            dark ? 'text-slate-400' : 'text-[#64748B]'
          }`}
        >
          by Quenoxa
        </span>
      </div>
    </a>
  );
}

export default function Navbar({
  currentPath,
  onNavigate,
  onBookDemo,
  onLoginClick,
  showLogo = true,
}) {
  const activeItem =
    QUENOFIT_NAV_ITEMS.find((item) => item.url === currentPath) || QUENOFIT_NAV_ITEMS[0];

  const handleNavItem = (item) => {
    onNavigate(item.url);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Left: QUENOFIT Brand Mark (hidden at top of Home Hero, appears on scroll) */}
          <div className="flex items-center min-h-[40px]">
            <AnimatePresence>
              {showLogo && (
                <motion.div
                  key="header-logo"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <QuenofitLogo onNavigate={onNavigate} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: Desktop Dumbbell Navbar Pill */}
          <div className="hidden md:flex justify-center">
            <TubelightNavbar
              items={QUENOFIT_NAV_ITEMS}
              activeTab={activeItem.name}
              onNavigate={handleNavItem}
              layoutId="dumbbell-desktop"
            />
          </div>

          {/* Right: Companion Actions (Mobile keeps Demo CTA clean) */}
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onLoginClick}
              className="hidden sm:inline-flex h-10 items-center rounded-full border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F141A] transition-colors hover:border-[#64748B] hover:bg-[#F8FAFC]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full bg-[#DC2626] px-4 sm:px-5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dumbbell Dock */}
      <div className="md:hidden">
        <TubelightNavbar
          items={QUENOFIT_NAV_ITEMS}
          activeTab={activeItem.name}
          onNavigate={handleNavItem}
          layoutId="dumbbell-mobile"
        />
      </div>
    </>
  );
}

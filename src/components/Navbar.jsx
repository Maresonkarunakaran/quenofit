import { motion } from 'framer-motion';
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
  return (
    <a
      href="/"
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate('/');
        }
      }}
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
    >
      <QuenofitAnimatedMark dark={dark} className="h-10 w-auto" />
      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-[#0B1F17]'
          }`}
        >
          QUENO<span className={dark ? 'text-[#A6FF00]' : 'text-[#14532D]'}>FIT</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wider uppercase ${
            dark ? 'text-[#D4FF80]/80' : 'text-[#5D6B62]'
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
  showNavbar = true,
}) {
  if (!showNavbar) {
    return null;
  }

  const activeItem =
    QUENOFIT_NAV_ITEMS.find((item) => item.url === currentPath) || QUENOFIT_NAV_ITEMS[0];

  const handleNavItem = (item) => {
    onNavigate(item.url);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="sticky top-0 z-40 w-full border-b border-[#E1E8E4] bg-white/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Left: QUENOFIT Brand Mark (travels smoothly from Hero center) */}
          <div className="flex items-center min-h-[40px]">
            <motion.div
              layoutId="quenofit-brand"
              transition={{ type: 'spring', stiffness: 150, damping: 24, mass: 0.9 }}
            >
              <QuenofitLogo onNavigate={onNavigate} />
            </motion.div>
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
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onLoginClick}
              className="hidden sm:inline-flex h-10 items-center whitespace-nowrap rounded-full border border-[#E1E8E4] bg-white px-4 text-sm font-semibold text-[#0B1F17] transition-colors hover:border-[#14532D] hover:bg-[#F4F7F5]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#A6FF00] px-4 sm:px-5 text-xs sm:text-sm font-extrabold text-[#0B1F17] shadow-sm transition-colors hover:bg-[#BCFF33]"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            </button>
          </div>
        </div>
      </motion.header>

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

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
      className="inline-flex items-center gap-2.5 rounded-lg group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F141A] border border-[#1E293B] shadow-sm">
        <span className="h-3.5 w-3.5 rounded-sm bg-[#DC2626] rotate-45 transition-transform duration-200 group-hover:rotate-90" />
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#DC2626] ring-2 ring-white" />
      </span>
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

export default function Navbar({ currentPath, onNavigate, onBookDemo, onLoginClick }) {
  const activeItem =
    QUENOFIT_NAV_ITEMS.find((item) => item.url === currentPath) || QUENOFIT_NAV_ITEMS[0];

  const handleNavItem = (item) => {
    onNavigate(item.url);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: QUENOFIT Brand Mark */}
          <QuenofitLogo onNavigate={onNavigate} />

          {/* Center: Desktop Dumbbell Navbar Pill */}
          <div className="hidden md:block">
            <TubelightNavbar
              items={QUENOFIT_NAV_ITEMS}
              activeTab={activeItem.name}
              onNavigate={handleNavItem}
              layoutId="dumbbell-desktop"
            />
          </div>

          {/* Right: Companion Actions (Mobile keeps Logo + Demo CTA clean) */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onLoginClick}
              className="hidden sm:inline-flex h-10 items-center rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F141A] transition-colors hover:border-[#64748B] hover:bg-[#F8FAFC]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 sm:px-4 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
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

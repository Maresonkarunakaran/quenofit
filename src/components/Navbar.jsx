import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CreditCard,
  HelpCircle,
  ListChecks,
  Sparkles,
  Users,
} from 'lucide-react';
import { TubelightNavbar } from './ui/tubelight-navbar';

const QUENOFIT_NAV_ITEMS = [
  { name: 'Features', url: '#features', icon: Sparkles },
  { name: 'Who Uses It', url: '#who-uses-it', icon: Users },
  { name: 'How It Works', url: '#how-it-works', icon: ListChecks },
  { name: 'Pricing', url: '#pricing', icon: CreditCard },
  { name: 'FAQ', url: '#faq', icon: HelpCircle },
];

export function QuenofitLogo({ dark = false }) {
  return (
    <a
      href="#"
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

export default function Navbar({ onBookDemo, onLoginClick }) {
  const [activeTab, setActiveTab] = useState('Features');

  useEffect(() => {
    const sectionEntries = QUENOFIT_NAV_ITEMS.map((item) => ({
      name: item.name,
      el: document.querySelector(item.url),
    })).filter((entry) => entry.el !== null);

    if (sectionEntries.length === 0) return undefined;

    const handleScroll = () => {
      const scrollOffset = window.scrollY + 180;
      let current = QUENOFIT_NAV_ITEMS[0].name;

      for (const entry of sectionEntries) {
        if (entry.el && entry.el.offsetTop <= scrollOffset) {
          current = entry.name;
        }
      }
      setActiveTab(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 -mb-20">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/80 px-3.5 py-2.5 shadow-[0_8px_28px_-6px_rgba(15,20,26,0.22)] backdrop-blur-lg sm:px-5">
          {/* Left: QUENOFIT Brand Mark */}
          <QuenofitLogo />

          {/* Center: Desktop Tubelight Pill */}
          <div className="hidden md:block">
            <TubelightNavbar
              items={QUENOFIT_NAV_ITEMS}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Right: Companion Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLoginClick}
              className="flex h-9 items-center rounded-full border border-[#E2E8F0] bg-white px-3.5 text-xs font-semibold text-[#0F141A] transition-colors hover:border-[#64748B] hover:bg-[#F8FAFC] sm:h-10 sm:px-4 sm:text-[13.5px]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="flex h-9 items-center gap-1.5 rounded-full bg-[#DC2626] px-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] sm:h-10 sm:px-4 sm:text-[13.5px]"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="hidden h-3.5 w-3.5 sm:inline" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Tubelight Dock (outside backdrop-blur header so fixed anchors to viewport) */}
      <div className="md:hidden">
        <TubelightNavbar
          items={QUENOFIT_NAV_ITEMS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
    </>
  );
}

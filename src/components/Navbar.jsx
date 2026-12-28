import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { QuenofitAnimatedMark } from './ui/quenofit-logo';

export const QUENOFIT_NAV_ITEMS = [
  { name: 'Home', url: '/' },
  { name: 'Features', url: '/features' },
  { name: 'Who Uses It', url: '/who-uses-it' },
  { name: 'How It Works', url: '/how-it-works' },
  { name: 'Pricing', url: '/pricing' },
  { name: 'FAQ', url: '/faq' },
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
      <QuenofitAnimatedMark dark={dark} className="h-8 sm:h-9 w-auto" />
      <div className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-[#0B1F17]'
          }`}
        >
          QUENO<span className={dark ? 'text-[#A6FF00]' : 'text-[#14532D]'}>FIT</span>
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-medium tracking-wider uppercase ${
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isJoined, setIsJoined] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsJoined(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!showNavbar) {
    return null;
  }

  const handleNavClick = (e, url) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(url);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-3 sm:px-6 lg:px-10 lg:py-4"
      >
        {/* Desktop 3-Pill Floating Navbar (Separates at top, Joins together on scroll down) */}
        <div
          className={`mx-auto hidden max-w-7xl lg:flex items-center ${
            isJoined ? 'justify-center gap-2' : 'justify-between gap-3'
          }`}
        >
          {/* Left Floating Logo Pill */}
          <motion.div
            layout
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex h-[52px] items-center rounded-[20px] bg-white px-4 shadow-[0_8px_20px_rgba(11,31,23,0.08)] border border-[#E1E8E4]/70"
          >
            <motion.div
              layoutId="quenofit-brand"
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <QuenofitLogo onNavigate={onNavigate} />
            </motion.div>
          </motion.div>

          {/* Center Floating Navigation Pill */}
          <motion.nav
            layout
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Primary"
            className="pointer-events-auto flex h-[52px] items-center gap-0.5 rounded-[20px] bg-white p-[5px] shadow-[0_8px_20px_rgba(11,31,23,0.08)] border border-[#E1E8E4]/70"
          >
            {QUENOFIT_NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.url;
              return (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={(e) => handleNavClick(e, item.url)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-[42px] items-center whitespace-nowrap rounded-[15px] px-3.5 text-[14px] font-medium transition-all ${
                    isActive
                      ? 'bg-[#F4F7F5] font-bold text-[#0B1F17] ring-1 ring-[#14532D]/20'
                      : 'text-[#5D6B62] hover:bg-[#F4F7F5]/70 hover:text-[#0B1F17]'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </motion.nav>

          {/* Right Floating Actions */}
          <motion.div
            layout
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2"
          >
            <button
              type="button"
              onClick={onLoginClick}
              className="inline-flex h-[52px] items-center whitespace-nowrap rounded-[16px] border border-[#E1E8E4]/80 bg-white px-4 text-[14px] font-semibold text-[#0B1F17] shadow-[0_8px_20px_rgba(11,31,23,0.06)] transition-colors hover:bg-[#F4F7F5]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex h-[52px] items-center gap-2 whitespace-nowrap rounded-[16px] border border-[#A6FF00]/35 bg-gradient-to-br from-[#0B1F17] via-[#103824] to-[#14532D] px-5 text-[14px] font-bold text-[#A6FF00] shadow-[0_12px_28px_rgba(11,31,23,0.24)] transition-all hover:brightness-110"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </motion.div>
        </div>

        {/* Mobile Single Translucent Pill Bar */}
        <div className="pointer-events-auto mx-auto flex lg:hidden h-[60px] items-center justify-between gap-2 rounded-[20px] border border-[#E1E8E4] bg-white/95 px-3.5 shadow-[0_8px_24px_rgba(11,31,23,0.12)] backdrop-blur-xl">
          <motion.div
            layoutId="quenofit-brand-mobile"
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <QuenofitLogo onNavigate={onNavigate} />
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F4F7F5] text-[#0B1F17] transition-colors hover:bg-[#E1E8E4]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Floating Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-[#0B1F17]/35 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-4 top-[82px] z-40 rounded-[24px] border border-[#E1E8E4] bg-white p-3 shadow-[0_20px_45px_rgba(11,31,23,0.18)] lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="divide-y divide-[#E1E8E4]">
                {QUENOFIT_NAV_ITEMS.map((item) => {
                  const isActive = currentPath === item.url;
                  return (
                    <a
                      key={item.url}
                      href={item.url}
                      onClick={(e) => handleNavClick(e, item.url)}
                      className={`flex items-center justify-between px-3 py-3.5 text-[15px] font-semibold transition-colors ${
                        isActive ? 'text-[#14532D] font-bold' : 'text-[#0B1F17]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="h-4 w-4 text-[#5D6B62]" />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-3 grid grid-cols-2 gap-2.5 pt-3 border-t border-[#E1E8E4]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLoginClick();
                  }}
                  className="flex h-12 items-center justify-center rounded-[14px] border border-[#E1E8E4] bg-[#F4F7F5] text-sm font-bold text-[#0B1F17]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookDemo();
                  }}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-[14px] bg-[#A6FF00] text-sm font-extrabold text-[#0B1F17] shadow-sm"
                >
                  <span>Book Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

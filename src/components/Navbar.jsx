import { useState } from 'react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';

const FEATURES_MEGA_MENU = [
  {
    heading: 'Daily Desk',
    links: [
      { title: 'Member & Plan Management', desc: 'Profiles, duplicate alerts & 1-click renewals', href: '#features' },
      { title: 'Safe QR & PIN Attendance', desc: 'Blocks expired plans & shared screenshots', href: '#features' },
    ],
  },
  {
    heading: 'Fees & Enquiries',
    links: [
      { title: 'Fees, Dues & Instant Bills', desc: 'Cash, UPI, Card & PDF receipts', href: '#features' },
      { title: 'Enquiry & Walk-In Follow-Up', desc: 'Track trials & convert leads easily', href: '#features' },
    ],
  },
  {
    heading: 'Coaching & Branches',
    links: [
      { title: 'Trainer & Workout Plans', desc: 'Assign members & daily schedules', href: '#features' },
      { title: 'Multi-Branch & Reports', desc: 'Switch branches & track collections', href: '#features' },
    ],
  },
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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 -mb-20">
      <header className="isolate relative flex h-16 items-center gap-4 rounded-2xl border border-white/60 px-4 shadow-[0_8px_28px_-6px_rgba(15,20,26,0.28)] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-white/75 before:backdrop-blur-lg before:backdrop-saturate-[1.8] sm:gap-6 sm:px-5">
        <QuenofitLogo />

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center">
            <li className="group/item relative">
              <button
                type="button"
                aria-haspopup="true"
                className="flex h-16 cursor-pointer items-center gap-1.5 px-3.5 text-sm font-semibold text-[#0F141A] transition-colors hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                Features
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover/item:rotate-180 group-focus-within/item:rotate-180" />
              </button>

              <div className="invisible absolute top-[calc(100%+6px)] left-0 z-20 grid w-max grid-cols-3 gap-x-2 rounded-2xl border border-white/70 bg-white/85 p-3 opacity-0 shadow-[0_18px_44px_-10px_rgba(15,20,26,0.3)] backdrop-blur-[18px] backdrop-saturate-[1.8] -translate-y-1.5 transition-[opacity,transform,visibility] duration-200 before:absolute before:inset-x-0 before:-top-2 before:h-2 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100">
                {FEATURES_MEGA_MENU.map((col) => (
                  <div key={col.heading}>
                    <h4 className="mb-1 px-3 pt-1 text-[11px] font-bold tracking-[0.12em] text-[#64748B] uppercase">
                      {col.heading}
                    </h4>
                    {col.links.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                      >
                        <span className="block text-[13.5px] font-semibold text-[#0F141A]">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#64748B]">{item.desc}</span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </li>

            <li>
              <a
                href="#who-uses-it"
                className="flex h-16 cursor-pointer items-center px-3.5 text-sm font-semibold text-[#0F141A] transition-colors hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                Who Uses It
              </a>
            </li>

            <li>
              <a
                href="#how-it-works"
                className="flex h-16 cursor-pointer items-center px-3.5 text-sm font-semibold text-[#0F141A] transition-colors hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                How It Works
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                className="flex h-16 cursor-pointer items-center px-3.5 text-sm font-semibold text-[#0F141A] transition-colors hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                Pricing
              </a>
            </li>

            <li>
              <a
                href="#faq"
                className="flex h-16 cursor-pointer items-center px-3.5 text-sm font-semibold text-[#0F141A] transition-colors hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        {/* Desktop Right CTAs */}
        <div className="ml-auto hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onLoginClick}
            className="flex h-10 items-center rounded-xl border border-[#E2E8F0] bg-white/80 px-4 text-[13.5px] font-semibold text-[#0F141A] transition-colors hover:border-[#64748B] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            Login
          </button>
          <button
            type="button"
            onClick={onBookDemo}
            className="flex h-10 items-center gap-1.5 rounded-xl bg-[#DC2626] px-4 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            Book Free Demo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="ml-auto inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/80 p-2 text-[#0F141A] md:hidden hover:bg-white"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_18px_44px_-10px_rgba(15,20,26,0.3)] backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {[
              { label: 'Features', href: '#features' },
              { label: 'Who Uses It', href: '#who-uses-it' },
              { label: 'How It Works', href: '#how-it-works' },
              { label: 'Pricing', href: '#pricing' },
              { label: 'FAQ', href: '#faq' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F141A] hover:bg-[#F8FAFC] hover:text-[#DC2626]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onLoginClick();
              }}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F141A]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDemo();
              }}
              className="w-full rounded-xl bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#B91C1C]"
            >
              Book Free Demo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

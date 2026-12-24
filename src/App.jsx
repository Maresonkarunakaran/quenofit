import { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PainPoints from './components/PainPoints';
import FeaturesBento from './components/FeaturesBento';
import RoleSwitcher from './components/RoleSwitcher';
import HowItWorks from './components/HowItWorks';
import PricingSection from './components/PricingSection';
import SecurityAndFaq from './components/SecurityAndFaq';
import FinalCtaFooter from './components/FinalCtaFooter';
import { Reveal } from './components/ui/reveal';

export default function App() {
  const [preselectedPlan, setPreselectedPlan] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const scrollToDemo = (planName = null) => {
    if (planName) {
      setPreselectedPlan(planName);
    }
    const el = document.getElementById('demo-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F141A]">
      <Navbar
        onBookDemo={() => scrollToDemo()}
        onLoginClick={() => setShowLoginModal(true)}
      />

      <main className="flex-1">
        <HeroSection onBookDemo={() => scrollToDemo()} />
        <Reveal>
          <PainPoints />
        </Reveal>
        <Reveal>
          <FeaturesBento />
        </Reveal>
        <Reveal>
          <RoleSwitcher />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <PricingSection onSelectPlan={(plan) => scrollToDemo(plan)} />
        </Reveal>
        <Reveal>
          <SecurityAndFaq />
        </Reveal>
        <FinalCtaFooter preselectedPlan={preselectedPlan} />
      </main>

      {/* Gym Login Modal */}
      {showLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <h3 id="login-modal-title" className="text-lg font-bold text-[#0F141A]">
                  QUENOFIT Gym Login
                </h3>
                <p className="text-xs text-[#64748B]">
                  For Gym Owners, Branch Managers, Trainers &amp; Members
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F141A]"
                aria-label="Close login modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setShowLoginModal(false);
                scrollToDemo();
              }}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                  Phone Number or Email
                </label>
                <input
                  type="text"
                  required
                  placeholder="owner@ironcoregym.in"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F141A] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#0F141A] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0F141A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B]"
              >
                Sign In
              </button>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                Your gym records stay private to your team
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

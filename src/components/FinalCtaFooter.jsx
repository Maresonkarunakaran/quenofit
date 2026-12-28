import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { QuenofitLogo } from './Navbar';
import { GradientBackground } from './GradientBackground';

export default function FinalCtaFooter({ preselectedPlan, onNavigate }) {
  const [formState, setFormState] = useState({
    gymName: '',
    ownerName: '',
    phone: '',
    branches: '1 Branch',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.gymName.trim() || !formState.ownerName.trim() || !formState.phone.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      {/* Final CTA Conversion Band */}
      <section
        id="demo-form"
        className="relative overflow-hidden bg-[#0B1F17] py-12 sm:py-14 text-white"
      >
        <GradientBackground className="pointer-events-none opacity-95" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A6FF00]/30 bg-[#14532D]/70 px-3 py-1 text-xs font-semibold text-[#D4FF80] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#A6FF00]" />
                Quick Same-Day Setup
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to Make Gym Management Effortless?
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-200">
                Book a quick 15-minute live demo of QUENOFIT. We’ll help import your current
                member list, set up your plans, and get your front desk running smoothly.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 max-w-md border-t border-white/15 pt-6 text-sm">
                <div>
                  <p className="text-2xl font-extrabold text-white tabular-nums">100%</p>
                  <p className="text-xs text-slate-300">Private to Your Gym</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white tabular-nums">&lt; 24h</p>
                  <p className="text-xs text-slate-300">Guided Onboarding</p>
                </div>
              </div>
            </div>

            {/* Inline Demo Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#14532D] bg-[#07140F]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
                {submitted ? (
                  <div className="py-8 text-center animate-fade-up">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#14532D] text-[#A6FF00]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">
                      Demo Request Received!
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      Thank you,{' '}
                      <span className="font-semibold text-white">{formState.ownerName}</span>. Our
                      team at Quenoxa Global Technologies will contact you on{' '}
                      <span className="font-semibold text-white tabular-nums">
                        {formState.phone}
                      </span>{' '}
                      for <span className="font-semibold text-white">{formState.gymName}</span> (
                      {formState.branches}).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          gymName: '',
                          ownerName: '',
                          phone: '',
                          branches: '1 Branch',
                        });
                      }}
                      className="mt-6 rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">Request a Free Demo</h3>
                      {preselectedPlan && (
                        <span className="rounded bg-[#A6FF00] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B1F17]">
                          Plan: {preselectedPlan}
                        </span>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="gymName"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Gym Name
                        </label>
                        <input
                          id="gymName"
                          type="text"
                          required
                          placeholder="e.g., IronCore Fitness"
                          value={formState.gymName}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, gymName: e.target.value }))
                          }
                          className="w-full rounded-lg border border-[#14532D] bg-[#0B1F17] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#A6FF00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ownerName"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Owner Name
                        </label>
                        <input
                          id="ownerName"
                          type="text"
                          required
                          placeholder="e.g., Vikram Mehta"
                          value={formState.ownerName}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, ownerName: e.target.value }))
                          }
                          className="w-full rounded-lg border border-[#14532D] bg-[#0B1F17] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#A6FF00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          WhatsApp / Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, phone: e.target.value }))
                          }
                          className="w-full rounded-lg border border-[#14532D] bg-[#0B1F17] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#A6FF00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="branches"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Number of Branches
                        </label>
                        <select
                          id="branches"
                          value={formState.branches}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, branches: e.target.value }))
                          }
                          className="w-full rounded-lg border border-[#14532D] bg-[#0B1F17] px-3.5 py-2.5 text-sm text-white focus:border-[#A6FF00] focus:outline-none"
                        >
                          <option value="1 Branch">1 Branch</option>
                          <option value="2–5 Branches">2–5 Branches</option>
                          <option value="6+ Branches">6+ Branches</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A6FF00] px-6 py-3.5 text-sm font-extrabold text-[#0B1F17] shadow-sm transition-all hover:bg-[#BCFF33]"
                    >
                      Request Free Demo
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#14532D] bg-[#07140F] pt-10 pb-24 md:pb-10 text-[#E1E8E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <QuenofitLogo dark onNavigate={onNavigate} />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Complete gym management software by{' '}
                <span className="font-semibold text-white">Quenoxa Global Technologies</span>. Built
                for independent gyms, fitness studios, and multi-branch gym chains.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Home', url: '/' },
                  { label: 'Features', url: '/features' },
                  { label: 'Who Uses It', url: '/who-uses-it' },
                  { label: 'How It Works', url: '/how-it-works' },
                  { label: 'Pricing', url: '/pricing' },
                  { label: 'FAQ', url: '/faq' },
                ].map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(link.url);
                        }
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Contact Quenoxa Global Technologies
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#A6FF00]" />
                  <span>sales@quenoxaglobal.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#A6FF00]" />
                  <span className="tabular-nums">+91 80 4123 9876</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6FF00]" />
                  <span>Bengaluru, Karnataka, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Quenoxa Global Technologies. All rights reserved.</p>
            <p>QUENOFIT — Complete Gym Management Software</p>
          </div>
        </div>
      </footer>
    </>
  );
}

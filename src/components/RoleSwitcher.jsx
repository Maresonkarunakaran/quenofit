import { useState } from 'react';
import { CheckCircle2, Lock, Shield } from 'lucide-react';
import { ROLE_TABS } from '../data/quenofitData';

export default function RoleSwitcher() {
  const [activeRoleId, setActiveRoleId] = useState('owner');
  const activeRole = ROLE_TABS.find((r) => r.id === activeRoleId) || ROLE_TABS[0];

  const toneClass = (tone) => {
    if (tone === 'green') return 'text-[#16A34A]';
    if (tone === 'red') return 'text-[#DC2626]';
    if (tone === 'amber') return 'text-[#D97706]';
    return 'text-[#0F141A]';
  };

  return (
    <section id="who-uses-it" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
            Who Uses It
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
            A Clear Screen for Every Person in Your Gym
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Click each tab below to see what your Gym Owner, Branch Manager, Trainers, and Members
            see when they log in.
          </p>
        </div>

        {/* Floating Pill Tabs */}
        <div className="mt-7 flex justify-center">
          <div
            role="tablist"
            aria-label="QUENOFIT User Views"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white p-1.5 shadow-[0_6px_20px_rgba(15,20,26,0.05)]"
          >
            {ROLE_TABS.map((role) => {
              const isActive = role.id === activeRoleId;
              return (
                <button
                  key={role.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveRoleId(role.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? 'bg-[#0F141A] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#0F141A]'
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel */}
        <div
          key={activeRole.id}
          role="tabpanel"
          className="mt-7 grid gap-6 rounded-3xl border border-[#E2E8F0]/80 bg-white p-6 shadow-[0_14px_40px_rgba(15,20,26,0.06)] sm:p-8 lg:grid-cols-12 animate-fade-up"
        >
          {/* Left: Access Scope & Restrictions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] border border-[#FEE2E2] px-3 py-1 text-xs font-bold text-[#DC2626]">
                <Shield className="h-3.5 w-3.5" />
                {activeRole.badge}
              </span>
              <h3 className="mt-4 text-2xl font-bold text-[#0F141A]">{activeRole.label} View</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                {activeRole.accessSummary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeRole.permissions.map((perm) => (
                  <li key={perm} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{perm}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <div className="flex items-start gap-2 text-xs font-medium text-[#1E293B]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                <span>{activeRole.restrictions}</span>
              </div>
            </div>
          </div>

          {/* Right: Live Preview */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#0F141A] px-4 py-3 text-white">
                <span className="text-xs font-semibold tracking-wide">
                  {activeRole.preview.header}
                </span>
                <span className="rounded bg-[#1E293B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {activeRole.label}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                  {activeRole.preview.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-[#E2E8F0] bg-white p-3"
                    >
                      <span className="block text-[11px] font-medium text-[#64748B]">
                        {metric.label}
                      </span>
                      <span
                        className={`mt-1 block text-lg font-extrabold tabular-nums ${toneClass(
                          metric.tone
                        )}`}
                      >
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Real Software UI Showcase */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                  {activeRole.desktopImage && (
                    <div className="w-full sm:flex-1 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] shadow-sm">
                      <img
                        src={activeRole.desktopImage}
                        alt={`${activeRole.label} desktop screen`}
                        className="w-full h-48 sm:h-56 object-cover object-top"
                      />
                    </div>
                  )}
                  {activeRole.mobileImage && (
                    <div
                      className={`shrink-0 overflow-hidden rounded-2xl border-2 border-[#0F141A] bg-[#0F141A] shadow-md ${
                        activeRole.desktopImage ? 'w-32 sm:w-36' : 'w-48 sm:w-56'
                      }`}
                    >
                      <img
                        src={activeRole.mobileImage}
                        alt={`${activeRole.label} mobile app screen`}
                        className={`w-full object-cover object-top ${
                          activeRole.desktopImage ? 'h-48 sm:h-56' : 'h-64 sm:h-72'
                        }`}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

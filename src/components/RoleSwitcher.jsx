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

        {/* Role Tabs */}
        <div
          role="tablist"
          aria-label="QUENOFIT User Views"
          className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-2.5"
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
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'bg-[#0F141A] text-white shadow-sm ring-2 ring-[#0F141A]/10'
                    : 'border border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#64748B]'
                }`}
              >
                {role.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          key={activeRole.id}
          role="tabpanel"
          className="mt-6 grid gap-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6 lg:grid-cols-12 animate-fade-up"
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

                <div className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden">
                  <div className="divide-y divide-[#E2E8F0]">
                    {activeRole.preview.rows.map((row) => (
                      <div
                        key={row.col1}
                        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#0F141A]">{row.col1}</p>
                          <p className="text-[#64748B]">{row.col2}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-[#1E293B] tabular-nums">{row.col3}</p>
                          <span className="inline-block mt-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-bold text-[#0F141A]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

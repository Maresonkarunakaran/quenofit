import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  QrCode,
  ShieldCheck,
  TrendingUp,
  Users,
  AlertCircle,
  IndianRupee,
  UserPlus,
} from 'lucide-react';
import { BRANCH_DASHBOARD_DATA } from '../data/quenofitData';
import { GradientBackground } from './GradientBackground';

export default function HeroSection({ onBookDemo }) {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const data = BRANCH_DASHBOARD_DATA[selectedBranch];

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-[#0F141A] text-white">
      <GradientBackground className="pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8 lg:pt-28 lg:pb-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              Complete Gym Management Software
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Run Your Entire Gym From{' '}
              <span className="text-red-400">One Simple Screen.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Say goodbye to paper registers and messy Excel sheets. Manage members, fees,
              attendance, trainers, and new enquiries across one or multiple branches—all in one
              place.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#B91C1C] active:scale-[0.99]"
              >
                Book a Free Demo
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                See How It Works
              </button>
            </div>

            {/* Trust Micro-Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-slate-200">
              <span className="inline-flex items-center gap-1.5 text-slate-100">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Works on Phone &amp; Laptop
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-100">
                <QrCode className="h-4 w-4 text-red-400" />
                Safe QR &amp; PIN Check-In
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-100">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Your Gym Data Stays Private
              </span>
            </div>
          </div>

          {/* Right Interactive Dashboard Mockup Column */}
          <div className="min-w-0 lg:col-span-6 relative">
            <div className="mb-3 flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5 shadow-sm">
              <img
                src="/images/hero-gym-floor.jpg"
                alt="Modern gym floor managed with QUENOFIT"
                className="h-14 w-20 sm:w-24 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#0F141A] leading-snug">
                  Built for Independent Gyms, Studios &amp; Multi-Branch Chains
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B] leading-snug">
                  Switch branches below to see live members, collections &amp; dues
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xl shadow-slate-900/10 overflow-hidden">
              {/* Mockup Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#0F141A] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                  </div>
                  <span className="ml-1 text-xs font-semibold tracking-wide text-slate-200">
                    Gym Owner Screen
                  </span>
                </div>

                {/* Branch Switcher Dropdown */}
                <div className="relative">
                  <Building2 className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <select
                    aria-label="Switch gym branch"
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="appearance-none rounded-md border border-slate-700 bg-[#1E293B] py-1.5 pl-8 pr-7 text-xs font-semibold text-white focus:border-[#DC2626] focus:outline-none cursor-pointer"
                  >
                    {Object.entries(BRANCH_DASHBOARD_DATA).map(([key, branch]) => (
                      <option key={key} value={key}>
                        {branch.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="p-4 sm:p-5 bg-[#F8FAFC]">
                {/* Top 4 Primary KPIs */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>Total Members</span>
                      <Users className="h-3.5 w-3.5 text-[#64748B]" />
                    </div>
                    <p className="mt-1.5 text-xl font-bold text-[#0F141A] tabular-nums">
                      {data.totalMembers}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>Active Members</span>
                      <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                    </div>
                    <p className="mt-1.5 text-xl font-bold text-[#16A34A] tabular-nums">
                      {data.activeMembers}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>Expiring in 7 Days</span>
                      <AlertCircle className="h-3.5 w-3.5 text-[#D97706]" />
                    </div>
                    <p className="mt-1.5 text-xl font-bold text-[#D97706] tabular-nums">
                      {data.expiring7Days}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>Today’s Check-ins</span>
                      <QrCode className="h-3.5 w-3.5 text-[#0F141A]" />
                    </div>
                    <p className="mt-1.5 text-xl font-bold text-[#0F141A] tabular-nums">
                      {data.todayCheckins}
                    </p>
                  </div>
                </div>

                {/* Secondary Financial & Enquiry Row */}
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>Monthly Collections</span>
                      <IndianRupee className="h-3.5 w-3.5 text-[#16A34A]" />
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-[#0F141A] tabular-nums">
                      {data.monthlyCollections}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A]">
                      <TrendingUp className="h-3 w-3" /> +12.4% vs last month
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2]/60 p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#B91C1C]">
                      <span>Pending Dues</span>
                      <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        FOLLOW UP
                      </span>
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-[#DC2626] tabular-nums">
                      {data.pendingDues}
                    </p>
                    <span className="mt-1 block text-[11px] font-medium text-[#64748B]">
                      Ready for fee reminders
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#64748B]">
                      <span>New Enquiries</span>
                      <UserPlus className="h-3.5 w-3.5 text-[#0F141A]" />
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-[#0F141A] tabular-nums">
                      {data.newEnquiries}
                    </p>
                    <span className="mt-1 block text-[11px] font-medium text-[#64748B]">
                      Walk-ins &amp; trials
                    </span>
                  </div>
                </div>

                {/* Compact Revenue Chart */}
                <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#0F141A]">
                        6-Month Fee Collections
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        Cash, UPI, Card &amp; Bank Transfer totals
                      </p>
                    </div>
                    <span className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1 text-[11px] font-semibold text-[#1E293B]">
                      {data.label}
                    </span>
                  </div>

                  <div className="mt-4 flex h-28 items-end gap-2.5 sm:gap-4">
                    {data.collectionTrend.map((item, idx) => {
                      const isLatest = idx === data.collectionTrend.length - 1;
                      return (
                        <div key={item.month} className="flex flex-1 flex-col items-center gap-1.5">
                          <span className="text-[10px] font-semibold text-[#64748B] tabular-nums">
                            {item.value}
                          </span>
                          <div className="flex w-full items-end justify-center h-16 bg-[#F8FAFC] rounded-md overflow-hidden">
                            <div
                              style={{ height: `${item.amount}%` }}
                              className={`w-full rounded-t-md transition-all duration-300 ${
                                isLatest ? 'bg-[#DC2626]' : 'bg-[#1E293B]'
                              }`}
                            />
                          </div>
                          <span className="text-[11px] font-semibold text-[#1E293B]">
                            {item.month}
                          </span>
                        </div>
                      );
                    })}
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

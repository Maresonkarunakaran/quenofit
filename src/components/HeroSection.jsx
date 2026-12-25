import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  QrCode,
  TrendingUp,
  Users,
  AlertCircle,
  IndianRupee,
  UserPlus,
} from 'lucide-react';
import { BRANCH_DASHBOARD_DATA } from '../data/quenofitData';
import { QuenofitAnimatedMark } from './ui/quenofit-logo';

export default function HeroSection({ onBookDemo, onSeeHowItWorks, isHeroSettled = false }) {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [viewMode, setViewMode] = useState('screen');
  const data = BRANCH_DASHBOARD_DATA[selectedBranch];

  const handleHowItWorks = () => {
    if (onSeeHowItWorks) {
      onSeeHowItWorks();
      return;
    }
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F8FAFC]">
      <div
        className={`relative overflow-hidden bg-[#0F141A] shadow-[0_16px_48px_rgba(15,20,26,0.22)] transition-all duration-500 ${
          isHeroSettled
            ? 'rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-[#1E293B]'
            : 'min-h-screen min-h-[100dvh]'
        }`}
      >
        {/* Uploaded Gym Background Image with High-Contrast Dark Scrim */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 transition-all duration-700 ${
              isHeroSettled
                ? 'bg-gradient-to-r from-[#0F141A]/85 via-[#0F141A]/68 to-[#0F141A]/45'
                : 'bg-[#0F141A]/55'
            }`}
          />
        </div>
        <div
          className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
            isHeroSettled
              ? 'py-8 sm:py-12 lg:py-14'
              : 'flex min-h-screen min-h-[100dvh] items-center justify-center py-8'
          }`}
        >
          {!isHeroSettled ? (
            /* Stage 1: Centered Logo, Company Name, and Main Headline only */
            <div className="flex w-full flex-col items-center justify-center text-center">
              <motion.div
                layoutId="quenofit-brand"
                transition={{ type: 'spring', stiffness: 150, damping: 24, mass: 0.9 }}
                className="inline-flex flex-col sm:flex-row items-center gap-4 select-none"
              >
                <QuenofitAnimatedMark dark className="h-20 sm:h-24 w-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]" />
                <div className="flex flex-col items-center sm:items-start leading-none">
                  <span className="text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    QUENO<span className="text-[#EF4444]">FIT</span>
                  </span>
                  <span className="mt-1.5 text-xs font-bold tracking-[0.16em] text-slate-300 uppercase sm:text-sm">
                    by Quenoxa Global Technologies
                  </span>
                </div>
              </motion.div>

              <motion.h1
                layoutId="hero-headline"
                transition={{ type: 'spring', stiffness: 150, damping: 24, mass: 0.9 }}
                className="mt-8 max-w-3xl text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]"
              >
                Run Your Entire Gym From{' '}
                <span className="text-[#EF4444]">One Simple Screen.</span>
              </motion.h1>
            </div>
          ) : (
            /* Stage 2: Headline settles on the Left, Dashboard fades in on the Right */
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy Column */}
              <div className="min-w-0 lg:col-span-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
                  className="block"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
                    Complete Gym Management Software
                  </div>
                </motion.div>

                <motion.h1
                  layoutId="hero-headline"
                  transition={{ type: 'spring', stiffness: 150, damping: 24, mass: 0.9 }}
                  className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]"
                >
                  Run Your Entire Gym From{' '}
                  <span className="text-[#EF4444]">One Simple Screen.</span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
                >
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                    Replace paper registers and messy Excel sheets. Manage members, fees, attendance,
                    trainers, and enquiries across one or multiple branches.
                  </p>

                  {/* Primary & Secondary Pill CTAs */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={onBookDemo}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DC2626] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-all hover:bg-[#B91C1C] active:scale-[0.99]"
                    >
                      Book a Free Demo
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleHowItWorks}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0F141A] shadow-sm transition-colors hover:bg-slate-100"
                    >
                      See How It Works
                    </button>
                  </div>

                  {/* Subtle Trust Note */}
                  <p className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0" />
                    <span>No card required • Quick setup</span>
                  </p>
                </motion.div>
              </div>

              {/* Right Interactive Gym Owner Dashboard Mockup (fades in smoothly) */}
              <motion.div
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
                className="min-w-0 lg:col-span-6 relative"
              >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 shadow-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/images/hero-workout.jpg"
                    alt="Gym member training with battle ropes"
                    className="h-12 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F141A] leading-snug">
                      Actual QUENOFIT Software Preview
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748B] leading-snug">
                      Desktop &amp; Mobile views for Gym Owners
                    </p>
                  </div>
                </div>

                {/* Toggle between Software Screen & Interactive KPIs */}
                <div className="inline-flex rounded-full border border-[#E2E8F0] bg-white p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setViewMode('screen')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      viewMode === 'screen'
                        ? 'bg-[#0F141A] text-white'
                        : 'text-[#64748B] hover:text-[#0F141A]'
                    }`}
                  >
                    App UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('live')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      viewMode === 'live'
                        ? 'bg-[#0F141A] text-white'
                        : 'text-[#64748B] hover:text-[#0F141A]'
                    }`}
                  >
                    Live KPIs
                  </button>
                </div>
              </div>

              {viewMode === 'screen' ? (
                <div className="relative rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-3 sm:p-4 shadow-[0_20px_50px_rgba(15,20,26,0.12)]">
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-white">
                    <img
                      src="/images/demo/owner-desktop.png"
                      alt="QUENOFIT Gym Owner Desktop Dashboard"
                      className="w-full h-64 sm:h-80 object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-3 sm:right-3 w-36 sm:w-40 mx-auto overflow-hidden rounded-2xl border-2 border-white bg-[#0F141A] shadow-2xl">
                    <img
                      src="/images/demo/owner-mobile.png"
                      alt="QUENOFIT Gym Owner Mobile View"
                      className="w-full h-48 sm:h-56 object-cover object-top"
                    />
                  </div>
                </div>
              ) : (
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-white shadow-[0_20px_50px_rgba(15,20,26,0.08)] overflow-hidden">
              {/* Mockup Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#0F141A] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                  </div>
                  <span className="ml-1 text-xs font-semibold tracking-wide text-slate-200">
                    Gym Owner Dashboard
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
                      <span>Active</span>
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
              )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  CreditCard,
  Dumbbell,
  FileText,
  LayoutGrid,
  QrCode,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';

const TOP_MARQUEE_ITEMS = [
  { type: 'icon', icon: Users, label: 'Member & Plan Management', accent: 'bg-[#DC2626]' },
  {
    type: 'preview',
    title: 'Membership Plans',
    stat: 'Freeze, Transfer & Renew',
    tag: '1-Click',
    tone: 'red',
  },
  { type: 'icon', icon: QrCode, label: 'Safe QR & PIN Attendance', accent: 'bg-[#0F141A]' },
  {
    type: 'preview',
    title: 'Entry Protection',
    stat: '0 Proxy Check-ins',
    tag: 'Verified',
    tone: 'green',
  },
  { type: 'icon', icon: Wallet, label: 'Fees, Dues & Invoices', accent: 'bg-[#DC2626]' },
  {
    type: 'preview',
    title: 'Instant Bills',
    stat: 'Cash, UPI, Card & PDF',
    tag: 'Paid',
    tone: 'green',
  },
  { type: 'icon', icon: UserCheck, label: 'Walk-In Enquiry Follow-Up', accent: 'bg-[#0F141A]' },
  {
    type: 'preview',
    title: 'Multi-Branch Control',
    stat: 'All Branches in 1 Login',
    tag: 'Live Sync',
    tone: 'red',
  },
];

const BOTTOM_MARQUEE_ITEMS = [
  {
    type: 'preview',
    title: 'Workout & Diet Plans',
    stat: 'Sets, Reps & Meal Guide',
    tag: 'Trainer App',
    tone: 'red',
  },
  { type: 'icon', icon: Dumbbell, label: 'Trainer & Workout Plans', accent: 'bg-[#0F141A]' },
  {
    type: 'preview',
    title: 'Progress Tracking',
    stat: 'Weight & Body Charts',
    tag: 'Goals',
    tone: 'green',
  },
  { type: 'icon', icon: Calendar, label: 'Class Schedule & Booking', accent: 'bg-[#DC2626]' },
  {
    type: 'preview',
    title: 'Smart Notifications',
    stat: 'WhatsApp, SMS & Email',
    tag: '7-Day Alert',
    tone: 'amber',
  },
  { type: 'icon', icon: BarChart3, label: 'PDF & Excel Reports', accent: 'bg-[#0F141A]' },
  {
    type: 'preview',
    title: 'Stories & Reviews',
    stat: 'Announcements & Ratings',
    tag: 'Member App',
    tone: 'green',
  },
  { type: 'icon', icon: FileText, label: 'Member Progress & Diet', accent: 'bg-[#DC2626]' },
];

const PHONE_MEMBERS = [
  { name: 'Aarav Sharma', plan: 'Annual Elite', status: 'Active' },
  { name: 'Priya Nair', plan: 'Quarterly Pro', status: 'Expiring' },
  { name: 'Rohan Deshmukh', plan: 'Annual Elite', status: 'Active' },
  { name: 'Ishita Sen', plan: 'Monthly Flex', status: 'Expired' },
];

const PHONE_PAYMENTS = [
  { id: 'PAY-1', name: 'Aarav Sharma', method: 'UPI', amount: '₹12,999', paid: true },
  { id: 'PAY-2', name: 'Priya Nair', method: 'UPI', amount: '₹6,499', paid: false },
  { id: 'PAY-3', name: 'Neha Kulkarni', method: 'Cash', amount: '₹6,499', paid: false },
];

const CHECKIN_POINTS = [
  { day: 'MON', val: 28, x: 10, y: 42 },
  { day: 'TUE', val: 34, x: 52, y: 31 },
  { day: 'WED', val: 31, x: 94, y: 36 },
  { day: 'THU', val: 44, x: 136, y: 16 },
  { day: 'FRI', val: 36, x: 178, y: 27 },
  { day: 'SAT', val: 48, x: 220, y: 10 },
  { day: 'SUN', val: 24, x: 262, y: 46 },
];

function MarqueeCard({ item }) {
  if (item.type === 'icon') {
    const Icon = item.icon;
    return (
      <div className="flex h-[138px] w-[148px] shrink-0 flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-[0_6px_20px_rgba(15,20,26,0.05)]">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${item.accent} text-white shadow-[0_8px_18px_rgba(220,38,38,0.22)]`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <p className="mt-3 text-xs font-bold leading-snug text-[#0F141A]">{item.label}</p>
      </div>
    );
  }

  const tagClass =
    item.tone === 'green'
      ? 'bg-emerald-50 text-[#16A34A] border-emerald-200'
      : item.tone === 'amber'
      ? 'bg-amber-50 text-[#D97706] border-amber-200'
      : 'bg-[#FEF2F2] text-[#DC2626] border-[#FEE2E2]';

  return (
    <div className="flex h-[138px] w-[166px] shrink-0 flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_6px_20px_rgba(15,20,26,0.05)]">
      <div className="flex items-center justify-between gap-1">
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${tagClass}`}>
          {item.tag}
        </span>
        <TrendingUp className="h-3.5 w-3.5 text-[#64748B]" />
      </div>
      <div>
        <p className="text-[11px] font-semibold text-[#64748B]">{item.title}</p>
        <p className="mt-0.5 text-sm font-extrabold text-[#0F141A] tabular-nums">{item.stat}</p>
      </div>
      <div className="flex items-end gap-1 h-4">
        <span className="h-2 flex-1 rounded-sm bg-[#E2E8F0]" />
        <span className="h-3 flex-1 rounded-sm bg-[#E2E8F0]" />
        <span className="h-2.5 flex-1 rounded-sm bg-[#FCA5A5]" />
        <span className="h-4 flex-1 rounded-sm bg-[#DC2626]" />
      </div>
    </div>
  );
}

export default function OneScreenShowcase({ onBookDemo, onViewPricing }) {
  const [phoneTab, setPhoneTab] = useState('overview');
  const [payments, setPayments] = useState(PHONE_PAYMENTS);

  const collectedTotal =
    24850 +
    payments.filter((p) => p.paid && p.id !== 'PAY-1').length * 6499;

  const handleCollect = (id) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, paid: true } : p)));
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-20">
      {/* Top Heading */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-4xl font-extrabold tracking-[-0.035em] leading-[1.1] text-[#0F141A] sm:text-5xl lg:text-[3.4rem]">
          Your whole gym.
          <span className="block text-[#DC2626]">On one screen.</span>
        </h2>
      </div>

      {/* Centerpiece Phone Mockup Floating Over Two Marquee Tracks */}
      <div className="relative mt-10 sm:mt-12">
        {/* Background Scrolling Marquee Tracks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-5 overflow-hidden py-4"
        >
          {/* Top Row: Scrolls Left */}
          <div className="flex w-max gap-4 animate-marquee-left">
            {[...TOP_MARQUEE_ITEMS, ...TOP_MARQUEE_ITEMS].map((item, idx) => (
              <MarqueeCard key={`top-${idx}`} item={item} />
            ))}
          </div>

          {/* Bottom Row: Scrolls Right */}
          <div className="flex w-max gap-4 animate-marquee-right">
            {[...BOTTOM_MARQUEE_ITEMS, ...BOTTOM_MARQUEE_ITEMS].map((item, idx) => (
              <MarqueeCard key={`bot-${idx}`} item={item} />
            ))}
          </div>

          {/* Left & Right Soft Edge Fade Masks */}
          <div className="absolute inset-y-0 left-0 w-24 sm:w-44 bg-gradient-to-r from-[#F8FAFC] to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 sm:w-44 bg-gradient-to-l from-[#F8FAFC] to-transparent" />
        </div>

        {/* Centered Interactive Phone Mockup */}
        <div className="relative z-10 mx-auto flex flex-col items-center px-4">
          <div className="w-full max-w-[330px] rounded-[42px] border-[5px] border-[#0F141A] bg-white p-2 shadow-[0_28px_70px_rgba(15,20,26,0.22)] ring-1 ring-slate-200">
            <div className="overflow-hidden rounded-[34px] bg-[#F8FAFC]">
              {/* Phone Status Bar + Dynamic Island */}
              <div className="flex items-center justify-between bg-white px-5 pt-2.5 pb-1.5 text-[10px] font-bold text-[#0F141A]">
                <span>9:41</span>
                <span className="h-4 w-20 rounded-full bg-[#0F141A]" />
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                  <span>5G</span>
                </span>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between bg-white px-4 py-2 border-b border-[#E2E8F0]/70">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#DC2626] text-[10px] font-black text-white">
                    Q
                  </span>
                  <span className="text-xs font-extrabold tracking-tight text-[#0F141A]">
                    QUENO<span className="text-[#DC2626]">FIT</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneTab('overview')}
                  aria-label="Notifications"
                  className="relative rounded-full p-1 text-[#64748B] hover:bg-[#F8FAFC]"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                </button>
              </div>

              {/* Phone Screen Body (fixed height so phone size never jumps between tabs) */}
              <div className="p-3.5 h-[438px] overflow-y-auto">
                {phoneTab === 'overview' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-[#64748B]">Good morning, Vikram</p>
                        <p className="text-base font-extrabold tracking-tight text-[#0F141A]">
                          Let&apos;s make it a good day.
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FEF2F2] text-xs font-extrabold text-[#DC2626] border border-[#FEE2E2]">
                        VM
                      </span>
                    </div>

                    {/* Signal Red Highlight Collections Card */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#991B1B] p-4 text-white shadow-[0_12px_24px_rgba(220,38,38,0.28)]">
                      <div className="flex items-center justify-between text-[11px] text-red-100">
                        <span>Today&apos;s collections</span>
                        <Wallet className="h-4 w-4 text-red-100" />
                      </div>
                      <p className="mt-1 text-2xl font-extrabold tracking-tight tabular-nums">
                        ₹{collectedTotal.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-red-100">
                        {13 + payments.filter((p) => p.paid).length} payments received
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5 text-[11px] font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5" /> You&apos;re up to date
                        </span>
                        <button
                          type="button"
                          onClick={() => setPhoneTab('payments')}
                          aria-label="Open payments"
                          className="rounded-full bg-white/15 p-1 hover:bg-white/25"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* 2-Column Stat Cards */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPhoneTab('members')}
                        className="rounded-2xl border border-[#E2E8F0] bg-white p-3 text-left transition-colors hover:border-[#DC2626]/40"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                          <Users className="h-3.5 w-3.5 text-[#DC2626]" />
                          <span>Active members</span>
                        </div>
                        <p className="mt-1.5 text-2xl font-extrabold text-[#0F141A] tabular-nums">
                          412
                        </p>
                        <p className="text-[10px] font-semibold text-[#16A34A]">+11 this week</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPhoneTab('payments')}
                        className="rounded-2xl border border-[#E2E8F0] bg-white p-3 text-left transition-colors hover:border-[#DC2626]/40"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                          <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                          <span>Renewals due</span>
                        </div>
                        <p className="mt-1.5 text-2xl font-extrabold text-[#0F141A] tabular-nums">
                          14
                        </p>
                        <p className="text-[10px] font-semibold text-[#64748B]">This week</p>
                      </button>
                    </div>

                    {/* Weekly Check-ins Trend Card */}
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#0F141A]">Check-ins</span>
                        <span className="text-[#64748B]">This week</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        <strong className="text-sm font-extrabold text-[#0F141A] tabular-nums">
                          218
                        </strong>{' '}
                        members showed up
                      </p>

                      {/* Smooth SVG Area/Line Chart */}
                      <svg
                        viewBox="0 0 272 58"
                        className="mt-2.5 h-14 w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="checkinFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.22" />
                            <stop offset="100%" stopColor="#DC2626" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M10 42 C30 36, 38 32, 52 31 C70 30, 78 37, 94 36 C112 34, 120 18, 136 16 C154 14, 162 28, 178 27 C196 26, 204 12, 220 10 C236 8, 248 34, 262 46 L262 56 L10 56 Z"
                          fill="url(#checkinFill)"
                        />
                        <path
                          d="M10 42 C30 36, 38 32, 52 31 C70 30, 78 37, 94 36 C112 34, 120 18, 136 16 C154 14, 162 28, 178 27 C196 26, 204 12, 220 10 C236 8, 248 34, 262 46"
                          fill="none"
                          stroke="#DC2626"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="136"
                          cy="16"
                          r="3.5"
                          fill="#FFFFFF"
                          stroke="#DC2626"
                          strokeWidth="2"
                        />
                      </svg>
                      <div className="mt-1 flex justify-between text-[9px] font-bold text-[#64748B]">
                        {CHECKIN_POINTS.map((p) => (
                          <span key={p.day}>{p.day}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {phoneTab === 'members' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-extrabold text-[#0F141A]">Branch Members</p>
                      <span className="rounded-full bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-bold text-[#DC2626]">
                        412 Active
                      </span>
                    </div>
                    {PHONE_MEMBERS.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0F141A]">{m.name}</p>
                          <p className="text-[10px] text-[#64748B]">{m.plan}</p>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            m.status === 'Active'
                              ? 'bg-emerald-50 text-[#16A34A]'
                              : m.status === 'Expiring'
                              ? 'bg-amber-50 text-[#D97706]'
                              : 'bg-red-50 text-[#DC2626]'
                          }`}
                        >
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {phoneTab === 'payments' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-extrabold text-[#0F141A]">Fee Collections</p>
                      <span className="text-xs font-extrabold text-[#16A34A] tabular-nums">
                        ₹{collectedTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    {payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0F141A]">{p.name}</p>
                          <p className="text-[10px] text-[#64748B]">
                            {p.amount} • {p.method}
                          </p>
                        </div>
                        {p.paid ? (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-[#16A34A]">
                            Paid
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleCollect(p.id)}
                            className="rounded-lg bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#B91C1C]"
                          >
                            Collect
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {phoneTab === 'reports' && (
                  <div className="space-y-3">
                    <p className="text-sm font-extrabold text-[#0F141A]">Branch Summary</p>
                    {[
                      { branch: 'Indiranagar', pct: 88, rev: '₹3.9L' },
                      { branch: 'Koramangala', pct: 72, rev: '₹2.7L' },
                      { branch: 'HSR Layout', pct: 58, rev: '₹1.9L' },
                    ].map((b) => (
                      <div
                        key={b.branch}
                        className="rounded-xl border border-[#E2E8F0] bg-white p-3"
                      >
                        <div className="flex justify-between text-xs font-bold text-[#0F141A]">
                          <span>{b.branch}</span>
                          <span className="tabular-nums">{b.rev}</span>
                        </div>
                        <div className="mt-2 h-2 w-full rounded-full bg-[#F1F5F9]">
                          <div
                            style={{ width: `${b.pct}%` }}
                            className="h-2 rounded-full bg-[#DC2626]"
                          />
                        </div>
                      </div>
                    ))}
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#64748B]">Monthly Retention</span>
                      <span className="text-sm font-extrabold text-[#16A34A]">92%</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Bottom App Navigation Bar */}
              <div className="grid grid-cols-4 border-t border-[#E2E8F0] bg-white px-2 py-2">
                {[
                  { id: 'overview', label: 'Overview', icon: LayoutGrid },
                  { id: 'members', label: 'Members', icon: Users },
                  { id: 'payments', label: 'Payments', icon: CreditCard },
                  { id: 'reports', label: 'Reports', icon: BarChart3 },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const active = phoneTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPhoneTab(tab.id)}
                      className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-semibold transition-colors ${
                        active ? 'text-[#DC2626]' : 'text-[#64748B] hover:text-[#0F141A]'
                      }`}
                    >
                      <TabIcon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Home Indicator */}
              <div className="flex justify-center bg-white pb-2 pt-0.5">
                <span className="h-1 w-20 rounded-full bg-[#0F141A]/80" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] font-medium text-[#64748B]">
            Interactive phone preview • Tap Overview, Members, Payments, or Reports
          </p>
        </div>
      </div>

      {/* Bottom Summary & CTAs */}
      <div className="relative z-10 mx-auto mt-8 max-w-2xl px-4 text-center sm:px-6">
        <p className="text-base font-medium leading-relaxed text-[#475569] sm:text-lg">
          Daily tasks, QR attendance, fee follow-ups and branch numbers, ready whenever your team
          needs them.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(220,38,38,0.28)] transition-all hover:bg-[#B91C1C]"
          >
            Book a Free Demo
          </button>
          <button
            type="button"
            onClick={onViewPricing}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-7 py-3.5 text-sm font-bold text-[#0F141A] shadow-sm transition-colors hover:border-[#64748B] hover:bg-[#F8FAFC]"
          >
            View pricing
          </button>
        </div>
      </div>
    </section>
  );
}

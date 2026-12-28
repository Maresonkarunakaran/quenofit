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
  { type: 'icon', icon: Users, label: 'Member & Plan Management', accent: 'bg-[#14532D] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Membership Plans',
    stat: 'Freeze, Transfer & Renew',
    tag: '1-Click',
    tone: 'lime',
  },
  { type: 'icon', icon: QrCode, label: 'Safe QR & PIN Attendance', accent: 'bg-[#0B1F17] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Entry Protection',
    stat: '0 Proxy Check-ins',
    tag: 'Verified',
    tone: 'green',
  },
  { type: 'icon', icon: Wallet, label: 'Fees, Dues & Invoices', accent: 'bg-[#14532D] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Instant Bills',
    stat: 'Cash, UPI, Card & PDF',
    tag: 'Paid',
    tone: 'green',
  },
  { type: 'icon', icon: UserCheck, label: 'Walk-In Enquiry Follow-Up', accent: 'bg-[#0B1F17] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Multi-Branch Control',
    stat: 'All Branches in 1 Login',
    tag: 'Live Sync',
    tone: 'lime',
  },
];

const BOTTOM_MARQUEE_ITEMS = [
  {
    type: 'preview',
    title: 'Workout & Diet Plans',
    stat: 'Sets, Reps & Meal Guide',
    tag: 'Trainer App',
    tone: 'lime',
  },
  { type: 'icon', icon: Dumbbell, label: 'Trainer & Workout Plans', accent: 'bg-[#0B1F17] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Progress Tracking',
    stat: 'Weight & Body Charts',
    tag: 'Goals',
    tone: 'green',
  },
  { type: 'icon', icon: Calendar, label: 'Class Schedule & Booking', accent: 'bg-[#14532D] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Smart Notifications',
    stat: 'WhatsApp, SMS & Email',
    tag: '7-Day Alert',
    tone: 'amber',
  },
  { type: 'icon', icon: BarChart3, label: 'PDF & Excel Reports', accent: 'bg-[#0B1F17] text-[#A6FF00]' },
  {
    type: 'preview',
    title: 'Stories & Reviews',
    stat: 'Announcements & Ratings',
    tag: 'Member App',
    tone: 'green',
  },
  { type: 'icon', icon: FileText, label: 'Member Progress & Diet', accent: 'bg-[#14532D] text-[#A6FF00]' },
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
      <div className="flex h-[138px] w-[148px] shrink-0 flex-col items-center justify-center rounded-2xl border border-[#E1E8E4] bg-white p-4 text-center shadow-[0_6px_20px_rgba(11,31,23,0.05)]">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${item.accent} shadow-[0_8px_18px_rgba(11,31,23,0.18)]`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <p className="mt-3 text-xs font-bold leading-snug text-[#0B1F17]">{item.label}</p>
      </div>
    );
  }

  const tagClass =
    item.tone === 'green'
      ? 'bg-[#14532D]/10 text-[#14532D] border-[#14532D]/20'
      : item.tone === 'amber'
      ? 'bg-amber-50 text-[#D97706] border-amber-200'
      : 'bg-[#A6FF00]/30 text-[#0B1F17] border-[#14532D]/20';

  return (
    <div className="flex h-[138px] w-[166px] shrink-0 flex-col justify-between rounded-2xl border border-[#E1E8E4] bg-white p-3.5 shadow-[0_6px_20px_rgba(11,31,23,0.05)]">
      <div className="flex items-center justify-between gap-1">
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${tagClass}`}>
          {item.tag}
        </span>
        <TrendingUp className="h-3.5 w-3.5 text-[#5D6B62]" />
      </div>
      <div>
        <p className="text-[11px] font-semibold text-[#5D6B62]">{item.title}</p>
        <p className="mt-0.5 text-sm font-extrabold text-[#0B1F17] tabular-nums">{item.stat}</p>
      </div>
      <div className="flex items-end gap-1 h-4">
        <span className="h-2 flex-1 rounded-sm bg-[#E1E8E4]" />
        <span className="h-3 flex-1 rounded-sm bg-[#E1E8E4]" />
        <span className="h-2.5 flex-1 rounded-sm bg-[#D4FF80]" />
        <span className="h-4 flex-1 rounded-sm bg-[#14532D]" />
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
    <section className="relative overflow-hidden border-b border-[#E1E8E4] bg-[#F4F7F5] py-14 sm:py-20">
      {/* Top Heading */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-4xl font-extrabold tracking-[-0.035em] leading-[1.1] text-[#0B1F17] sm:text-5xl lg:text-[3.4rem]">
          Your whole gym.
          <span className="block text-[#14532D]">On one screen.</span>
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
          <div className="absolute inset-y-0 left-0 w-24 sm:w-44 bg-gradient-to-r from-[#F4F7F5] to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 sm:w-44 bg-gradient-to-l from-[#F4F7F5] to-transparent" />
        </div>

        {/* Centered Interactive Phone Mockup */}
        <div className="relative z-10 mx-auto flex flex-col items-center px-4">
          <div className="w-full max-w-[330px] rounded-[42px] border-[5px] border-[#0B1F17] bg-white p-2 shadow-[0_28px_70px_rgba(11,31,23,0.22)] ring-1 ring-[#E1E8E4]">
            <div className="overflow-hidden rounded-[34px] bg-[#F4F7F5]">
              {/* Phone Status Bar + Dynamic Island */}
              <div className="flex items-center justify-between bg-white px-5 pt-2.5 pb-1.5 text-[10px] font-bold text-[#0B1F17]">
                <span>9:41</span>
                <span className="h-4 w-20 rounded-full bg-[#0B1F17]" />
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#229B52]" />
                  <span>5G</span>
                </span>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between bg-white px-4 py-2 border-b border-[#E1E8E4]/70">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#0B1F17] text-[10px] font-black text-[#A6FF00]">
                    Q
                  </span>
                  <span className="text-xs font-extrabold tracking-tight text-[#0B1F17]">
                    QUENO<span className="text-[#14532D]">FIT</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneTab('overview')}
                  aria-label="Notifications"
                  className="relative rounded-full p-1 text-[#5D6B62] hover:bg-[#F4F7F5]"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#14532D]" />
                </button>
              </div>

              {/* Phone Screen Body (fixed height so phone size never jumps between tabs) */}
              <div className="p-3.5 h-[438px] overflow-y-auto">
                {phoneTab === 'overview' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-[#5D6B62]">Good morning, Vikram</p>
                        <p className="text-base font-extrabold tracking-tight text-[#0B1F17]">
                          Let&apos;s make it a good day.
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1F17] text-xs font-extrabold text-[#A6FF00]">
                        VM
                      </span>
                    </div>

                    {/* Deep Athletic Green + Toxic Lime Highlight Collections Card */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#0B1F17] to-[#14532D] p-4 text-white shadow-[0_12px_24px_rgba(11,31,23,0.28)]">
                      <div className="flex items-center justify-between text-[11px] text-[#D4FF80]">
                        <span>Today&apos;s collections</span>
                        <Wallet className="h-4 w-4 text-[#A6FF00]" />
                      </div>
                      <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#A6FF00] tabular-nums">
                        ₹{collectedTotal.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-[#E1E8E4]">
                        {13 + payments.filter((p) => p.paid).length} payments received
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] font-semibold">
                        <span className="inline-flex items-center gap-1 text-[#D4FF80]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#A6FF00]" /> You&apos;re up to date
                        </span>
                        <button
                          type="button"
                          onClick={() => setPhoneTab('payments')}
                          aria-label="Open payments"
                          className="rounded-full bg-[#A6FF00] p-1 text-[#0B1F17] hover:bg-[#BCFF33]"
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
                        className="rounded-2xl border border-[#E1E8E4] bg-white p-3 text-left transition-colors hover:border-[#14532D]"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5D6B62]">
                          <Users className="h-3.5 w-3.5 text-[#14532D]" />
                          <span>Active members</span>
                        </div>
                        <p className="mt-1.5 text-2xl font-extrabold text-[#0B1F17] tabular-nums">
                          412
                        </p>
                        <p className="text-[10px] font-semibold text-[#16743D]">+11 this week</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPhoneTab('payments')}
                        className="rounded-2xl border border-[#E1E8F0] bg-white p-3 text-left transition-colors hover:border-[#14532D]"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5D6B62]">
                          <Calendar className="h-3.5 w-3.5 text-[#14532D]" />
                          <span>Renewals due</span>
                        </div>
                        <p className="mt-1.5 text-2xl font-extrabold text-[#0B1F17] tabular-nums">
                          14
                        </p>
                        <p className="text-[10px] font-semibold text-[#5D6B62]">This week</p>
                      </button>
                    </div>

                    {/* Weekly Check-ins Trend Card */}
                    <div className="rounded-2xl border border-[#E1E8E4] bg-white p-3.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#0B1F17]">Check-ins</span>
                        <span className="text-[#5D6B62]">This week</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5D6B62]">
                        <strong className="text-sm font-extrabold text-[#0B1F17] tabular-nums">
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
                            <stop offset="0%" stopColor="#14532D" stopOpacity="0.24" />
                            <stop offset="100%" stopColor="#14532D" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M10 42 C30 36, 38 32, 52 31 C70 30, 78 37, 94 36 C112 34, 120 18, 136 16 C154 14, 162 28, 178 27 C196 26, 204 12, 220 10 C236 8, 248 34, 262 46 L262 56 L10 56 Z"
                          fill="url(#checkinFill)"
                        />
                        <path
                          d="M10 42 C30 36, 38 32, 52 31 C70 30, 78 37, 94 36 C112 34, 120 18, 136 16 C154 14, 162 28, 178 27 C196 26, 204 12, 220 10 C236 8, 248 34, 262 46"
                          fill="none"
                          stroke="#14532D"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="136"
                          cy="16"
                          r="4"
                          fill="#A6FF00"
                          stroke="#0B1F17"
                          strokeWidth="2"
                        />
                      </svg>
                      <div className="mt-1 flex justify-between text-[9px] font-bold text-[#5D6B62]">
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
                      <p className="text-sm font-extrabold text-[#0B1F17]">Branch Members</p>
                      <span className="rounded-full bg-[#0B1F17] px-2.5 py-0.5 text-[10px] font-bold text-[#A6FF00]">
                        412 Active
                      </span>
                    </div>
                    {PHONE_MEMBERS.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center justify-between rounded-xl border border-[#E1E8E4] bg-white px-3 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0B1F17]">{m.name}</p>
                          <p className="text-[10px] text-[#5D6B62]">{m.plan}</p>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            m.status === 'Active'
                              ? 'bg-[#14532D]/10 text-[#14532D]'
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
                      <p className="text-sm font-extrabold text-[#0B1F17]">Fee Collections</p>
                      <span className="text-xs font-extrabold text-[#14532D] tabular-nums">
                        ₹{collectedTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    {payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between rounded-xl border border-[#E1E8E4] bg-white px-3 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0B1F17]">{p.name}</p>
                          <p className="text-[10px] text-[#5D6B62]">
                            {p.amount} • {p.method}
                          </p>
                        </div>
                        {p.paid ? (
                          <span className="rounded-full bg-[#14532D]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#14532D]">
                            Paid
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleCollect(p.id)}
                            className="rounded-lg bg-[#A6FF00] px-2.5 py-1 text-[10px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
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
                    <p className="text-sm font-extrabold text-[#0B1F17]">Branch Summary</p>
                    {[
                      { branch: 'Indiranagar', pct: 88, rev: '₹3.9L' },
                      { branch: 'Koramangala', pct: 72, rev: '₹2.7L' },
                      { branch: 'HSR Layout', pct: 58, rev: '₹1.9L' },
                    ].map((b) => (
                      <div
                        key={b.branch}
                        className="rounded-xl border border-[#E1E8E4] bg-white p-3"
                      >
                        <div className="flex justify-between text-xs font-bold text-[#0B1F17]">
                          <span>{b.branch}</span>
                          <span className="tabular-nums">{b.rev}</span>
                        </div>
                        <div className="mt-2 h-2 w-full rounded-full bg-[#F4F7F5]">
                          <div
                            style={{ width: `${b.pct}%` }}
                            className="h-2 rounded-full bg-[#14532D]"
                          />
                        </div>
                      </div>
                    ))}
                    <div className="rounded-xl border border-[#E1E8E4] bg-white p-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#5D6B62]">Monthly Retention</span>
                      <span className="text-sm font-extrabold text-[#14532D]">92%</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Bottom App Navigation Bar */}
              <div className="grid grid-cols-4 border-t border-[#E1E8E4] bg-white px-2 py-2">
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
                      className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition-colors ${
                        active ? 'text-[#14532D]' : 'text-[#5D6B62] hover:text-[#0B1F17]'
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
                <span className="h-1 w-20 rounded-full bg-[#0B1F17]/80" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] font-medium text-[#5D6B62]">
            Interactive phone preview • Tap Overview, Members, Payments, or Reports
          </p>
        </div>
      </div>

      {/* Bottom Summary & CTAs */}
      <div className="relative z-10 mx-auto mt-8 max-w-2xl px-4 text-center sm:px-6">
        <p className="text-base font-medium leading-relaxed text-[#5D6B62] sm:text-lg">
          Daily tasks, QR attendance, fee follow-ups and branch numbers, ready whenever your team
          needs them.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 rounded-full bg-[#A6FF00] px-7 py-3.5 text-sm font-extrabold text-[#0B1F17] shadow-[0_8px_22px_rgba(166,255,0,0.3)] transition-all hover:bg-[#BCFF33]"
          >
            Book a Free Demo
          </button>
          <button
            type="button"
            onClick={onViewPricing}
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E8E4] bg-white px-7 py-3.5 text-sm font-bold text-[#0B1F17] shadow-sm transition-colors hover:border-[#14532D] hover:bg-[#F4F7F5]"
          >
            View pricing
          </button>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  AlertCircle,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CreditCard,
  IndianRupee,
  LayoutDashboard,
  Plus,
  QrCode,
  Search,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import { BRANCH_DASHBOARD_DATA } from '../data/quenofitData';

const NAV_VIEWS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'attendance', label: 'Attendance', icon: QrCode },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'enquiries', label: 'Enquiries', icon: ClipboardList },
];

const INITIAL_EXPIRATIONS = [
  {
    id: 'QF-1043',
    name: 'Priya Nair',
    plan: 'Quarterly Pro',
    exp: 'Exp: 30 Dec',
    amount: '₹6,499',
    branch: 'indiranagar',
    status: 'Expiring Soon',
    renewed: false,
  },
  {
    id: 'QF-1045',
    name: 'Neha Kulkarni',
    plan: 'Quarterly Pro',
    exp: 'Exp: 28 Dec',
    amount: '₹6,499',
    branch: 'koramangala',
    status: 'Expiring Soon',
    renewed: false,
  },
  {
    id: 'QF-1048',
    name: 'Ishita Sen',
    plan: 'Monthly Flex',
    exp: 'Exp: 10 Dec',
    amount: '₹2,499',
    branch: 'hsr',
    status: 'Expired',
    renewed: false,
  },
];

const INITIAL_MEMBERS = [
  { id: 'QF-1042', name: 'Aarav Sharma', plan: 'Annual Elite', branch: 'Indiranagar', status: 'Active' },
  { id: 'QF-1043', name: 'Priya Nair', plan: 'Quarterly Pro', branch: 'Indiranagar', status: 'Expiring Soon' },
  { id: 'QF-1044', name: 'Rohan Deshmukh', plan: 'Annual Elite', branch: 'Koramangala', status: 'Active' },
  { id: 'QF-1048', name: 'Ishita Sen', plan: 'Monthly Flex', branch: 'HSR Layout', status: 'Expired' },
];

const INITIAL_ENQUIRIES = [
  { id: 'ENQ-1', name: 'Siddharth Rao', source: 'Instagram • Annual Elite', stage: 'New', converted: false },
  { id: 'ENQ-2', name: 'Tanvi Kapoor', source: 'Walk-in • Quarterly Pro', stage: 'Interested', converted: false },
  { id: 'ENQ-3', name: 'Manish Tiwari', source: 'Referral • Monthly Flex', stage: 'Contacted', converted: false },
];

export default function InteractiveHeroDashboard() {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [activeView, setActiveView] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAlerts, setShowAlerts] = useState(false);

  const [expirations, setExpirations] = useState(INITIAL_EXPIRATIONS);
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);

  const [extraCheckins, setExtraCheckins] = useState(0);
  const [extraMembers, setExtraMembers] = useState(0);
  const [checkinResult, setCheckinResult] = useState(null);
  const [newMemberName, setNewMemberName] = useState('');
  const [showAddMember, setShowAddMember] = useState(false);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [toast, setToast] = useState(null);

  const base = BRANCH_DASHBOARD_DATA[selectedBranch];
  const renewedCount = expirations.filter((item) => item.renewed).length;
  const convertedCount = enquiries.filter((item) => item.converted).length;

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleRenew = (id) => {
    setExpirations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, renewed: true, status: 'Active' } : item))
    );
    const target = expirations.find((e) => e.id === id);
    if (target) {
      triggerToast(`Renewed ${target.name} (${target.amount} via ${paymentMode})`);
    }
  };

  const handleQuickCheckin = (memberName, isExpired) => {
    if (isExpired) {
      setCheckinResult({
        ok: false,
        title: `Entry Blocked — ${memberName}`,
        detail: 'Membership expired on 10 Dec. Collect renewal fee at front desk.',
      });
    } else {
      setExtraCheckins((c) => c + 1);
      setCheckinResult({
        ok: true,
        title: `Check-In Approved — ${memberName}`,
        detail: 'Personal QR verified • Active plan • Logged at front desk',
      });
    }
  };

  const handleAddDemoMember = (e) => {
    e.preventDefault();
    const trimmed = newMemberName.trim();
    if (!trimmed) return;
    const nextId = `QF-${1050 + members.length}`;
    setMembers((prev) => [
      { id: nextId, name: trimmed, plan: 'Quarterly Pro', branch: 'Indiranagar', status: 'Active' },
      ...prev,
    ]);
    setExtraMembers((m) => m + 1);
    setNewMemberName('');
    setShowAddMember(false);
    triggerToast(`Added ${trimmed} (${nextId}) to Active Members`);
  };

  const handleConvertEnquiry = (id) => {
    const target = enquiries.find((item) => item.id === id);
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, converted: true, stage: 'Joined' } : item))
    );
    if (target) {
      setExtraMembers((m) => m + 1);
      setMembers((prev) => [
        {
          id: `QF-${1060 + prev.length}`,
          name: target.name,
          plan: 'Annual Elite',
          branch: 'Indiranagar',
          status: 'Active',
        },
        ...prev,
      ]);
      triggerToast(`${target.name} converted to Active Member!`);
    }
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEnquiries = enquiries.filter((enq) =>
    enq.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const parseNum = (str) => parseInt(String(str).replace(/[^\d]/g, ''), 10) || 0;
  const displayTotalMembers = (
    parseNum(base.totalMembers) +
    extraMembers
  ).toLocaleString('en-IN');
  const displayCheckins = (
    parseNum(base.todayCheckins) + extraCheckins
  ).toLocaleString('en-IN');
  const displayExpiring = Math.max(0, parseNum(base.expiring7Days) - renewedCount);

  return (
    <div className="relative rounded-2xl sm:rounded-3xl border border-[#14532D] bg-[#07140F] text-white shadow-[0_24px_60px_rgba(7,20,15,0.55)] overflow-hidden">
      {/* Interactive Top App Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14532D]/70 bg-[#0B1F17] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#A6FF00] text-[11px] font-black text-[#0B1F17]">
            Q
          </span>
          <span className="text-xs font-bold tracking-tight text-white">
            QUENO<span className="text-[#A6FF00]">FIT</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#14532D]/80 px-2 py-0.5 text-[10px] font-semibold text-[#A6FF00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A6FF00] animate-pulse" />
            Interactive Demo
          </span>
        </div>

        {/* Search + Branch Switcher + Bell */}
        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#A6FF00]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search members..."
              aria-label="Search demo dashboard"
              className="w-36 rounded-lg border border-[#14532D] bg-[#103824] py-1 pl-7 pr-2 text-[11px] text-white placeholder:text-slate-300/70 focus:border-[#A6FF00] focus:outline-none"
            />
          </div>

          <div className="relative">
            <Building2 className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#A6FF00]/80" />
            <select
              aria-label="Switch gym branch"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="appearance-none rounded-lg border border-[#14532D] bg-[#103824] py-1 pl-6 pr-6 text-[11px] font-semibold text-white focus:border-[#A6FF00] focus:outline-none cursor-pointer"
            >
              {Object.entries(BRANCH_DASHBOARD_DATA).map(([key, branch]) => (
                <option key={key} value={key}>
                  {branch.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#A6FF00]/80" />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAlerts((s) => !s)}
              aria-label="Toggle alerts"
              className="relative rounded-lg border border-[#14532D] bg-[#103824] p-1.5 text-slate-200 hover:border-[#A6FF00]/60 hover:text-white"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#A6FF00] text-[9px] font-extrabold text-[#0B1F17]">
                {Math.max(1, 3 - renewedCount)}
              </span>
            </button>

            {showAlerts && (
              <div className="absolute right-0 top-9 z-30 w-64 rounded-xl border border-[#14532D] bg-[#0B1F17] p-3 shadow-2xl">
                <p className="text-[11px] font-bold text-white mb-2">Recent Alerts</p>
                <div className="space-y-2 text-[11px]">
                  <div className="rounded-lg bg-[#103824] p-2">
                    <p className="font-semibold text-[#D4FF80]">Membership Expiring in 3 Days</p>
                    <p className="text-slate-300">Neha Kulkarni expires on 28 Dec.</p>
                  </div>
                  <div className="rounded-lg bg-[#103824] p-2">
                    <p className="font-semibold text-[#A6FF00]">New Instagram Enquiry</p>
                    <p className="text-slate-300">Siddharth Rao asked about Annual Elite.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main App Shell: Left Sidebar + Interactive Content */}
      <div className="grid md:grid-cols-[148px_1fr]">
        {/* Sidebar (Vertical on md+, Horizontal scrollable pills on mobile) */}
        <nav
          aria-label="Interactive dashboard sections"
          className="flex md:flex-col gap-1 overflow-x-auto border-b md:border-b-0 md:border-r border-[#14532D]/60 bg-[#0B1F17] p-2"
        >
          {NAV_VIEWS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#A6FF00] text-[#0B1F17] shadow-sm'
                    : 'text-slate-300 hover:bg-[#103824] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}

          <div className="mt-auto hidden md:block rounded-xl border border-[#14532D] bg-[#103824]/70 p-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#A6FF00] text-[10px] font-extrabold text-[#0B1F17]">
                VM
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-white">Vikram M.</p>
                <p className="truncate text-[10px] text-[#D4FF80]/80">Gym Owner</p>
              </div>
            </div>
          </div>
        </nav>

        {/* Interactive Content Pane (fixed height so dashboard size never shifts across tabs) */}
        <div className="p-3.5 sm:p-4 bg-[#07140F] h-[410px] sm:h-[400px] overflow-y-auto flex flex-col justify-between">
          {/* Live Feedback Toast */}
          {toast && (
            <div className="mb-2.5 flex items-center gap-2 rounded-lg border border-[#A6FF00]/50 bg-[#14532D]/70 px-3 py-1.5 text-[11px] font-semibold text-[#D4FF80]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A6FF00]" />
              <span>{toast}</span>
            </div>
          )}

          {activeView === 'dashboard' && (
            <div className="space-y-3">
              {/* Top KPI Cards */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveView('members')}
                  className="rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-2.5 text-left transition-colors hover:border-[#A6FF00]/50"
                >
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-300">
                    <span>Total Members</span>
                    <Users className="h-3 w-3 text-[#A6FF00]" />
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-white tabular-nums">
                    {displayTotalMembers}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView('attendance')}
                  className="rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-2.5 text-left transition-colors hover:border-[#A6FF00]/50"
                >
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-300">
                    <span>Today’s Check-ins</span>
                    <QrCode className="h-3 w-3 text-[#A6FF00]" />
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-[#A6FF00] tabular-nums">
                    {displayCheckins}
                  </p>
                </button>

                <div className="rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-300">
                    <span>Expiring Soon</span>
                    <AlertCircle className="h-3 w-3 text-[#D4FF80]" />
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-[#D4FF80] tabular-nums">
                    {displayExpiring}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveView('payments')}
                  className="rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-2.5 text-left transition-colors hover:border-[#A6FF00]/50"
                >
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-300">
                    <span>Collections</span>
                    <IndianRupee className="h-3 w-3 text-[#A6FF00]" />
                  </div>
                  <p className="mt-1 text-base sm:text-lg font-extrabold text-white tabular-nums">
                    {base.monthlyCollections}
                  </p>
                </button>
              </div>

              {/* Revenue Trend + Upcoming Expirations */}
              <div className="grid gap-3 lg:grid-cols-12">
                <div className="lg:col-span-6 rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-white">Monthly Revenue</p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#A6FF00]">
                      <TrendingUp className="h-3 w-3" /> +12.4%
                    </span>
                  </div>
                  <div className="mt-3 flex h-24 items-end gap-2">
                    {base.collectionTrend.map((item, idx) => {
                      const isLatest = idx === base.collectionTrend.length - 1;
                      return (
                        <div key={item.month} className="group flex flex-1 flex-col items-center gap-1">
                          <span className="text-[9px] font-semibold text-slate-300 group-hover:text-white tabular-nums">
                            {item.value}
                          </span>
                          <div className="flex h-14 w-full items-end overflow-hidden rounded bg-[#103824]">
                            <div
                              style={{ height: `${item.amount}%` }}
                              className={`w-full rounded-t transition-all duration-300 ${
                                isLatest ? 'bg-[#A6FF00]' : 'bg-[#229B52] group-hover:bg-[#A6FF00]'
                              }`}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-slate-300">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Clickable Upcoming Membership Expirations */}
                <div className="lg:col-span-6 rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-bold text-white">Upcoming Expirations</p>
                    <span className="text-[10px] text-slate-300">Click Renew to test</span>
                  </div>
                  <div className="space-y-2">
                    {expirations.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-lg bg-[#103824]/80 px-2.5 py-1.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-bold text-white">{item.name}</p>
                          <p className="truncate text-[10px] text-slate-300">
                            {item.plan} • {item.exp}
                          </p>
                        </div>
                        {item.renewed ? (
                          <span className="shrink-0 rounded-full bg-[#14532D] px-2 py-0.5 text-[10px] font-bold text-[#A6FF00]">
                            Renewed
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRenew(item.id)}
                            className="shrink-0 rounded-md bg-[#A6FF00] px-2.5 py-1 text-[10px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
                          >
                            Renew
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'members' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-white">Members Directory</p>
                  <p className="text-[10px] text-slate-300">
                    Add a demo member or search by name
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddMember((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#A6FF00] px-2.5 py-1.5 text-[11px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
                >
                  <Plus className="h-3 w-3" /> Add Member
                </button>
              </div>

              {showAddMember && (
                <form
                  onSubmit={handleAddDemoMember}
                  className="flex items-center gap-2 rounded-xl border border-[#14532D] bg-[#0B1F17] p-2.5"
                >
                  <input
                    type="text"
                    required
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="Enter member name (e.g. Kiran Patel)"
                    className="flex-1 rounded-lg border border-[#14532D] bg-[#103824] px-2.5 py-1.5 text-xs text-white placeholder:text-slate-300/70 focus:border-[#A6FF00] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#A6FF00] px-3 py-1.5 text-[11px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
                  >
                    Save
                  </button>
                </form>
              )}

              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {filteredMembers.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-xl border border-[#14532D]/70 bg-[#0B1F17] px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-white">
                        {m.name}{' '}
                        <span className="ml-1 text-[10px] font-normal text-slate-300">{m.id}</span>
                      </p>
                      <p className="text-[10px] text-slate-300">
                        {m.plan} • {m.branch}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        m.status === 'Active'
                          ? 'bg-[#14532D] text-[#A6FF00]'
                          : m.status === 'Expiring Soon'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {m.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'attendance' && (
            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold text-white">Front-Desk QR &amp; PIN Check-In</p>
                <p className="text-[10px] text-slate-300">
                  Click a member below to test instant check-in verification
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickCheckin('Aarav Sharma (Active)', false)}
                  className="flex items-center gap-2 rounded-xl border border-[#A6FF00]/40 bg-[#14532D]/60 p-3 text-left hover:bg-[#14532D]"
                >
                  <QrCode className="h-5 w-5 text-[#A6FF00] shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-white">Scan Active QR</p>
                    <p className="text-[10px] text-[#D4FF80]">Aarav Sharma</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickCheckin('Ishita Sen (Expired)', true)}
                  className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-left hover:bg-red-500/20"
                >
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-white">Scan Expired QR</p>
                    <p className="text-[10px] text-red-300">Ishita Sen</p>
                  </div>
                </button>
              </div>

              {checkinResult ? (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border p-3 ${
                    checkinResult.ok
                      ? 'border-[#A6FF00]/50 bg-[#14532D]/70 text-[#D4FF80]'
                      : 'border-red-500/40 bg-red-500/15 text-red-200'
                  }`}
                >
                  {checkinResult.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A6FF00] mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-white">{checkinResult.title}</p>
                    <p className="mt-0.5 text-[11px]">{checkinResult.detail}</p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#14532D]/70 bg-[#0B1F17] p-3 text-[11px] text-slate-300">
                  Today’s Check-ins: <strong className="text-white">{displayCheckins}</strong> •
                  Active QR codes block screenshot sharing and duplicate same-day scans.
                </div>
              )}
            </div>
          )}

          {activeView === 'payments' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-white">Fees &amp; Pending Dues</p>
                  <p className="text-[10px] text-slate-300">
                    Select payment method and collect due fees
                  </p>
                </div>
                <div className="inline-flex rounded-lg border border-[#14532D] bg-[#0B1F17] p-0.5 text-[10px] font-bold">
                  {['Cash', 'UPI', 'Card'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`rounded-md px-2 py-1 ${
                        paymentMode === mode ? 'bg-[#A6FF00] text-[#0B1F17]' : 'text-slate-300'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {expirations.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-[#14532D]/70 bg-[#0B1F17] px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-white">{item.name}</p>
                      <p className="text-[10px] text-slate-300">
                        {item.plan} • {item.amount}
                      </p>
                    </div>
                    {item.renewed ? (
                      <span className="rounded-full bg-[#14532D] px-2.5 py-0.5 text-[10px] font-bold text-[#A6FF00]">
                        Paid ({paymentMode})
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRenew(item.id)}
                        className="rounded-lg bg-[#A6FF00] px-2.5 py-1 text-[10px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
                      >
                        Collect {item.amount}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'enquiries' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">Walk-In &amp; Call Enquiries</p>
                  <p className="text-[10px] text-slate-300">
                    Convert interested visitors into members in one click
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#103824] px-2 py-0.5 text-[10px] font-semibold text-[#D4FF80]">
                  <UserPlus className="h-3 w-3 text-[#A6FF00]" />
                  {convertedCount} Converted
                </span>
              </div>

              <div className="space-y-2">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="flex items-center justify-between rounded-xl border border-[#14532D]/70 bg-[#0B1F17] px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-white">{enq.name}</p>
                      <p className="text-[10px] text-slate-300">{enq.source}</p>
                    </div>
                    {enq.converted ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#14532D] px-2.5 py-0.5 text-[10px] font-bold text-[#A6FF00]">
                        <UserCheck className="h-3 w-3" /> Joined
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleConvertEnquiry(enq.id)}
                        className="rounded-lg bg-[#A6FF00] px-2.5 py-1 text-[10px] font-extrabold text-[#0B1F17] hover:bg-[#BCFF33]"
                      >
                        Convert
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subtle Bottom Hint Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#14532D]/70 pt-2.5 text-[10px] text-slate-300">
            <span>Try clicking sidebar tabs, switching branches, or renewing a member</span>
            <span className="font-semibold text-[#A6FF00]">
              {base.label} • {base.pendingDues} Pending
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

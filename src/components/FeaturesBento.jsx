import {
  AlertTriangle,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Dumbbell,
  FileText,
  QrCode,
  UserPlus,
  Users,
} from 'lucide-react';

export default function FeaturesBento() {
  return (
    <section id="features" className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
            Features by Category
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
            Everything You Need to Run Your Gym Smoothly
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Simple, practical tools designed for gym owners, front-desk staff, and trainers.
          </p>
        </div>

        <div className="mt-10 space-y-12 sm:space-y-16">
          {/* Category 1: Member & Plan Management (Text Left, UI Mockup Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F141A] text-white">
                <Users className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Member &amp; Plan Management
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Add new members in seconds with full profile details, emergency contacts, and
                photos. The software automatically warns you if a phone number is already
                registered. Create your own 1-month, 3-month, 6-month, or yearly plans with custom
                pricing and renew them with one click.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Instant duplicate phone number warning at registration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Custom 1, 3, 6, and 12-month membership plans</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>One-click plan renewals with clear Active / Expiring badges</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_14px_38px_rgba(15,20,26,0.05)]">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Member Profile Card */}
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F141A] text-xs font-bold text-white">
                          RK
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0F141A]">Rohan Kulkarni</p>
                          <p className="text-[11px] text-[#64748B] tabular-nums">+91 98450 11223</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                        Active
                      </span>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Current Plan</span>
                        <span className="font-semibold text-[#0F141A]">12-Month Full Access</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Emergency Contact</span>
                        <span className="font-semibold text-[#0F141A] tabular-nums">+91 98450 99887</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Next Renewal</span>
                        <span className="font-semibold text-[#16A34A]">14 Oct 2027</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="mt-4 w-full rounded-lg bg-[#0F141A] py-2 text-xs font-semibold text-white"
                    >
                      1-Click Renew Plan
                    </button>
                  </div>

                  {/* Add New Member Card */}
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F141A]">
                        <UserPlus className="h-4 w-4 text-[#DC2626]" />
                        Add New Member
                      </span>
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-[#D97706]">
                        Expiring Soon
                      </span>
                    </div>
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                        <span className="block text-[10px] text-[#64748B]">Member Name</span>
                        <span className="font-semibold text-[#0F141A]">Meera Nair</span>
                      </div>
                      <div className="rounded-lg border border-amber-300 bg-amber-50/60 px-3 py-2">
                        <span className="block text-[10px] text-[#D97706] font-semibold">
                          Phone Check: +91 99001 44556
                        </span>
                        <span className="text-[11px] font-bold text-[#0F141A]">
                          Already registered in Indiranagar Branch
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 2: Safe QR & PIN Attendance (Image Left, Text Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-5 sm:p-7 text-white shadow-[0_14px_38px_rgba(15,20,26,0.12)]">
                <div className="grid gap-4 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-6 overflow-hidden rounded-xl border border-slate-800">
                    <img
                      src="/images/qr-checkin-desk.jpg"
                      alt="Member scanning personal QR code at gym front desk"
                      className="h-52 w-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-6 space-y-3">
                    <div className="rounded-xl border border-emerald-500/40 bg-[#1E293B] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-400">
                          Check-In Approved
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      </div>
                      <p className="mt-1 text-sm font-bold text-white">Rohan Kulkarni</p>
                      <p className="text-[11px] text-slate-300">
                        Annual Plan • Checked in at 07:14 AM
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#DC2626]/50 bg-[#1E293B] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-red-400">
                          Membership Expired
                        </span>
                        <AlertTriangle className="h-4 w-4 text-red-400" />
                      </div>
                      <p className="mt-1 text-sm font-bold text-white">Amit Verma</p>
                      <p className="text-[11px] text-slate-300">
                        Plan ended 3 days ago • Collect ₹2,500 renewal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                <QrCode className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Safe QR &amp; PIN Attendance
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Every member checks in from their phone using a personal QR code (or a quick PIN
                code at the front desk if a camera isn’t used). If a member’s fees are expired, the
                screen immediately alerts your staff. No one can share a screenshot or check in twice
                on the same day.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Personal QR code on member’s phone or quick front-desk PIN</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Instant red alert if membership fees are expired</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Blocks shared screenshots and duplicate same-day check-ins</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Category 3: Fees, Pending Dues & Instant Bills (Text Left, UI Mockup Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F141A] text-white">
                <CreditCard className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Fees, Pending Dues &amp; Instant Bills
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Record Cash, UPI, Card, or Bank Transfer payments neatly in one place. See exactly
                who has paid and who still owes fees. Generate clean, professional PDF receipts for
                every payment and never lose track of monthly collections.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Track Cash, UPI, Card, and Bank Transfer payments together</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Clear Paid vs Pending Dues list for quick follow-up</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Downloadable PDF receipt for every fee payment</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_14px_38px_rgba(15,20,26,0.05)]">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm space-y-3">
                    <p className="text-xs font-bold text-[#0F141A]">Monthly Fee Summary</p>
                    <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                      <span className="text-[11px] text-[#64748B]">Total Collections</span>
                      <p className="text-xl font-extrabold text-[#0F141A] tabular-nums">₹3,92,000</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
                        <span className="text-[10px] font-semibold text-[#16A34A]">Paid</span>
                        <p className="text-sm font-bold text-[#0F141A] tabular-nums">₹3,67,500</p>
                      </div>
                      <div className="rounded-lg bg-[#FEF2F2] border border-[#FEE2E2] p-2.5">
                        <span className="text-[10px] font-semibold text-[#DC2626]">Pending</span>
                        <p className="text-sm font-bold text-[#DC2626] tabular-nums">₹24,500</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F141A]">
                          <FileText className="h-4 w-4 text-[#DC2626]" />
                          Receipt #INV-884
                        </span>
                        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                          PAID
                        </span>
                      </div>
                      <div className="mt-3 space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Member</span>
                          <span className="font-semibold text-[#0F141A]">Rohan Kulkarni</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Payment Mode</span>
                          <span className="font-semibold text-[#0F141A]">UPI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#64748B]">Amount</span>
                          <span className="font-bold text-[#0F141A] tabular-nums">₹14,999</span>
                        </div>
                      </div>
                    </div>
                    <span className="mt-4 block w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 text-center text-xs font-semibold text-[#0F141A]">
                      Download PDF Receipt
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 4: Enquiry & Walk-In Follow-Up (UI Mockup Left, Text Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_14px_38px_rgba(15,20,26,0.05)]">
                <p className="text-xs font-bold text-[#0F141A] mb-3">
                  Walk-In &amp; Enquiry Follow-Up Board
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    {
                      stage: 'New',
                      badge: 'bg-slate-200 text-[#0F141A]',
                      name: 'Karan Joshi',
                      note: 'Walk-in • Today',
                    },
                    {
                      stage: 'Contacted',
                      badge: 'bg-blue-100 text-blue-800',
                      name: 'Priya Menon',
                      note: 'Call at 5:00 PM',
                    },
                    {
                      stage: 'Trial',
                      badge: 'bg-amber-100 text-[#D97706]',
                      name: 'Vikram Singh',
                      note: 'Trial tomorrow',
                    },
                    {
                      stage: 'Joined',
                      badge: 'bg-emerald-100 text-[#16A34A]',
                      name: 'Sneha Patel',
                      note: '6-Month Plan',
                    },
                  ].map((col) => (
                    <div
                      key={col.stage}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm"
                    >
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold ${col.badge}`}
                      >
                        {col.stage}
                      </span>
                      <p className="mt-2.5 text-xs font-bold text-[#0F141A]">{col.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">{col.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                <ClipboardList className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Enquiry &amp; Walk-In Follow-Up
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Never forget a potential member who visited your gym or called to ask about
                pricing. Save every enquiry, set a follow-up date, track trial sessions, and convert
                interested leads into active members with one click.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Save walk-ins, phone calls, and social media enquiries</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Set follow-up reminders and track trial workouts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Convert any enquiry into a member with one click</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Category 5: Trainer & Workout Management (Text Left, Photo + Card Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F141A] text-white">
                <Dumbbell className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Trainer &amp; Workout Management
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Add your trainers, assign members to them, manage daily training schedules, and
                share simple workout plans directly with members—keeping everyone aligned and
                accountable.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Assign members to specific trainers in seconds</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Manage daily coaching schedules and member check-ins</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Share weekly workout plans straight to the member’s phone</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_14px_38px_rgba(15,20,26,0.05)]">
                <div className="grid gap-4 sm:grid-cols-12 items-center">
                  <img
                    src="/images/trainer-coaching.jpg"
                    alt="Gym trainer coaching a member with a workout plan"
                    className="sm:col-span-6 h-52 w-full rounded-xl object-cover border border-[#E2E8F0]"
                  />
                  <div className="sm:col-span-6 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                    <div className="border-b border-[#E2E8F0] pb-2.5">
                      <p className="text-xs font-bold text-[#0F141A]">Trainer: Arjun Menon</p>
                      <p className="text-[11px] text-[#64748B]">18 Assigned Members • Morning Shift</p>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-2">
                        <span className="font-semibold text-[#0F141A]">Ananya Sharma</span>
                        <span className="text-[#16A34A] font-semibold">7:00 AM</span>
                      </div>
                      <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-2">
                        <span className="font-semibold text-[#0F141A]">Karthik Reddy</span>
                        <span className="text-[#16A34A] font-semibold">8:00 AM</span>
                      </div>
                      <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-2">
                        <span className="font-semibold text-[#0F141A]">Siddharth Rao</span>
                        <span className="text-[#D97706] font-semibold">9:00 AM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 6: Multi-Branch Control & Clear Reports (Visual Left, Text Right) */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#F8FAFC] p-5 sm:p-7 shadow-[0_14px_38px_rgba(15,20,26,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F141A]">
                    <Building2 className="h-4 w-4 text-[#DC2626]" />
                    Selected Branch: All Branches (3)
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A]">
                    <BarChart3 className="h-3.5 w-3.5" /> Live Monthly Report
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { name: 'Indiranagar', amount: '₹3,92,000', checkins: '154 today', pct: '85%' },
                    { name: 'Koramangala', amount: '₹2,68,500', checkins: '112 today', pct: '68%' },
                    { name: 'HSR Layout', amount: '₹1,86,000', checkins: '76 today', pct: '52%' },
                  ].map((b) => (
                    <div
                      key={b.name}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm"
                    >
                      <p className="text-xs font-bold text-[#0F141A]">{b.name}</p>
                      <p className="mt-1 text-base font-extrabold text-[#0F141A] tabular-nums">
                        {b.amount}
                      </p>
                      <p className="text-[11px] text-[#64748B]">{b.checkins}</p>
                      <div className="mt-2.5 h-2 w-full rounded-full bg-[#F8FAFC] overflow-hidden">
                        <div className="h-full rounded-full bg-[#DC2626]" style={{ width: b.pct }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#0F141A]">
                Multi-Branch Control &amp; Clear Reports
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Running more than one gym location? Switch between branches instantly from one
                login. Track daily attendance, monthly fee collections, and expiring plans without
                calling branch staff for updates.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Switch between any branch from a single owner login</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>See daily check-ins and monthly collections at a glance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Spot expiring plans early without calling branch staff</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

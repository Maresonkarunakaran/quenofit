import {
  Building2,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Dumbbell,
  QrCode,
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
          {/* Category 1: Member & Plan Management */}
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
                  <span>One-click plan renewals with clear Expiring Soon &amp; Expired alerts</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                <img
                  src="/images/features/member-plans.png"
                  alt="QUENOFIT Upcoming Membership Expirations and 1-Click Renew UI"
                  className="w-full h-auto rounded-2xl object-contain"
                />
              </div>
            </div>
          </div>

          {/* Category 2: Safe QR & PIN Attendance */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.12)]">
                <div className="grid gap-4 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-slate-800">
                    <img
                      src="/images/qr-checkin-desk.jpg"
                      alt="Member scanning personal QR code at gym front desk"
                      className="h-56 w-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-[#121212]">
                    <img
                      src="/images/features/attendance.png"
                      alt="QUENOFIT Today's Attendance Summary and Scanner UI"
                      className="w-full h-auto object-contain"
                    />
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

          {/* Category 3: Fees, Pending Dues & Instant Bills */}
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
                  <span>Clear Paid vs Pending Dues summary for quick follow-up</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Downloadable PDF receipt for every fee payment</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                <img
                  src="/images/features/payments.png"
                  alt="QUENOFIT Monthly Collections, Pending Payments and Revenue Chart UI"
                  className="w-full max-h-[380px] rounded-2xl object-contain mx-auto"
                />
              </div>
            </div>
          </div>

          {/* Category 4: Enquiry & Walk-In Follow-Up */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                <img
                  src="/images/features/enquiries.png"
                  alt="QUENOFIT Recent Walk-In and Social Enquiries Follow-Up UI"
                  className="w-full h-auto rounded-2xl object-contain"
                />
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

          {/* Category 5: Trainer & Workout Management */}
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
                  <span>Manage daily coaching schedules and live 1-on-1 sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Share weekly workout plans straight to the member’s phone</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                <div className="grid gap-4 sm:grid-cols-12 items-center">
                  <img
                    src="/images/trainer-coaching.jpg"
                    alt="Gym trainer coaching a member with a workout plan"
                    className="sm:col-span-6 h-64 w-full rounded-2xl object-cover border border-slate-800"
                  />
                  <div className="sm:col-span-6 flex justify-center">
                    <img
                      src="/images/features/trainer.png"
                      alt="QUENOFIT Trainer App Live Session and Assigned Members UI"
                      className="max-h-72 w-auto rounded-2xl border border-slate-800 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 6: Multi-Branch Control & Clear Reports */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-6 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                <img
                  src="/images/features/reports.png"
                  alt="QUENOFIT Multi-Branch Monthly Revenue and Member Growth Charts"
                  className="w-full h-auto rounded-2xl object-contain"
                />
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
                  <span>See monthly revenue and member growth at a glance</span>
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

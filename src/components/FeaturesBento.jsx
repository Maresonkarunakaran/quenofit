import { useState } from 'react';
import {
  Award,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Dumbbell,
  FileSpreadsheet,
  MessageSquare,
  QrCode,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
  Users,
  Utensils,
} from 'lucide-react';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Categories' },
  { id: 'owner', label: 'Gym Owner' },
  { id: 'manager', label: 'Branch Manager' },
  { id: 'trainer', label: 'Trainer' },
  { id: 'member', label: 'Member' },
];

const FEATURE_CATEGORIES = [
  {
    id: 'owner',
    badge: '01 • Gym Owner',
    title: 'Gym Owner Features',
    subtitle:
      'Complete control over all branches, collections, staff roles, plans, and downloadable reports.',
    features: [
      {
        icon: Building2,
        accent: 'bg-[#DC2626] text-white',
        title: 'Multi-Branch Control & Reports',
        description:
          'Switch between gym locations from one login. Review membership, revenue, attendance, class, and trainer reports and export them to PDF or Excel.',
        bullets: [
          'Instant branch switcher for one or multiple gym locations',
          '6-month revenue and active member growth charts',
          'Export membership, attendance, and revenue reports to PDF or Excel',
        ],
        image: '/images/features/reports.png',
        imageAlt: 'QUENOFIT Gym Owner Monthly Revenue and Member Growth Reports',
      },
      {
        icon: CreditCard,
        accent: 'bg-[#0F141A] text-white',
        title: 'Revenue, Fees & Instant Bills',
        description:
          'Track Cash, UPI, Card, and Bank Transfer payments in one place. Spot paid vs pending dues immediately and issue clean PDF invoices and receipts.',
        bullets: [
          'Record Cash, UPI, Card, and Bank Transfer fees neatly',
          'Clear Paid vs Pending Dues summary for quick follow-up',
          'Instant downloadable PDF invoices and receipts for every payment',
        ],
        image: '/images/features/payments.png',
        imageAlt: 'QUENOFIT Monthly Collections, Pending Payments and Revenue Chart',
      },
    ],
    modules: [
      {
        icon: Building2,
        title: 'My Gym Profile',
        detail: 'Manage gym details, business hours, branding, and photo gallery.',
      },
      {
        icon: CreditCard,
        title: 'Membership Plans',
        detail: 'Create custom plans with duration, pricing, offers, and expiry alerts.',
      },
      {
        icon: Users,
        title: 'Member Management',
        detail: 'Add members, view history, and transfer, freeze, or reactivate plans.',
      },
      {
        icon: QrCode,
        title: 'QR & PIN Attendance',
        detail: 'Fast front-desk check-ins with daily and monthly visit reports.',
      },
      {
        icon: Award,
        title: 'Trainer Management',
        detail: 'Add trainers, assign members, and track ratings and performance.',
      },
      {
        icon: Calendar,
        title: 'Class Schedule',
        detail: 'Create fitness classes with timings, capacity, bookings, and reminders.',
      },
      {
        icon: TrendingUp,
        title: 'Progress Tracking',
        detail: 'Review member measurements, charts, transformation photos, and goals.',
      },
      {
        icon: Bell,
        title: 'Smart Notifications',
        detail: 'Send expiry alerts, fee reminders, and WhatsApp, SMS, or Email updates.',
      },
      {
        icon: FileSpreadsheet,
        title: 'Reports & Analytics',
        detail: 'Export membership, revenue, attendance, and class reports in PDF or Excel.',
      },
      {
        icon: Settings,
        title: 'Business Settings',
        detail: 'Configure billing, staff roles, multiple branches, and access control.',
      },
    ],
  },
  {
    id: 'manager',
    badge: '02 • Branch Manager',
    title: 'Branch Manager Features',
    subtitle:
      'Everything the front desk needs for fast admissions, QR check-ins, fee collection, and walk-in follow-ups.',
    features: [
      {
        icon: Users,
        accent: 'bg-[#0F141A] text-white',
        title: 'Member & Plan Management',
        description:
          'Add new members in seconds with emergency contacts and duplicate-phone warnings. Manage renewals, plan freezes, or branch transfers right at the desk.',
        bullets: [
          'Automatic warning if a phone number is already registered',
          'Clear Expiring Soon and Expired badges for timely follow-up',
          'One-click plan renewals, freezes, and reactivations',
        ],
        image: '/images/features/member-plans.png',
        imageAlt: 'QUENOFIT Upcoming Membership Expirations and Renew UI',
      },
      {
        icon: QrCode,
        accent: 'bg-[#DC2626] text-white',
        title: 'Safe QR & PIN Attendance + Live Floor Activity',
        description:
          'Members check in using a personal QR code or a quick desk PIN. Expired fees trigger an instant alert, and staff see who is currently on the gym floor.',
        bullets: [
          'Blocks shared screenshots and duplicate same-day check-ins',
          'Instant red alert if a member’s fees are expired',
          'Live Checked In / Checked Out activity log for your branch',
        ],
        dualImages: [
          {
            src: '/images/features/attendance.png',
            alt: 'QUENOFIT Attendance Summary UI',
          },
          {
            src: '/images/features/branch-activity.png',
            alt: 'QUENOFIT Branch Live Gym Activity UI',
          },
        ],
      },
      {
        icon: ClipboardList,
        accent: 'bg-[#0F141A] text-white',
        title: 'Enquiry & Walk-In Follow-Up',
        description:
          'Save every walk-in visitor, phone call, or Instagram enquiry in one place. Set follow-up reminders, track trial sessions, and convert visitors into members.',
        bullets: [
          'Track enquiries by source (Walk-in, Instagram, Referral, Google)',
          'New, Contacted, and Interested status badges with follow-up dates',
          'Convert trial visitors into paid members in one click',
        ],
        image: '/images/features/enquiries.png',
        imageAlt: 'QUENOFIT Recent Enquiries and Follow-Up UI',
      },
    ],
    modules: [
      {
        icon: Users,
        title: 'Daily Admissions',
        detail: 'Register walk-ins fast with profile photos and emergency contacts.',
      },
      {
        icon: CreditCard,
        title: 'Branch Fee Entry',
        detail: 'Collect Cash, UPI, or Card fees and issue instant receipts.',
      },
      {
        icon: Calendar,
        title: 'Class Bookings',
        detail: 'Manage daily class capacity, check-ins, and member waitlists.',
      },
      {
        icon: Bell,
        title: 'Follow-Up Reminders',
        detail: 'Daily alerts for expiring plans and scheduled enquiry calls.',
      },
    ],
  },
  {
    id: 'trainer',
    badge: '03 • Trainer',
    title: 'Trainer Features',
    subtitle:
      'Focused coaching tools for assigned members, workout and diet plans, progress, and schedules—zero revenue access.',
    features: [
      {
        icon: Dumbbell,
        accent: 'bg-[#DC2626] text-white',
        title: 'Assigned Members, Live Sessions & Workout Plans',
        description:
          'Trainers see only their assigned members, daily coaching schedules, and live 1-on-1 sessions. They can assign workout and diet plans while gym income stays private.',
        bullets: [
          'View only assigned members, fitness goals, and daily schedules',
          'Track live 1-on-1 sessions, completed workouts, and pending plans',
          'Trainers cannot see gym fee collections, invoices, or revenue',
        ],
        dualImages: [
          {
            src: '/images/trainer-coaching.jpg',
            alt: 'Personal trainer coaching a gym member',
            isPhoto: true,
          },
          {
            src: '/images/features/trainer.png',
            alt: 'QUENOFIT Trainer App UI',
          },
        ],
      },
    ],
    modules: [
      {
        icon: UserCheck,
        title: 'My Profile',
        detail: 'Manage personal details, certifications, and coaching specialization.',
      },
      {
        icon: Dumbbell,
        title: 'Training Plans',
        detail: 'Create workout plans with exercise guides, sets, reps, and videos.',
      },
      {
        icon: Utensils,
        title: 'Diet Plans',
        detail: 'Assign personalized meal schedules with nutrition and water tracking.',
      },
      {
        icon: QrCode,
        title: 'Member Attendance',
        detail: 'Check members in/out and view daily or monthly attendance summaries.',
      },
      {
        icon: TrendingUp,
        title: 'Progress Tracking',
        detail: 'Log member body measurements, stats, and transformation photos.',
      },
      {
        icon: Users,
        title: 'Assigned Members',
        detail: 'View member goals, track activity, and set coaching follow-ups.',
      },
      {
        icon: Calendar,
        title: 'Class Schedule',
        detail: 'See assigned class timings and the enrolled member list.',
      },
      {
        icon: BarChart3,
        title: 'Trainer Performance',
        detail: 'Track member results, ratings, reviews, and coaching targets.',
      },
      {
        icon: Bell,
        title: 'Coach Alerts',
        detail: 'Get notified for class reminders, new members, and plan updates.',
      },
      {
        icon: Star,
        title: 'Feedback & Reviews',
        detail: 'Read member ratings and reviews to keep coaching quality high.',
      },
    ],
  },
  {
    id: 'member',
    badge: '04 • Member',
    title: 'Member Features',
    subtitle:
      'A clean, phone-friendly app for QR check-ins, daily workouts, diet plans, class bookings, and receipts.',
    features: [
      {
        icon: UserCheck,
        accent: 'bg-[#0F141A] text-white',
        title: 'Personal QR, Daily Workouts, Streaks & Recovery',
        description:
          'Every member gets a clean mobile screen showing their plan expiry date, personal QR code for entry, workout and diet plans, daily streaks, and muscle recovery.',
        bullets: [
          'Personal QR code & backup PIN for fast 3-second gym entry',
          'Follow today’s assigned workout plan with sets, reps, and videos',
          'Track attendance streaks, muscle recovery, and past fee receipts',
        ],
        dualImages: [
          {
            src: '/images/features/member-workout.png',
            alt: 'QUENOFIT Member Workout and Streak UI',
          },
          {
            src: '/images/features/member-recovery.png',
            alt: 'QUENOFIT Member Muscle Recovery UI',
          },
        ],
      },
    ],
    modules: [
      {
        icon: UserCheck,
        title: 'My Profile',
        detail: 'View personal details, fitness goals, active plan, and edit profile.',
      },
      {
        icon: Dumbbell,
        title: 'Workout Plan',
        detail: 'Follow daily exercises with sets, reps, and video instructions.',
      },
      {
        icon: Utensils,
        title: 'Diet Plan',
        detail: 'Check daily meal schedules, nutrition details, and water tracking.',
      },
      {
        icon: QrCode,
        title: 'Attendance History',
        detail: 'Check in smoothly and view your monthly attendance summary.',
      },
      {
        icon: TrendingUp,
        title: 'Progress Tracking',
        detail: 'Track weight, body measurements, progress charts, and photos.',
      },
      {
        icon: CreditCard,
        title: 'Payments & Receipts',
        detail: 'Pay fees, view payment history, and download receipts anytime.',
      },
      {
        icon: Calendar,
        title: 'Class Booking',
        detail: 'Browse class schedules, check trainer details, and book spots.',
      },
      {
        icon: Sparkles,
        title: 'Stories & Updates',
        detail: 'Read gym announcements, offers, events, and fitness tips.',
      },
      {
        icon: Bell,
        title: 'Notifications',
        detail: 'Get plan updates, class reminders, and 7-day expiry alerts.',
      },
      {
        icon: MessageSquare,
        title: 'Feedback & Reviews',
        detail: 'Rate your trainer and share feedback directly from the app.',
      },
    ],
  },
];

export default function FeaturesBento() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? FEATURE_CATEGORIES
      : FEATURE_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="features" className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              Features by Role Category
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
              Built for Every Person in Your Gym
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Explore every feature across Gym Owner, Branch Manager, Trainer, and Member—with
              real screens from QUENOFIT.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter features by role"
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 shadow-sm"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0F141A] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#0F141A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Role Categories */}
        <div className="mt-10 space-y-14">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8"
            >
              <div className="border-b border-[#E2E8F0] pb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] border border-[#FEE2E2] px-3 py-1 text-xs font-bold text-[#DC2626]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {category.badge}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-[#0F141A] sm:text-3xl">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B] sm:text-base">{category.subtitle}</p>
              </div>

              <div className="mt-8 space-y-10">
                {category.features.map((feat, idx) => {
                  const Icon = feat.icon;
                  const imageFirst = idx % 2 === 1;

                  return (
                    <div
                      key={feat.title}
                      className="grid items-center gap-8 lg:grid-cols-12"
                    >
                      {/* Text Column */}
                      <div
                        className={`lg:col-span-5 ${
                          imageFirst ? 'order-1 lg:order-2' : ''
                        }`}
                      >
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${feat.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="mt-4 text-xl font-extrabold text-[#0F141A] sm:text-2xl">
                          {feat.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                          {feat.description}
                        </p>
                        <ul className="mt-5 space-y-2.5 text-sm text-[#1E293B]">
                          {feat.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Cropped UI Image Column */}
                      <div
                        className={`lg:col-span-7 ${
                          imageFirst ? 'order-2 lg:order-1' : ''
                        }`}
                      >
                        <div className="rounded-3xl border border-[#E2E8F0]/80 bg-[#0F141A] p-4 sm:p-5 shadow-[0_14px_38px_rgba(15,20,26,0.1)]">
                          {feat.dualImages ? (
                            <div className="grid gap-4 sm:grid-cols-2 items-center">
                              {feat.dualImages.map((img) => (
                                <div
                                  key={img.src}
                                  className="overflow-hidden rounded-2xl border border-slate-800 bg-[#121212] flex justify-center"
                                >
                                  <img
                                    src={img.src}
                                    alt={img.alt}
                                    className={
                                      img.isPhoto
                                        ? 'h-64 w-full object-cover'
                                        : 'max-h-72 w-full object-contain'
                                    }
                                  />
                                </div>
                              ))}
                            </div>
                          ) : (
                            <img
                              src={feat.image}
                              alt={feat.imageAlt}
                              className="w-full max-h-[360px] rounded-2xl object-contain mx-auto"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Complete Role Feature Modules Grid */}
              {category.modules && category.modules.length > 0 && (
                <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Everything Included for {category.title.replace(' Features', '')}
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {category.modules.map((mod) => {
                      const ModIcon = mod.icon;
                      return (
                        <div
                          key={mod.title}
                          className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_2px_10px_rgba(15,20,26,0.03)]"
                        >
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626]">
                              <ModIcon className="h-3.5 w-3.5" />
                            </span>
                            <h5 className="text-xs font-bold text-[#0F141A]">{mod.title}</h5>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                            {mod.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

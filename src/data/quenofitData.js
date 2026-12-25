export const BRANCH_DASHBOARD_DATA = {
  all: {
    label: 'All Branches (3)',
    totalMembers: '1,482',
    activeMembers: '1,294',
    expiring7Days: '38',
    todayCheckins: '342',
    monthlyCollections: '₹8,46,500',
    pendingDues: '₹64,200',
    newEnquiries: '29',
    collectionTrend: [
      { month: 'Jul', amount: 68, value: '₹6.8L' },
      { month: 'Aug', amount: 72, value: '₹7.2L' },
      { month: 'Sep', amount: 75, value: '₹7.5L' },
      { month: 'Oct', amount: 79, value: '₹7.9L' },
      { month: 'Nov', amount: 81, value: '₹8.1L' },
      { month: 'Dec', amount: 85, value: '₹8.5L' },
    ],
  },
  indiranagar: {
    label: 'Indiranagar Flagship',
    totalMembers: '640',
    activeMembers: '568',
    expiring7Days: '16',
    todayCheckins: '154',
    monthlyCollections: '₹3,92,000',
    pendingDues: '₹24,500',
    newEnquiries: '14',
    collectionTrend: [
      { month: 'Jul', amount: 60, value: '₹3.1L' },
      { month: 'Aug', amount: 66, value: '₹3.3L' },
      { month: 'Sep', amount: 71, value: '₹3.5L' },
      { month: 'Oct', amount: 74, value: '₹3.6L' },
      { month: 'Nov', amount: 78, value: '₹3.8L' },
      { month: 'Dec', amount: 84, value: '₹3.9L' },
    ],
  },
  koramangala: {
    label: 'Koramangala Studio',
    totalMembers: '482',
    activeMembers: '418',
    expiring7Days: '13',
    todayCheckins: '112',
    monthlyCollections: '₹2,68,500',
    pendingDues: '₹21,700',
    newEnquiries: '9',
    collectionTrend: [
      { month: 'Jul', amount: 55, value: '₹2.0L' },
      { month: 'Aug', amount: 61, value: '₹2.2L' },
      { month: 'Sep', amount: 64, value: '₹2.3L' },
      { month: 'Oct', amount: 70, value: '₹2.4L' },
      { month: 'Nov', amount: 75, value: '₹2.5L' },
      { month: 'Dec', amount: 80, value: '₹2.7L' },
    ],
  },
  hsr: {
    label: 'HSR Layout Club',
    totalMembers: '360',
    activeMembers: '308',
    expiring7Days: '9',
    todayCheckins: '76',
    monthlyCollections: '₹1,86,000',
    pendingDues: '₹18,000',
    newEnquiries: '6',
    collectionTrend: [
      { month: 'Jul', amount: 48, value: '₹1.4L' },
      { month: 'Aug', amount: 53, value: '₹1.5L' },
      { month: 'Sep', amount: 58, value: '₹1.6L' },
      { month: 'Oct', amount: 65, value: '₹1.7L' },
      { month: 'Nov', amount: 70, value: '₹1.8L' },
      { month: 'Dec', amount: 76, value: '₹1.9L' },
    ],
  },
};

export const ROLE_TABS = [
  {
    id: 'owner',
    label: 'Gym Owner',
    badge: 'All Branches View',
    accessSummary:
      'Full view of all branches, total collections, pending dues, staff, trainers, and clear monthly reports.',
    permissions: [
      'Compare members, attendance & collections across every branch',
      'Track pending dues, discounts, and paid receipts',
      'Manage Branch Managers, front-desk staff & trainers',
      'Download monthly collection and expiry reports anytime',
    ],
    restrictions: 'Private to your gym business: no outsider can ever see your gym data.',
    desktopImage: '/images/demo/owner-desktop.png',
    mobileImage: '/images/demo/owner-mobile.png',
    preview: {
      header: 'Gym Owner View — All 3 Branches',
      metrics: [
        { label: 'Total Collections', value: '₹8,46,500', tone: 'green' },
        { label: 'Pending Dues', value: '₹64,200', tone: 'red' },
        { label: 'Active Members', value: '1,294', tone: 'neutral' },
      ],
      rows: [
        { col1: 'Indiranagar Flagship', col2: '568 Active', col3: '₹3,92,000', status: 'On Track' },
        { col1: 'Koramangala Studio', col2: '418 Active', col3: '₹2,68,500', status: 'On Track' },
        { col1: 'HSR Layout Club', col2: '308 Active', col3: '₹1,86,000', status: '₹18k Due' },
      ],
    },
  },
  {
    id: 'manager',
    label: 'Branch Manager',
    badge: 'Single Branch View',
    accessSummary:
      'Daily branch operations only—admissions, QR attendance, fee entries, and local walk-in enquiries.',
    permissions: [
      'Register new members & spot duplicate phone numbers',
      'Record Cash, UPI, Card & Bank Transfer fee payments',
      'Follow up on walk-in enquiries and trial sessions',
      'Monitor today’s check-ins and expiring memberships',
    ],
    restrictions: 'Sees only their assigned branch—cannot view other branches or owner-only reports.',
    desktopImage: '/images/demo/branch-desktop.png',
    mobileImage: '/images/demo/branch-mobile.png',
    preview: {
      header: 'Branch Manager Desk — Indiranagar Flagship',
      metrics: [
        { label: 'Today’s Check-ins', value: '154', tone: 'green' },
        { label: 'Expiring in 7 Days', value: '16', tone: 'amber' },
        { label: 'Open Enquiries', value: '14', tone: 'neutral' },
      ],
      rows: [
        { col1: 'Rohan Kulkarni (#QF-1042)', col2: 'Annual Plan', col3: 'Checked in 07:14 AM', status: 'Active' },
        { col1: 'Meera Nair (#QF-0988)', col2: 'Quarterly Plan', col3: '₹2,500 Due', status: 'Expiring' },
        { col1: 'Vikramjit Singh (Enquiry)', col2: 'Trial Scheduled', col3: 'Follow up Today', status: 'Trial' },
      ],
    },
  },
  {
    id: 'trainer',
    label: 'Trainer',
    badge: 'Assigned Members Only',
    accessSummary:
      'Only their assigned members, workout plans, and daily training schedules. Keeps coaching simple and focused.',
    permissions: [
      'View only the members assigned to them',
      'Create and share simple weekly workout plans',
      'Check daily training schedules and member attendance',
      'Record fitness progress and coaching notes',
    ],
    restrictions: 'Cannot see your gym’s income, fee collections, receipts, or money reports.',
    desktopImage: null,
    mobileImage: '/images/demo/trainer-mobile.png',
    preview: {
      header: 'Trainer Workspace — My Assigned Members (18)',
      metrics: [
        { label: 'Assigned Members', value: '18', tone: 'neutral' },
        { label: 'In Gym Today', value: '11', tone: 'green' },
        { label: 'Plans to Update', value: '3', tone: 'amber' },
      ],
      rows: [
        { col1: 'Ananya Sharma', col2: 'Strength & Toning', col3: 'Checked in 06:45 AM', status: 'On Track' },
        { col1: 'Karthik Reddy', col2: 'Fat Loss + Cardio', col3: '4-day streak', status: 'On Track' },
        { col1: 'Siddharth Rao', col2: 'Muscle Gain', col3: 'Missed 3 days', status: 'Check In' },
      ],
    },
  },
  {
    id: 'member',
    label: 'Member',
    badge: 'Phone-Friendly View',
    accessSummary:
      'Clean phone-friendly view showing their plan expiry date, personal QR code, payment history, attendance summary, and workout plan.',
    permissions: [
      'Personal QR code & backup PIN for fast front-desk entry',
      'See active plan details and exact expiry date',
      'Download past fee receipts & view payment history',
      'Follow their trainer’s workout plan & attendance summary',
    ],
    restrictions: 'Sees only their own personal profile—cannot view other members or gym details.',
    desktopImage: null,
    mobileImage: '/images/demo/member-mobile.png',
    preview: {
      header: 'Member Phone View — Rohan Kulkarni',
      metrics: [
        { label: 'Plan Status', value: 'Active', tone: 'green' },
        { label: 'Expires On', value: '14 Oct 2027', tone: 'neutral' },
        { label: 'This Month', value: '22 Visits', tone: 'neutral' },
      ],
      rows: [
        { col1: 'My Entry QR Code', col2: 'Ready for Scan', col3: 'Single-Use Pass', status: 'Valid' },
        { col1: 'Receipt #INV-2026-884', col2: '₹14,999 via UPI', col3: 'Paid in Full', status: 'PDF' },
        { col1: 'My Workout Plan', col2: 'Coach: Arjun Menon', col3: 'Upper / Lower Split', status: 'Open' },
      ],
    },
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For single-branch gyms getting started.',
    monthlyPrice: 1499,
    yearlyPrice: 1199,
    popular: false,
    cta: 'Book Free Demo',
    features: [
      '1 Gym Branch included',
      'Member profiles & duplicate-phone alerts',
      'Personal QR & PIN attendance check-in',
      'Cash, UPI, Card & Bank payment tracking',
      'Instant PDF payment receipts',
      'Expiry & pending dues reminders',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For busy gyms & multi-branch teams.',
    monthlyPrice: 3499,
    yearlyPrice: 2799,
    popular: true,
    cta: 'Book Free Demo',
    features: [
      'Up to 5 Branches under one login',
      'Unlimited active members',
      'Walk-in enquiry & trial follow-up board',
      'Trainer assignments & workout plans',
      'Branch-wise collection & attendance reports',
      'Separate views for Owner, Manager, Trainer & Member',
    ],
  },
  {
    id: 'pro-chain',
    name: 'Pro Chain',
    tagline: 'For large fitness chains needing custom branch limits & dedicated onboarding.',
    monthlyPrice: null,
    yearlyPrice: null,
    popular: false,
    cta: 'Talk to Sales',
    features: [
      'Custom branch limits for large chains',
      'Dedicated data import & staff onboarding',
      'Custom branded PDF payment receipts',
      'Daily automatic backups & priority support',
      'Dedicated WhatsApp & phone assistance',
      'Tailored branch setup for your team',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Can I manage multiple branches under one account?',
    a: 'Yes. As a Gym Owner, one login lets you switch between all your branches in seconds, compare monthly fee collections and daily check-ins, and give each Branch Manager access only to their own location.',
  },
  {
    q: 'Can we record Cash and UPI payments?',
    a: 'Yes. Your front desk can record Cash, UPI, Card, and Bank Transfer payments neatly in one place, track partial or pending dues, and share clean PDF receipts for every payment.',
  },
  {
    q: 'What if a member shares a screenshot of their QR code?',
    a: 'Screenshots will not work. Every member’s QR code refreshes automatically for single-use entry, and the screen blocks anyone trying to check in twice on the same day or with an expired membership.',
  },
  {
    q: 'Will trainers be able to see our gym’s fee collections?',
    a: 'No. Trainers only see their assigned members, workout plans, and daily training schedules. Your gym’s total income, fee collections, and money reports stay completely private to you.',
  },
  {
    q: 'Does it work on mobile phones and tablets?',
    a: 'Yes. QUENOFIT works smoothly on laptops, reception desktops, tablets, and mobile phones—so owners can check daily collections on the go and members can scan in right from their phone.',
  },
];

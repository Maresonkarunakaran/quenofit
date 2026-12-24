import { CalendarX2, ClipboardX, EyeOff, UserMinus } from 'lucide-react';

const PAIN_POINTS = [
  {
    icon: CalendarX2,
    title: 'Missed Membership Expiry Dates',
    description:
      'Members keep training weeks after their plan ends because staff forget to check Excel sheets or follow up on pending fees.',
  },
  {
    icon: ClipboardX,
    title: 'Paper Books & Proxy Check-Ins',
    description:
      'Paper attendance registers get messy, and static QR screenshots get shared between friends—letting unpaid visitors walk right in.',
  },
  {
    icon: EyeOff,
    title: 'No Visibility Across Branches',
    description:
      'Calling branch staff every night for today’s Cash and UPI totals wastes hours and leaves you guessing how each location is doing.',
  },
  {
    icon: UserMinus,
    title: 'Lost Walk-In Enquiries',
    description:
      'People who visit or call about pricing get written on sticky notes and forgotten—losing ready-to-join members to nearby gyms.',
  },
];

export default function PainPoints() {
  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
            Daily Problems We Solve
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
            Stop Losing Money &amp; Time to Manual Work
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Running a growing gym on paper notebooks and spreadsheets quietly costs you renewals
            and peace of mind every single week.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between rounded-3xl border border-[#E2E8F0]/80 bg-white p-6 shadow-[0_8px_28px_rgba(15,20,26,0.04)] transition-all hover:border-[#64748B]/50 hover:shadow-[0_14px_34px_rgba(15,20,26,0.07)]"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626] border border-[#FEE2E2]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0F141A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

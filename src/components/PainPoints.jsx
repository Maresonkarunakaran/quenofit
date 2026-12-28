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
    <section className="border-b border-[#E1E8E4] bg-[#F4F7F5] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#14532D]">
            Daily Problems We Solve
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0B1F17] sm:text-4xl">
            Stop Losing Money &amp; Time to Manual Work
          </h2>
          <p className="mt-3 text-base text-[#5D6B62]">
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
                className="group flex flex-col justify-between rounded-3xl border border-[#E1E8E4] bg-white p-6 shadow-[0_8px_28px_rgba(11,31,23,0.04)] transition-all hover:border-[#14532D]/50 hover:shadow-[0_14px_34px_rgba(11,31,23,0.08)]"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F17] text-[#A6FF00] border border-[#14532D]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F17]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5D6B62]">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';

const OUTCOME_PILLARS = [
  {
    stat: '3 sec',
    label: 'Fast QR Front-Desk Check-In',
    detail: 'Instant green approval or red expiry alert—no queues at peak gym hours.',
    surface: 'bg-[#F4F7F5] border-[#E1E8E4]',
    statColor: 'text-[#0B1F17]',
    labelColor: 'text-[#0B1F17]',
    detailColor: 'text-[#5D6B62]',
  },
  {
    stat: '98%',
    label: 'On-Time Renewal Reminders',
    detail: 'Spot expiring memberships 7 days early so members renew before their plan ends.',
    surface: 'bg-[#0B1F17] border-[#14532D]',
    statColor: 'text-[#A6FF00]',
    labelColor: 'text-white',
    detailColor: 'text-[#E1E8E4]',
  },
  {
    stat: '10+ hrs',
    label: 'Saved Every Week',
    detail: 'Replace manual register entries, receipt writing, and nightly branch phone calls.',
    surface: 'bg-[#F4F7F5] border-[#E1E8E4]',
    statColor: 'text-[#0B1F17]',
    labelColor: 'text-[#0B1F17]',
    detailColor: 'text-[#5D6B62]',
  },
];

export default function ImpactStats({ onBookDemo, onSeePricing }) {
  return (
    <section className="border-b border-[#E1E8E4] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#14532D]">
              Built for Real Gym Results
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F17] sm:text-4xl">
              Grow Faster Without Extra Desk Staff
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex items-center gap-2 rounded-full bg-[#A6FF00] px-6 py-3 text-sm font-extrabold text-[#0B1F17] shadow-sm transition-colors hover:bg-[#BCFF33]"
            >
              Book a Free Demo
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onSeePricing}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F17] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#14532D]"
            >
              See Pricing
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {OUTCOME_PILLARS.map((item) => (
            <div
              key={item.label}
              className={`rounded-3xl border p-7 shadow-[0_8px_28px_rgba(11,31,23,0.04)] ${item.surface}`}
            >
              <p className={`text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl ${item.statColor}`}>
                {item.stat}
              </p>
              <h3 className={`mt-3 text-lg font-bold ${item.labelColor}`}>{item.label}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${item.detailColor}`}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

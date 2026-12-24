import { useState } from 'react';
import {
  ChevronDown,
  DatabaseBackup,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/quenofitData';
import { GradientBackground } from './GradientBackground';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Your Data Stays Yours',
    desc: 'Only you and your authorized staff can see your gym’s members and collection details.',
  },
  {
    icon: LockKeyhole,
    title: 'Staff See Only What They Need',
    desc: 'Trainers and desk staff only see their own work—your total revenue stays private.',
  },
  {
    icon: DatabaseBackup,
    title: 'Daily Automatic Backups',
    desc: 'Your records are safely backed up so nothing gets lost like a damaged paper register.',
  },
];

export default function SecurityAndFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      {/* Privacy & Safety Promise (3-Column Strip) */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#0F141A] py-10 sm:py-12 text-white">
        <GradientBackground className="pointer-events-none opacity-75" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                Privacy &amp; Safety Promise
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Safe, Private &amp; Built for Your Gym’s Peace of Mind
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-200">
              Keep your member records and fee collections safe, organized, and private to your
              business.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/15 bg-[#0F141A]/70 p-5 backdrop-blur-sm"
                >
                  <Icon className="h-5 w-5 text-red-400" />
                  <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
              Quick Answers for Gym Owners
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Everything gym owners usually ask before moving off paper registers and spreadsheets.
            </p>
          </div>

          <div className="mt-7 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span className="text-base font-bold text-[#0F141A]">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#DC2626]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#64748B] animate-fade-up">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

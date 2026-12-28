const STEPS = [
  {
    step: '01',
    title: 'Set Up Your Gym',
    description:
      'Add your branch details, front-desk staff, trainers, and custom membership plans in minutes.',
  },
  {
    step: '02',
    title: 'Add Your Members',
    description:
      'Register new or existing members, assign their plans, and collect opening fees easily.',
  },
  {
    step: '03',
    title: 'Run Smoothly Every Day',
    description:
      'Scan QR codes at entry, record fees effortlessly, and track growth right from your phone or laptop.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-[#E1E8E4] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#14532D]">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0B1F17] sm:text-4xl">
            Get Started in 3 Simple Steps
          </h2>
          <p className="mt-3 text-base text-[#5D6B62]">
            No complicated setup or special machines needed. Your front desk can start using
            QUENOFIT the very same day.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col justify-between rounded-3xl border border-[#E1E8E4] bg-[#F4F7F5] p-7 shadow-[0_8px_28px_rgba(11,31,23,0.04)] transition-all hover:border-[#14532D]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F17] text-sm font-extrabold text-[#A6FF00] tabular-nums">
                    {item.step}
                  </span>
                  <span className="h-1.5 w-12 rounded-full bg-[#14532D]/20 overflow-hidden">
                    <span className="block h-full w-1/2 bg-[#A6FF00]" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0B1F17]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5D6B62]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

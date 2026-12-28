import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_TIERS } from '../data/quenofitData';

export default function PricingSection({ onSelectPlan }) {
  const [billingCycle, setBillingCycle] = useState('yearly');

  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section id="pricing" className="border-b border-[#E1E8E4] bg-[#F4F7F5] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#14532D]">
              Simple Pricing Plans
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0B1F17] sm:text-4xl">
              Clear Plans in ₹ INR for Every Gym Size
            </h2>
            <p className="mt-3 text-base text-[#5D6B62]">
              Catch just two missed renewals a month and QUENOFIT pays for itself.{' '}
              <span className="inline-block rounded bg-[#D4FF80]/60 px-1.5 py-0.5 text-xs font-semibold text-[#0B1F17]">
                Placeholder ₹ pricing — editable
              </span>
            </p>
          </div>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center rounded-xl border border-[#E1E8E4] bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-[#0B1F17] text-[#A6FF00]'
                  : 'text-[#5D6B62] hover:text-[#0B1F17]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-[#0B1F17] text-[#A6FF00]'
                  : 'text-[#5D6B62] hover:text-[#0B1F17]'
              }`}
            >
              Yearly
              <span className="rounded bg-[#A6FF00] px-1.5 py-0.5 text-[10px] font-extrabold text-[#0B1F17]">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const price =
              billingCycle === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
            const isPopular = tier.popular;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all ${
                  isPopular
                    ? 'border-2 border-[#14532D] bg-[#0B1F17] text-white shadow-[0_18px_48px_rgba(11,31,23,0.22)]'
                    : 'border border-[#E1E8E4] bg-white shadow-[0_10px_32px_rgba(11,31,23,0.05)]'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-[#A6FF00] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0B1F17] shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className={`text-xl font-bold ${isPopular ? 'text-white' : 'text-[#0B1F17]'}`}>
                    {tier.name}
                  </h3>
                  <p className={`mt-2 text-sm ${isPopular ? 'text-[#E1E8E4]' : 'text-[#5D6B62]'}`}>
                    {tier.tagline}
                  </p>

                  <div
                    className={`mt-6 border-b pb-6 ${
                      isPopular ? 'border-[#14532D]' : 'border-[#E1E8E4]'
                    }`}
                  >
                    {price !== null ? (
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`text-4xl font-extrabold tabular-nums ${
                            isPopular ? 'text-[#A6FF00]' : 'text-[#0B1F17]'
                          }`}
                        >
                          ₹{formatINR(price)}
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            isPopular ? 'text-[#D4FF80]/80' : 'text-[#5D6B62]'
                          }`}
                        >
                          / month
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-[#0B1F17]">
                          Custom
                        </span>
                        <span className="text-sm font-medium text-[#5D6B62]">
                          / chain pricing
                        </span>
                      </div>
                    )}
                    <p
                      className={`mt-1.5 text-xs ${
                        isPopular ? 'text-[#D4FF80]/80' : 'text-[#5D6B62]'
                      }`}
                    >
                      {price !== null
                        ? billingCycle === 'yearly'
                          ? 'Billed yearly • GST extra'
                          : 'Billed monthly • GST extra'
                        : 'Custom branch limits & dedicated onboarding'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          isPopular ? 'text-[#F4F7F5]' : 'text-[#17221D]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#A6FF00]' : 'text-[#14532D]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition-all ${
                    isPopular
                      ? 'bg-[#A6FF00] text-[#0B1F17] hover:bg-[#BCFF33] shadow-sm'
                      : 'bg-[#0B1F17] text-white hover:bg-[#14532D] shadow-sm'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

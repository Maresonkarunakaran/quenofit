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
    <section id="pricing" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              Simple Pricing Plans
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0F141A] sm:text-4xl">
              Clear Plans in ₹ INR for Every Gym Size
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Catch just two missed renewals a month and QUENOFIT pays for itself.{' '}
              <span className="inline-block rounded bg-amber-100/80 px-1.5 py-0.5 text-xs font-semibold text-[#D97706]">
                Placeholder ₹ pricing — editable
              </span>
            </p>
          </div>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-[#0F141A] text-white'
                  : 'text-[#64748B] hover:text-[#0F141A]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-[#0F141A] text-white'
                  : 'text-[#64748B] hover:text-[#0F141A]'
              }`}
            >
              Yearly
              <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-white">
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
                    ? 'border-2 border-[#DC2626] bg-white shadow-[0_18px_48px_rgba(220,38,38,0.1)]'
                    : 'border border-[#E2E8F0]/80 bg-white shadow-[0_10px_32px_rgba(15,20,26,0.05)]'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-[#DC2626] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-[#0F141A]">{tier.name}</h3>
                  <p className="mt-2 text-sm text-[#64748B]">{tier.tagline}</p>

                  <div className="mt-6 border-b border-[#E2E8F0] pb-6">
                    {price !== null ? (
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-[#0F141A] tabular-nums">
                          ₹{formatINR(price)}
                        </span>
                        <span className="text-sm font-medium text-[#64748B]">
                          / month
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-[#0F141A]">
                          Custom
                        </span>
                        <span className="text-sm font-medium text-[#64748B]">
                          / chain pricing
                        </span>
                      </div>
                    )}
                    <p className="mt-1.5 text-xs text-[#64748B]">
                      {price !== null
                        ? billingCycle === 'yearly'
                          ? 'Billed yearly • GST extra'
                          : 'Billed monthly • GST extra'
                        : 'Custom branch limits & dedicated onboarding'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#DC2626]' : 'text-[#16A34A]'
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
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all ${
                    isPopular
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-sm'
                      : 'bg-[#0F141A] text-white hover:bg-[#1E293B] shadow-sm'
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

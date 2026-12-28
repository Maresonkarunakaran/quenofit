import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { QuenofitAnimatedMark } from './ui/quenofit-logo';
import InteractiveHeroDashboard from './InteractiveHeroDashboard';

export default function HeroSection({
  onBookDemo,
  onSeeHowItWorks,
  isHeroSettled = false,
  onEnterHero,
}) {
  const handleHowItWorks = () => {
    if (onSeeHowItWorks) {
      onSeeHowItWorks();
      return;
    }
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F4F7F5]">
      <div
        className={`relative overflow-hidden bg-[#0B1F17] shadow-[0_16px_48px_rgba(11,31,23,0.28)] ${
          isHeroSettled
            ? 'rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-[#14532D]'
            : 'min-h-screen min-h-[100dvh]'
        }`}
      >
        {/* Uploaded Gym Background Image with Deep Athletic Green Scrim */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-55 mix-blend-luminosity"
          />
          <div
            className={`absolute inset-0 transition-all duration-700 ${
              isHeroSettled
                ? 'bg-gradient-to-r from-[#0B1F17]/95 via-[#0B1F17]/82 to-[#14532D]/70'
                : 'bg-gradient-to-b from-[#07140F]/78 via-[#0B1F17]/72 to-[#14532D]/68'
            }`}
          />
        </div>

        <div
          className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
            isHeroSettled
              ? 'pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16'
              : 'flex min-h-screen min-h-[100dvh] items-center justify-center py-8'
          }`}
        >
          {!isHeroSettled ? (
            /* Stage 1: Centered Logo, Company Name, and Main Headline only */
            <div className="flex w-full flex-col items-center justify-center text-center">
              <motion.div
                layoutId="quenofit-brand"
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex flex-col sm:flex-row items-center gap-4 select-none"
              >
                <QuenofitAnimatedMark
                  dark
                  className="h-20 sm:h-24 w-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
                />
                <div className="flex flex-col items-center sm:items-start leading-none">
                  <span className="text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    QUENO<span className="text-[#A6FF00]">FIT</span>
                  </span>
                  <span className="mt-1.5 text-xs font-bold tracking-[0.16em] text-[#D4FF80]/90 uppercase sm:text-sm">
                    by Quenoxa Global Technologies
                  </span>
                </div>
              </motion.div>

              <motion.h1
                layoutId="hero-headline"
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 max-w-3xl text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]"
              >
                Run Your Entire Gym From{' '}
                <span className="text-[#A6FF00]">One Simple Screen.</span>
              </motion.h1>

              {/* Animated Scroll Cue at Bottom of Intro */}
              <motion.button
                type="button"
                onClick={onEnterHero}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
                aria-label="Scroll down to explore QUENOFIT"
                className="mt-14 inline-flex flex-col items-center gap-2.5 text-[#D4FF80] transition-colors hover:text-[#A6FF00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6FF00]"
              >
                <span className="rounded-full border border-[#A6FF00]/35 bg-[#0B1F17]/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-md">
                  Scroll to explore
                </span>
                <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-[#A6FF00]/70 p-1">
                  <motion.span
                    animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-2 w-1.5 rounded-full bg-[#A6FF00]"
                  />
                </div>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ChevronDown className="h-5 w-5 text-[#A6FF00]" />
                </motion.div>
              </motion.button>
            </div>
          ) : (
            /* Stage 2: Headline settles on the Left, Usable Interactive Dashboard fades in slowly on the Right */
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
              {/* Left Copy Column */}
              <div className="min-w-0 lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#A6FF00]/30 bg-[#14532D]/60 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-[#A6FF00]" />
                    Complete Gym Management Software
                  </div>
                </motion.div>

                <motion.h1
                  layoutId="hero-headline"
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08] drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]"
                >
                  Run Your Entire Gym From{' '}
                  <span className="text-[#A6FF00]">One Simple Screen.</span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E1E8E4] sm:text-lg">
                    Replace paper registers and messy Excel sheets. Manage members, fees, attendance,
                    trainers, and enquiries across one or multiple branches.
                  </p>

                  {/* Primary & Secondary Pill CTAs */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={onBookDemo}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A6FF00] px-7 py-3.5 text-sm font-extrabold text-[#0B1F17] shadow-[0_8px_24px_rgba(166,255,0,0.3)] transition-all hover:bg-[#BCFF33] active:scale-[0.99]"
                    >
                      Book a Free Demo
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleHowItWorks}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0B1F17] shadow-sm transition-colors hover:bg-[#F4F7F5]"
                    >
                      See How It Works
                    </button>
                  </div>

                  {/* Subtle Trust Note */}
                  <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#D4FF80]">
                    <CheckCircle2 className="h-4 w-4 text-[#A6FF00] shrink-0" />
                    <span>No card required • Try the live dashboard on the right</span>
                  </p>
                </motion.div>
              </div>

              {/* Right Usable Interactive Gym Owner Dashboard */}
              <motion.div
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 lg:col-span-7 relative"
              >
                <InteractiveHeroDashboard />
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

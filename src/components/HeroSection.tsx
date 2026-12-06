import { ArrowRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

const CONCEPT_HIGHLIGHTS = [
  {
    label: 'Tagline & Vision',
    value: 'Easy Stress-Free Trotro',
    detail: 'Organised rush-hour mobility concept for Accra',
  },
  {
    label: 'Peak Focus',
    value: 'Morning & Evening Rush',
    detail: 'Targeting hours when transport is hardest to find',
  },
  {
    label: 'Initial Focus Hubs',
    value: 'Accra & Makola',
    detail: 'Proposed high-demand commercial & student corridors',
  },
  {
    label: 'Project Stage',
    value: 'Early-Stage Concept',
    detail: 'Interactive demo for startup & academic presentation',
  },
];

export function HeroSection() {
  return (
    <section id="top" className="bg-[#0A1C36] text-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-12 pt-12 sm:px-6 md:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#1AD17A]">
              Easy Stress-Free Trotro · Accra Mobility Concept
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.08 }}
            >
              Your Daily Commute, Made Easier.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              GoSwift is an early-stage urban transport concept designed to bring organised,
              reliable peak-hour trotro service to Accra. We focus on morning and evening rush
              hours—especially along high-demand corridors that drivers frequently avoid—so
              students, working professionals, and market traders can travel without daily scramble.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reserve"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1AD17A] px-6 py-3 text-sm font-bold text-[#061224] transition-transform duration-150 hover:bg-[#22E086] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Reserve a Seat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AD17A]"
              >
                How It Works
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-300">
              Concept Preview · All routes and seat reservations on this website demonstrate our
              proposed service model and are not yet active commercial operations.
            </p>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src="/src/assets/images/hero_accra_commute_1796539415953.jpg"
              alt="Modern navy and green urban shuttle bus driving along a sunlit palm-lined avenue in Accra during morning commute hours"
              fallbackTitle="GoSwift Accra Peak-Hour Mobility"
              caption="Concept visual · Organised peak-hour commuter shuttle vision for Accra boulevards"
              className="aspect-[16/10] w-full rounded-xl border border-white/15 lg:aspect-auto lg:h-full lg:min-h-[400px]"
            />
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 border-t border-white/15 pt-8 sm:grid-cols-2 sm:divide-y-0 sm:gap-8 lg:grid-cols-4">
          {CONCEPT_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-3 sm:py-0">
              <p className="text-xs font-medium text-slate-300">{item.label}</p>
              <p className="mt-1 font-display text-base font-bold text-white">{item.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

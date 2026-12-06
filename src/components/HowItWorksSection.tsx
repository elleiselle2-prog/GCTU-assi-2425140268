import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/goswiftData';
import { EditorialImage } from './EditorialImage';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-[#047857]">
                Proposed Passenger Journey · Three Simple Steps
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance] sm:text-4xl">
                How GoSwift works during peak hours
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Our proposed reservation workflow removes rush-hour guesswork before you leave
                home, campus, or the market.
              </p>
            </div>

            <ol className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li key={step.stepNumber} className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-lg font-semibold text-[#047857] tabular-nums">
                      {step.stepNumber}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-bold text-[#0A1C36]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <a
                href="#reserve"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0A1C36] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#11294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
              >
                <span>Try the Reservation Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src="/src/assets/images/commuter_boarding_service_1796539416664.jpg"
              alt="Ghanaian university students and office commuters boarding an organised navy and green shuttle in Accra"
              fallbackTitle="Orderly Accra Peak-Hour Boarding"
              caption="Concept illustration · Calm, queue-free boarding for students and professionals"
              className="aspect-[4/3] w-full rounded-xl border border-slate-200 lg:aspect-auto lg:h-full lg:min-h-[440px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

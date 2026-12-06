import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { COMMUTER_PROFILES } from '../data/goswiftData';

const PROBLEM_POINTS = [
  {
    title: 'Peak-hour scarcity & long roadside waits',
    description:
      'During morning and evening rush hours in Accra, demand far outstrips organised vehicle supply, leaving commuters standing at crowded stops for unpredictable stretches.',
  },
  {
    title: 'Route avoidance & split journeys',
    description:
      'Drivers frequently avoid congested commercial corridors or cut full trips short, forcing passengers to scramble for multiple transfers before reaching work, school, or market.',
  },
  {
    title: 'Disorganised boarding scramble',
    description:
      'Without advance seat allocation, boarding becomes a physical rush—creating daily stress for students carrying backpacks, office staff, and traders transporting goods.',
  },
];

const SOLUTION_POINTS = [
  {
    title: 'Dedicated rush-hour corridor coverage',
    description:
      'GoSwift proposes structured peak-hour dispatch focused specifically on underserved high-demand corridors like Accra Central and Makola when commuters need transport most.',
  },
  {
    title: 'Pre-reserved seats before you step out',
    description:
      'Instead of guessing whether a trotro will stop or have space, passengers reserve a confirmed seat ahead of arrival during morning or evening peak windows.',
  },
  {
    title: 'Orderly pickup bays & calm boarding',
    description:
      'Reserved riders gather at clear pickup points and board in sequence, transforming peak-hour commuting into a predictable, stress-free routine.',
  },
];

export function ProblemSolutionSection() {
  return (
    <section id="problem-solution" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">
            Problem & Proposed Solution · Accra Rush-Hour Reality
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance] sm:text-4xl">
            Why peak-hour commuting in Accra needs an organised alternative
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Everyday commuters power Accra’s campuses, offices, and markets—yet morning and
            evening rush hours remain the hardest time to find reliable, direct trotro transport.
          </p>
        </div>

        {/* Side-by-side Problem vs Solution contrast */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Problem panel */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Current Commuter Friction</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0A1C36]">
                  The Rush-Hour Challenge
                </h3>
              </div>
              <AlertCircle className="h-6 w-6 shrink-0 text-slate-500" aria-hidden="true" />
            </div>

            <div className="mt-6 space-y-6">
              {PROBLEM_POINTS.map((item) => (
                <div key={item.title}>
                  <h4 className="font-display text-base font-semibold text-[#0A1C36]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution panel */}
          <div className="rounded-xl bg-[#0A1C36] p-6 text-white sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#1AD17A]">
                  GoSwift Concept Framework
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Organised Peak-Hour Mobility
                </h3>
              </div>
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#1AD17A]" aria-hidden="true" />
            </div>

            <div className="mt-6 space-y-6">
              {SOLUTION_POINTS.map((item) => (
                <div key={item.title}>
                  <h4 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Target Audience band */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#047857]">Who GoSwift Is Designed For</p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0A1C36]">
                Built around Accra’s core peak-hour commuters
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Students · Working Professionals · Market Traders
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMUTER_PROFILES.map((profile, idx) => (
              <div
                key={profile.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#047857] tabular-nums">
                  0{idx + 1}.
                </p>
                <h4 className="mt-2 font-display text-lg font-bold text-[#0A1C36]">
                  {profile.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{profile.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

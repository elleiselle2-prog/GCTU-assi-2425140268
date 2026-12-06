import { ArrowRight, MapPin } from 'lucide-react';
import { TARGET_CORRIDORS } from '../data/goswiftData';
import { EditorialImage } from './EditorialImage';

interface TargetRoutesSectionProps {
  selectedRouteId: string;
  onSelectRouteForDemo: (routeId: string) => void;
}

export function TargetRoutesSection({
  selectedRouteId,
  onSelectRouteForDemo,
}: TargetRoutesSectionProps) {
  const activeCorridor =
    TARGET_CORRIDORS.find((c) => c.id === selectedRouteId) ?? TARGET_CORRIDORS[0];

  const handleUseInDemo = (routeId: string) => {
    onSelectRouteForDemo(routeId);
    const reserveEl = document.getElementById('reserve');
    if (reserveEl) {
      reserveEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="routes" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              Proposed Initial Corridors · Accra & Makola
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance] sm:text-4xl">
              Target routes where rush-hour reliability matters most
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-slate-600">
            Concept Planning Stage · Routes shown below represent proposed focus areas under study;
            fixed timetables and fares are not yet published.
          </p>
        </div>

        {/* Interactive corridor tabs + detail workspace */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Functional Segmented Selector */}
              <div
                role="tablist"
                aria-label="Proposed target corridors"
                className="flex flex-wrap gap-2 rounded-lg bg-slate-200/70 p-1.5"
              >
                {TARGET_CORRIDORS.map((corridor) => {
                  const isActive = corridor.id === activeCorridor.id;
                  return (
                    <button
                      key={corridor.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectRouteForDemo(corridor.id)}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] sm:text-sm ${
                        isActive
                          ? 'bg-[#0A1C36] text-white shadow-sm'
                          : 'text-slate-700 hover:bg-white/60 hover:text-[#0A1C36]'
                      }`}
                    >
                      {corridor.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#047857]">
                  {activeCorridor.stageLabel}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0A1C36]">
                  {activeCorridor.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {activeCorridor.focusArea} · {activeCorridor.primaryUsers}
                </p>
              </div>

              <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0A1C36]">
                    Rush-Hour Friction Targeted
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {activeCorridor.challengeAddressed}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0A1C36]">
                    Proposed GoSwift Service Concept
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {activeCorridor.proposedApproach}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-sm text-slate-700">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0A1C36]">Boarding Concept:</strong>{' '}
                    {activeCorridor.pickupConcept}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <p className="text-xs text-slate-500">
                Simulate reserving a seat along this proposed corridor
              </p>
              <button
                type="button"
                onClick={() => handleUseInDemo(activeCorridor.id)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1C36]"
              >
                <span>Select in Demo Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src="/src/assets/images/makola_market_corridor_1796539416453.jpg"
              alt="Busy morning commercial street near Makola Market in Accra with Ghanaian professionals and traders walking along paved sidewalks"
              fallbackTitle="Accra & Makola Commercial Corridor"
              caption="Makola & Central Accra context · High-density commercial hubs targeted in initial concept"
              className="aspect-[4/3] w-full rounded-xl border border-slate-200 lg:aspect-auto lg:h-full lg:min-h-[440px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

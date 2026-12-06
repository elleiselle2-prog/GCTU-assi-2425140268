export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">
            Commuter Value · Designed for Rush Hour
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance] sm:text-4xl">
            Benefits of using GoSwift
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Every design choice in the GoSwift concept targets a specific point of friction faced
            during Accra’s busiest commuting hours.
          </p>
        </div>

        {/* Asymmetric Bento Grid (col-span-2 + col-span-1 rhythm) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Span 2 */}
          <div className="rounded-xl border border-slate-200 bg-[#0A1C36] p-7 text-white lg:col-span-2">
            <p className="font-mono text-xs font-semibold text-[#1AD17A] tabular-nums">01.</p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
              Reliable transport during peak morning and evening hours
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Rather than competing for scarce roadside space at the height of rush hour, GoSwift
              centres its proposed operations on peak windows—helping students reach early lectures
              and professionals arrive at offices with greater certainty.
            </p>
          </div>

          {/* Card 2: Span 1 */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7">
            <p className="font-mono text-xs font-semibold text-[#047857] tabular-nums">02.</p>
            <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A1C36]">
              Guaranteed seat before boarding
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Advance reservation removes the physical rush and uncertainty of flagging down packed
              vehicles along busy roadsides.
            </p>
          </div>

          {/* Card 3: Span 1 */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7">
            <p className="font-mono text-xs font-semibold text-[#047857] tabular-nums">03.</p>
            <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A1C36]">
              Coverage on avoided corridors
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Focused on demanding links such as Accra Central and Makola where regular trotros
              often shorten routes or bypass riders.
            </p>
          </div>

          {/* Card 4: Span 2 */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-2">
            <p className="font-mono text-xs font-semibold text-[#047857] tabular-nums">04.</p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A1C36]">
              Calmer daily routines for students, professionals, and market traders
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Market traders heading to Makola early in the morning, office workers commuting across
              the city, and students balancing tight class schedules all benefit from structured
              pickup bays and predictable peak-hour coordination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

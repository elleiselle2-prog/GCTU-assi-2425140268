import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import {
  COMMUTER_PROFILES,
  TARGET_CORRIDORS,
  TRAVEL_WINDOWS,
} from '../data/goswiftData';

interface ReservationDemoSectionProps {
  selectedRouteId: string;
  onRouteChange: (routeId: string) => void;
}

interface DemoReceipt {
  referenceId: string;
  passengerName: string;
  contactNumber: string;
  routeName: string;
  travelWindow: string;
  commuterProfile: string;
  submittedAt: string;
}

interface FormErrors {
  passengerName?: string;
  contactNumber?: string;
  routeId?: string;
  travelWindowId?: string;
}

function validatePhone(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, '');
  return /^(\+?233|0)?[235]\d{8}$/.test(digits) || /^\+?\d{9,14}$/.test(digits);
}

export function ReservationDemoSection({
  selectedRouteId,
  onRouteChange,
}: ReservationDemoSectionProps) {
  const [passengerName, setPassengerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [routeId, setRouteId] = useState(selectedRouteId);
  const [travelWindowId, setTravelWindowId] = useState<string>(TRAVEL_WINDOWS[0].id);
  const [commuterType, setCommuterType] = useState<string>(COMMUTER_PROFILES[0].label);
  const [errors, setErrors] = useState<FormErrors>({});
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  useEffect(() => {
    setRouteId(selectedRouteId);
  }, [selectedRouteId]);

  const activeRoute =
    TARGET_CORRIDORS.find((c) => c.id === routeId) ?? TARGET_CORRIDORS[0];
  const activeWindow =
    TRAVEL_WINDOWS.find((w) => w.id === travelWindowId) ?? TRAVEL_WINDOWS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const trimmedName = passengerName.trim();
    const trimmedPhone = contactNumber.trim();

    if (trimmedName.length < 2) {
      nextErrors.passengerName = 'Please enter your full name (at least 2 characters).';
    }
    if (!trimmedPhone || !validatePhone(trimmedPhone)) {
      nextErrors.contactNumber =
        'Enter a valid Ghana or international contact number (e.g. 024 123 4567).';
    }
    if (!routeId) {
      nextErrors.routeId = 'Please select a proposed route.';
    }
    if (!travelWindowId) {
      nextErrors.travelWindowId = 'Please select a preferred peak travel window.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      referenceId: `GS-DEMO-${randomCode}`,
      passengerName: trimmedName,
      contactNumber: trimmedPhone,
      routeName: activeRoute.name,
      travelWindow: activeWindow.label,
      commuterProfile: commuterType,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleResetDemo = () => {
    setReceipt(null);
    setPassengerName('');
    setContactNumber('');
    setErrors({});
  };

  return (
    <section id="reserve" className="border-y border-slate-200 bg-[#F1F5F9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Demonstration context & live preview */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#047857]">
              Interactive Prototype · Concept Demonstration
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance] sm:text-4xl">
              Demonstration Seat Reservation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Experience how commuters would request a peak-hour seat on GoSwift. This interactive
              form illustrates our planned reservation flow for startup presentations and academic
              evaluation.
            </p>

            {/* Clear non-operational disclosure card */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-[#0A1C36]">
                Early-Stage Concept Notice
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Submitting this form generates an on-screen demonstration confirmation only. No live
                vehicle is dispatched, no real fare is charged, and no personal data is transmitted
                to external servers.
              </p>
            </div>

            {/* Live selection summary */}
            <div className="mt-6 rounded-xl bg-[#0A1C36] p-6 text-white">
              <p className="text-xs font-semibold text-[#1AD17A]">
                Demo Preview · Selected Parameters
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Proposed Route</dt>
                  <dd className="text-right font-semibold text-white">{activeRoute.shortLabel}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="text-slate-300">Preferred Window</dt>
                  <dd className="text-right font-semibold text-white">{activeWindow.label}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-300">Commuter Group</dt>
                  <dd className="text-right font-semibold text-white">{commuterType}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: Reservation form OR Demonstration Confirmation Receipt */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {receipt ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-4 border-b border-slate-200 pb-6">
                    <CheckCircle2
                      className="mt-0.5 h-7 w-7 shrink-0 text-[#047857]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#047857]">
                        Concept Demonstration Confirmed · Not an Operational Ticket
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#0A1C36]">
                        Demo Seat Request Recorded
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Below is a simulated boarding summary showing how a confirmed peak-hour
                        reservation would appear to a GoSwift passenger.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Demo Reference</dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-[#0A1C36] tabular-nums">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Recorded Time (Demo)</dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-[#0A1C36] tabular-nums">
                        {receipt.submittedAt}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Passenger Name</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0A1C36]">
                        {receipt.passengerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Contact Number</dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#0A1C36] tabular-nums">
                        {receipt.contactNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Proposed Route</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0A1C36]">
                        {receipt.routeName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Preferred Travel Time</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0A1C36]">
                        {receipt.travelWindow}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Profile selected: {receipt.commuterProfile} · Demonstration state only
                    </p>
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0A1C36] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#11294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Another Demo</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A1C36]">
                      Reserve a Demonstration Seat
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Complete the fields below to preview the passenger reservation experience.
                    </p>
                  </div>

                  {/* Commuter Profile segmented selector */}
                  <div>
                    <span className="block text-sm font-semibold text-[#0A1C36]">
                      Commuter Profile
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {COMMUTER_PROFILES.map((profile) => {
                        const active = commuterType === profile.label;
                        return (
                          <button
                            key={profile.id}
                            type="button"
                            onClick={() => setCommuterType(profile.label)}
                            className={`min-h-[44px] whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                              active
                                ? 'border-[#0A1C36] bg-[#0A1C36] text-white'
                                : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:text-[#0A1C36]'
                            }`}
                          >
                            {profile.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Passenger Name */}
                    <div>
                      <label
                        htmlFor="passenger-name"
                        className="block text-sm font-semibold text-[#0A1C36]"
                      >
                        Passenger Name
                      </label>
                      <input
                        id="passenger-name"
                        name="passengerName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Ama Boateng"
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        aria-invalid={Boolean(errors.passengerName)}
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] placeholder:text-slate-400 focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                      />
                      {errors.passengerName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.passengerName}
                        </p>
                      )}
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label
                        htmlFor="contact-number"
                        className="block text-sm font-semibold text-[#0A1C36]"
                      >
                        Contact Number
                      </label>
                      <input
                        id="contact-number"
                        name="contactNumber"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. 024 000 0000"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        aria-invalid={Boolean(errors.contactNumber)}
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] placeholder:text-slate-400 focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                      />
                      {errors.contactNumber && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Proposed Route */}
                  <div>
                    <label
                      htmlFor="target-route"
                      className="block text-sm font-semibold text-[#0A1C36]"
                    >
                      Proposed Route
                    </label>
                    <select
                      id="target-route"
                      name="targetRoute"
                      value={routeId}
                      onChange={(e) => {
                        setRouteId(e.target.value);
                        onRouteChange(e.target.value);
                      }}
                      className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                    >
                      {TARGET_CORRIDORS.map((corridor) => (
                        <option key={corridor.id} value={corridor.id}>
                          {corridor.name} (Proposed Concept)
                        </option>
                      ))}
                    </select>
                    {errors.routeId && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.routeId}
                      </p>
                    )}
                  </div>

                  {/* Preferred Travel Time Window */}
                  <div>
                    <label
                      htmlFor="travel-time"
                      className="block text-sm font-semibold text-[#0A1C36]"
                    >
                      Preferred Travel Time
                    </label>
                    <select
                      id="travel-time"
                      name="travelTime"
                      value={travelWindowId}
                      onChange={(e) => setTravelWindowId(e.target.value)}
                      className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                    >
                      {TRAVEL_WINDOWS.map((win) => (
                        <option key={win.id} value={win.id}>
                          {win.label} — {win.description}
                        </option>
                      ))}
                    </select>
                    {errors.travelWindowId && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.travelWindowId}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Concept demonstration only · No live booking or charge
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#047857] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1C36]"
                    >
                      Confirm Demo Seat Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

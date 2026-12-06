import { type FormEvent, useState } from 'react';
import { Check, Mail, MapPin, User } from 'lucide-react';

export function ContactFooter() {
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Startup Presentation Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please enter a brief note or question.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#047857]">
                Contact & Project Inquiries
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A1C36] [text-wrap:balance]">
                Connect with the GoSwift team
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Interested in our Accra mobility concept, academic review, or future corridor
                partnerships? Reach out using our concept contact details or send a demonstration
                note.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0A1C36]">Concept Focus Location</p>
                    <p className="text-sm text-slate-600">Accra, Greater Accra Region, Ghana</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0A1C36]">
                      Startup & Academic Inquiries
                    </p>
                    <p className="text-sm text-slate-600">hello@goswift-concept.gh (Concept Demo)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0A1C36]">
                      Academic Project Presenter
                    </p>
                    <p className="text-sm text-slate-600">
                      Dahir Abdulshakur ·{' '}
                      <span className="font-mono font-medium text-[#0A1C36] tabular-nums">
                        2425140268
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                {submitted ? (
                  <div role="status" className="space-y-4 py-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#047857]/10 text-[#047857]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0A1C36]">
                      Demonstration Inquiry Recorded
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Thank you for testing the GoSwift contact form ({topic}). Because this site
                      is an academic and startup concept demonstration, no external email has been
                      sent.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail('');
                        setMessage('');
                      }}
                      className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0A1C36] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#11294D]"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#0A1C36]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] placeholder:text-slate-400 focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-semibold text-[#0A1C36]"
                        >
                          Inquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                        >
                          <option>Startup Presentation Inquiry</option>
                          <option>Academic Review Feedback</option>
                          <option>Corridor Commuter Feedback</option>
                          <option>Fleet & Driver Collaboration</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#0A1C36]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Share feedback on proposed Accra or Makola routes..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A1C36] placeholder:text-slate-400 focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-red-700" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Demonstration inquiry form · Local preview only
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#0A1C36] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#11294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
                      >
                        Submit Inquiry Demo
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061224] py-12 text-slate-300">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-white">
                <span>GoSwift</span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#1AD17A]">
                Easy Stress-Free Trotro.
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-300">
                An early-stage Ghanaian urban mobility concept focused on organised peak-hour
                commuting across Accra and Makola.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-display text-sm font-bold text-white">Explore</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#problem-solution" className="transition-colors hover:text-white">
                    Problem & Solution
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="transition-colors hover:text-white">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#routes" className="transition-colors hover:text-white">
                    Target Routes
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="transition-colors hover:text-white">
                    Reservation Demo
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="transition-colors hover:text-white">
                    Benefits
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-display text-sm font-bold text-white">Concept Disclosure</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                GoSwift is currently a pre-launch business concept prepared for startup
                presentation and academic web-hosting demonstration. All routes, reservation
                workflows, and service descriptions represent proposed designs and are not active
                transport operations.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} GoSwift Mobility Concept · Accra, Ghana</p>
            <p>
              Dahir Abdulshakur ·{' '}
              <span className="font-mono text-slate-300 tabular-nums">2425140268</span> · Academic
              Web-Hosting Demonstration
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

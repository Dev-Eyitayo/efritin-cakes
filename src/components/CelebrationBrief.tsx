import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_NAMES, type ServiceName } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';

interface CelebrationBriefProps {
  settings: SiteSettings;
  initialService?: ServiceName | null;
}

export function CelebrationBrief({ settings, initialService }: CelebrationBriefProps) {
  const [selectedServices, setSelectedServices] = useState<ServiceName[]>(
    initialService ? [initialService] : ['Cakes']
  );
  const [clientName, setClientName] = useState<string>('');
  const [clientContact, setClientContact] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    setSelectedServices(initialService ? [initialService] : ['Cakes']);
  }, [initialService]);

  const toggleService = (service: ServiceName) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const briefText = useMemo(() => {
    const lines = [
      `Hello Adetola (${settings.brandName}),`,
      ``,
      `I would like to request a quote:`,
      `• Service(s): ${selectedServices.length > 0 ? selectedServices.join(', ') : 'General inquiry'}`,
    ];
    if (clientName.trim()) lines.push(`• Name: ${clientName.trim()}`);
    if (clientContact.trim()) lines.push(`• Phone: ${clientContact.trim()}`);
    if (eventDate) lines.push(`• Date: ${eventDate}`);
    if (location.trim()) lines.push(`• Location / Venue: ${location.trim()}`);
    if (notes.trim()) lines.push(`• Details: ${notes.trim()}`);
    return lines.join('\n');
  }, [settings.brandName, selectedServices, clientName, clientContact, eventDate, location, notes]);

  const whatsappUrl = `https://wa.me/${settings.phoneRaw}?text=${encodeURIComponent(briefText)}`;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Editorial Page Header with Background Image */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-cake.webp"
            alt="Three-tier celebration cake"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(44, 18, 48, 0.78) 0%, rgba(36, 15, 39, 0.85) 60%, rgba(26, 12, 28, 0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-medium text-[#e5b54f]">
            Request a quote · {settings.brandName}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            What can we prepare for you?
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
            Pick one or more of our services below and share a few details about what you have in
            mind.
          </p>
        </div>
      </div>

      {/* Form + Live Summary */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <span className="block text-sm font-semibold text-[var(--text-dark)]">
                1. Select service(s)
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SERVICE_NAMES.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      aria-pressed={active}
                      className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all ${
                        active
                          ? 'bg-[var(--accent)] text-white shadow-xs'
                          : 'border border-[var(--hairline-strong)] bg-white text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-dark)]'
                      }`}
                    >
                      {active && <Check className="h-4 w-4" />}
                      <span>{service}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-sm font-semibold text-[var(--text-dark)]"
                >
                  2. Your name
                </label>
                <input
                  id="client-name"
                  type="text"
                  placeholder="Your full name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
              <div>
                <label
                  htmlFor="client-contact"
                  className="block text-sm font-semibold text-[var(--text-dark)]"
                >
                  Phone number
                </label>
                <input
                  id="client-contact"
                  type="tel"
                  placeholder="e.g. 0803 000 0000"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-date"
                  className="block text-sm font-semibold text-[var(--text-dark)]"
                >
                  3. Preferred date (optional)
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
              <div>
                <label
                  htmlFor="event-location"
                  className="block text-sm font-semibold text-[var(--text-dark)]"
                >
                  Event city or delivery area (optional)
                </label>
                <input
                  id="event-location"
                  type="text"
                  placeholder="City or venue area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="event-notes"
                className="block text-sm font-semibold text-[var(--text-dark)]"
              >
                4. Tell us what you need
              </label>
              <textarea
                id="event-notes"
                rows={4}
                placeholder="Share details such as cake size, quantities, event type, colours, or training questions"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-white p-4 text-base text-[var(--text-dark)]"
              />
            </div>
          </div>

          {/* Live Quote Summary */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--hairline-strong)] bg-white p-7 shadow-xl sm:p-8">
              <div className="border-b border-[var(--hairline)] pb-4">
                <span className="text-xs font-semibold text-[var(--accent)]">
                  Quote summary
                </span>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--text-dark)]">
                  Your Request
                </h2>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Selected</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">
                    {selectedServices.length > 0
                      ? selectedServices.join(', ')
                      : 'None selected yet'}
                  </dd>
                </div>
                {clientName.trim() && (
                  <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Name</dt>
                    <dd className="text-right font-semibold text-[var(--text-dark)]">
                      {clientName.trim()}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Date</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">
                    {eventDate || 'Flexible / TBD'}
                  </dd>
                </div>
                {location.trim() && (
                  <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Location</dt>
                    <dd className="text-right font-semibold text-[var(--text-dark)]">
                      {location.trim()}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Send a Request Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-4 text-center text-xs font-medium text-[var(--text-muted)]">
                Direct line: {settings.phoneDisplay} · {settings.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

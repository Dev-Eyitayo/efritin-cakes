import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, CAKE_FLAVOURS, OCCASIONS, SERVICE_OPTIONS } from '../data/brand';

interface CelebrationBriefProps {
  initialService?: string | null;
}

export function CelebrationBrief({ initialService }: CelebrationBriefProps) {
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : ['Custom Cake']
  );
  const [flavour, setFlavour] = useState<string>(CAKE_FLAVOURS[0]);
  const [eventDate, setEventDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientContact, setClientContact] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) => (prev.includes(initialService) ? prev : [...prev, initialService]));
    }
  }, [initialService]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const includesCake = selectedServices.includes('Custom Cake');

  const briefText = useMemo(() => {
    const lines = [
      `Hello Adetola (Efritin Cakes & Event World),`,
      ``,
      `I'd like to plan an order/event:`,
      `• Occasion: ${occasion}`,
      `• Services: ${selectedServices.length > 0 ? selectedServices.join(', ') : 'To be discussed'}`,
    ];
    if (includesCake) {
      lines.push(`• Cake Flavour: ${flavour}`);
    }
    if (eventDate) lines.push(`• Event Date: ${eventDate}`);
    if (guestCount) lines.push(`• Estimated Guests: ${guestCount}`);
    if (clientName) lines.push(`• Name: ${clientName}`);
    if (clientContact) lines.push(`• Contact: ${clientContact}`);
    if (notes.trim()) lines.push(`• Notes: ${notes.trim()}`);
    return lines.join('\n');
  }, [occasion, selectedServices, includesCake, flavour, eventDate, guestCount, clientName, clientContact, notes]);

  const whatsappUrl = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(briefText)}`;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Editorial Page Header with Background Image */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-cake.webp"
            alt="Three-tier buttercream celebration cake with pressed florals"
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
          <p className="text-xs font-bold tracking-[0.2em] text-[#e5b54f] uppercase sm:text-sm">
            Booking &amp; Event Quote · {BRAND.name}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Tell us about your celebration
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
            Select your occasion, cake flavour, and event services below. Your summary updates live
            so you can send your request directly to Adetola.
          </p>
        </div>
      </div>

      {/* Form + Live Summary */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <label
                htmlFor="occasion-select"
                className="block text-sm font-bold text-[var(--text-dark)]"
              >
                1. What are you celebrating?
              </label>
              <select
                id="occasion-select"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="mt-2.5 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
              >
                {OCCASIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-[var(--text-dark)]">
                2. Which services do you need?
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      aria-pressed={active}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[var(--accent)] text-white'
                          : 'border border-[var(--hairline-strong)] bg-white text-[var(--text-secondary)] hover:text-[var(--text-dark)]'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{service}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {includesCake && (
              <div>
                <span className="block text-sm font-bold text-[var(--text-dark)]">
                  3. Preferred cake flavour
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CAKE_FLAVOURS.map((item) => {
                    const active = flavour === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFlavour(item)}
                        aria-pressed={active}
                        className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-[var(--text-dark)] text-white'
                            : 'border border-[var(--hairline-strong)] bg-white text-[var(--text-secondary)] hover:text-[var(--text-dark)]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-date"
                  className="block text-sm font-bold text-[var(--text-dark)]"
                >
                  Event date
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
                  htmlFor="guest-count"
                  className="block text-sm font-bold text-[var(--text-dark)]"
                >
                  Estimated guests or cake size
                </label>
                <input
                  id="guest-count"
                  type="text"
                  placeholder="e.g. 150 guests or 10-inch 2-tier"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-sm font-bold text-[var(--text-dark)]"
                >
                  Your name
                </label>
                <input
                  id="client-name"
                  type="text"
                  placeholder="e.g. Folake Adeyemi"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-[var(--hairline-strong)] bg-white px-4 text-base text-[var(--text-dark)]"
                />
              </div>
              <div>
                <label
                  htmlFor="client-contact"
                  className="block text-sm font-bold text-[var(--text-dark)]"
                >
                  Phone or WhatsApp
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

            <div>
              <label
                htmlFor="event-notes"
                className="block text-sm font-bold text-[var(--text-dark)]"
              >
                Colours, theme, or special requests
              </label>
              <textarea
                id="event-notes"
                rows={3}
                placeholder="Share your colour palette, venue location, or cake inspiration"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-white p-4 text-base text-[var(--text-dark)]"
              />
            </div>
          </div>

          {/* Live Order Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--hairline-strong)] bg-white p-7 shadow-xl sm:p-8">
              <div className="border-b border-[var(--hairline)] pb-4">
                <span className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
                  Efritin Order Summary
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-dark)]">
                  Your Celebration Brief
                </h2>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Occasion</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">{occasion}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Services</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">
                    {selectedServices.length > 0 ? selectedServices.join(', ') : 'None selected yet'}
                  </dd>
                </div>
                {includesCake && (
                  <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                    <dt className="text-[var(--text-muted)]">Cake Flavour</dt>
                    <dd className="text-right font-semibold text-[var(--text-dark)]">{flavour}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Date</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">
                    {eventDate || 'Flexible / TBD'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--hairline)] pb-2.5">
                  <dt className="text-[var(--text-muted)]">Scale</dt>
                  <dd className="text-right font-semibold text-[var(--text-dark)]">
                    {guestCount || 'To be discussed'}
                  </dd>
                </div>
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
                Direct line: {BRAND.phoneDisplay} · {BRAND.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

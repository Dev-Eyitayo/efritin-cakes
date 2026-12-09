import { ArrowUpRight, Check } from 'lucide-react';
import type { HospitalityPillar } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';

interface ServicesPageProps {
  pillars: HospitalityPillar[];
  settings: SiteSettings;
  onSelectService: (service: string) => void;
}

const ALL_SPECIALTIES = [
  {
    name: 'Custom & Wedding Cakes',
    summary: 'Tiered wedding centrepieces, birthday cakes, and sculpted traditional engagement pieces.',
    serviceKey: 'Custom Cake',
  },
  {
    name: 'Pastries & Small Chops',
    summary: 'Crisp spring rolls, golden samosas, puff-puff, sausage rolls, and peppered meats.',
    serviceKey: 'Pastries & Small Chops',
  },
  {
    name: 'Dessert & Ice Cream',
    summary: 'Layered dessert parfaits, chilled ice cream service, and reception sweet tables.',
    serviceKey: 'Dessert & Ice Cream',
  },
  {
    name: 'Cocktail & Mocktail Bar',
    summary: 'Fresh fruit mocktails and signature cocktails mixed live for your guests.',
    serviceKey: 'Cocktail & Mocktail Bar',
  },
  {
    name: 'Catering Services',
    summary: 'Warm, attentive buffet and plated catering paced for weddings and family gatherings.',
    serviceKey: 'Catering Services',
  },
  {
    name: 'Event Decorations',
    summary: 'Hall drapery, floral backdrops, crystal charger table settings, and stage styling.',
    serviceKey: 'Event Decorations',
  },
  {
    name: 'Balloon Decoration',
    summary: 'Custom colour-matched balloon garlands and celebratory photo walls.',
    serviceKey: 'Balloon Decoration',
  },
  {
    name: 'Event Management',
    summary: 'End-to-end planning, vendor coordination, and calm day-of execution.',
    serviceKey: 'Full Event Management',
  },
  {
    name: 'Youth Craft Training',
    summary: 'Hands-on training in baking, cake decorating, pastries, and event styling.',
    serviceKey: 'Custom Cake',
  },
];

export function ServicesPage({ pillars, settings, onSelectService }: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Editorial Header with Background Image */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/mocktails-desserts.webp"
            alt="Signature mocktails, dessert parfaits, and flaky pastries"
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
            Services · {settings.brandName}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Everything your celebration needs, crafted under one roof
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
            Book a single cake, a mocktail &amp; small chops bar, or full-room event styling and
            coordination.
          </p>
        </div>
      </div>

      {/* Detailed Pillars */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
          {pillars.map((pillar, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl font-bold text-[var(--accent)] sm:text-5xl">
                      {pillar.num}
                    </span>
                    <span className="text-sm font-bold tracking-wide text-[var(--text-muted)] uppercase">
                      {pillar.eyebrow}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-[1.15] text-[var(--text-dark)] sm:text-4xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                    {pillar.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-base font-medium text-[var(--text-dark)]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectService(pillar.defaultService)}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Request a Quote</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="overflow-hidden rounded-3xl bg-[var(--bg-warm)] shadow-md">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full 9-Specialty Directory */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">
              Full Specialty List
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-dark)] sm:text-4xl">
              Select any service to start your brief
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
            {ALL_SPECIALTIES.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-dark)]">
                    {item.name}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                    {item.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(item.serviceKey)}
                  className="inline-flex h-10 w-fit shrink-0 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-white px-5 text-sm font-semibold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Book this</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

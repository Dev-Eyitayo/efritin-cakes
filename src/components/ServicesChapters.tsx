import { ArrowUpRight } from 'lucide-react';
import type { HospitalityPillar } from '../data/brand';

interface ServicesChaptersProps {
  pillars: HospitalityPillar[];
  onSelectService: (service: string) => void;
}

const CTA_LABELS: Record<string, string> = {
  bakehouse: 'Order Your Custom Cake',
  hospitality: 'Book Small Chops & Bar',
  styling: 'Let Us Style Your Event',
};

export function ServicesChapters({ pillars, onSelectService }: ServicesChaptersProps) {
  return (
    <section id="craft" className="border-t border-[var(--hairline)] bg-[var(--bg-page)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">
            What We Do For You
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-[var(--text-dark)] sm:text-5xl">
            Everything your celebration needs, handled under one roof
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            No chasing five different vendors. Choose one specialty or combine them all for a calm,
            memorable celebration wherever you are hosting.
          </p>
        </div>

        {/* Editorial Alternating Rows — Zero Cards */}
        <div className="mt-16 divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
          {pillars.map((pillar, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                {/* Copy Column */}
                <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl font-bold text-[var(--accent)] sm:text-5xl">
                      {pillar.num}
                    </span>
                    <span className="text-sm font-bold tracking-wide text-[var(--text-muted)] uppercase">
                      {pillar.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold leading-[1.15] text-[var(--text-dark)] sm:text-4xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-l-2 border-[var(--accent)] pl-4">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-base font-medium text-[var(--text-dark)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectService(pillar.defaultService)}
                      className="inline-flex items-center gap-2 text-base font-bold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-hover)] hover:decoration-[var(--accent-hover)]"
                    >
                      <span>{CTA_LABELS[pillar.id] ?? 'Request This Service'}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Large Borderless Editorial Photo */}
                <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="overflow-hidden rounded-3xl bg-[var(--bg-warm)]">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

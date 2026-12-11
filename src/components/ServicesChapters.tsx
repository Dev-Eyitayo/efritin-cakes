import type { ServiceCardItem, ServiceName } from '../data/brand';
import { ServiceMasonry } from './ServiceMasonry';

interface ServicesChaptersProps {
  services: ServiceCardItem[];
  onSelectService: (service: ServiceName) => void;
}

export function ServicesChapters({ services, onSelectService }: ServicesChaptersProps) {
  return (
    <section id="craft" className="bg-[var(--bg-page)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[var(--accent)]">Our services</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--text-dark)] sm:text-5xl">
            What we prepare for your table &amp; venue
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Select any service to start a quote request.
          </p>
        </div>

        <div className="mt-12">
          <ServiceMasonry services={services} onSelectService={onSelectService} />
        </div>
      </div>
    </section>
  );
}

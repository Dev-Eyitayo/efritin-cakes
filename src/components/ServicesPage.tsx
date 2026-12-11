import type { ServiceCardItem, ServiceName } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';
import { ServiceMasonry } from './ServiceMasonry';

interface ServicesPageProps {
  services: ServiceCardItem[];
  settings: SiteSettings;
  onSelectService: (service?: ServiceName) => void;
}

export function ServicesPage({ services, settings, onSelectService }: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Page Header */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/mocktails-desserts.webp"
            alt="Cocktails, desserts, and pastries"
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
            Services · {settings.brandName}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Our services
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/90 sm:text-lg">
            Select a service below to request a quote—you can also combine multiple services on the
            quote form.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <ServiceMasonry
          services={services}
          onSelectService={(service) => onSelectService(service)}
          eagerFirstRow
        />
      </div>
    </div>
  );
}

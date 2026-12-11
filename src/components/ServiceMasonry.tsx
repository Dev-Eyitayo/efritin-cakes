import type { ServiceCardItem, ServiceName } from '../data/brand';

interface ServiceMasonryProps {
  services: ServiceCardItem[];
  onSelectService: (service: ServiceName) => void;
  eagerFirstRow?: boolean;
}

const ASPECT_CLASSES: Record<ServiceCardItem['aspect'], string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
};

export function ServiceMasonry({
  services,
  onSelectService,
  eagerFirstRow = false,
}: ServiceMasonryProps) {
  const columns = [1, 2, 3].map((col) => services.filter((s) => s.column === col));

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
      {columns.map((colItems, colIdx) => (
        <div
          key={colIdx}
          className={`flex flex-col gap-6 ${colIdx === 1 ? 'md:mt-10' : ''}`}
        >
          {colItems.map((item, rowIdx) => {
            const isEager = eagerFirstRow && rowIdx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService(item.name)}
                className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-[var(--bg-warm)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  ASPECT_CLASSES[item.aspect]
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading={isEager ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />

                {/* Quiet bottom gradient for effortless legibility */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(20, 14, 16, 0.84) 0%, rgba(20, 14, 16, 0.28) 42%, rgba(20, 14, 16, 0) 72%)',
                  }}
                />

                {/* Single clean title + subtle hover cue */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-white">
                      {item.name}
                    </h3>
                    <span className="shrink-0 translate-y-1 text-xs font-medium text-[#f3c677] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      Request quote
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-2.5 block h-px w-full origin-left scale-x-0 bg-[#e5b54f]/80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </div>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';

interface GalleryPageProps {
  items: GalleryItem[];
  settings: SiteSettings;
  onBookItem: (service: string) => void;
}

const FILTERS: Array<'All Work' | GalleryItem['category']> = [
  'All Work',
  'Bespoke Cakes',
  'Pastries & Bar',
  'Event Styling',
];

export function GalleryPage({ items, settings, onBookItem }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<'All Work' | GalleryItem['category']>('All Work');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const visibleItems =
    activeFilter === 'All Work'
      ? items
      : items.filter((item) => item.category === activeFilter);

  const getSpanClass = (index: number, total: number) => {
    if (total <= 2) return 'md:col-span-6 h-[380px] sm:h-[440px]';
    const pattern = [
      'md:col-span-5 h-[380px] sm:h-[440px]',
      'md:col-span-7 h-[380px] sm:h-[440px]',
      'md:col-span-4 h-[340px] sm:h-[380px]',
      'md:col-span-8 h-[340px] sm:h-[380px]',
      'md:col-span-7 h-[360px] sm:h-[420px]',
      'md:col-span-5 h-[360px] sm:h-[420px]',
      'md:col-span-6 h-[360px] sm:h-[400px]',
      'md:col-span-6 h-[360px] sm:h-[400px]',
    ];
    return pattern[index % pattern.length];
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Editorial Page Header with Background Image */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/real/reception-table-decor.webp"
            alt="Gold and ivory reception table styling by Efritin Cakes and Event World"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(44, 18, 48, 0.78) 0%, rgba(36, 15, 39, 0.84) 60%, rgba(26, 12, 28, 0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end lg:px-8">
          <div>
            <p className="text-sm font-medium text-[#e5b54f]">
              Full lookbook · {settings.brandName}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              Cakes, small chops &amp; event styling
            </h1>
            <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
              Filter by category or hover over any photo to see the story and request something
              similar for your celebration.
            </p>
          </div>

          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#e5b54f] underline decoration-[#e5b54f]/40 underline-offset-4 hover:text-white"
          >
            <span>Follow {settings.instagramHandle}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Gallery Body */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter full gallery">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`h-10 rounded-full px-5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'border border-[var(--hairline-strong)] bg-white text-[var(--text-dark)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-12">
          {visibleItems.map((item, idx) => (
            <div
              key={`${activeFilter}-${item.id}`}
              onClick={() => setSelected(item)}
              className={`lookbook-card animate-panel group relative cursor-pointer overflow-hidden rounded-3xl bg-[var(--text-dark)] shadow-md ${getSpanClass(
                idx,
                visibleItems.length
              )}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading={idx < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="lookbook-veil pointer-events-none absolute -inset-[38%] rounded-full bg-[#1a1412]/40" />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4"
                style={{
                  background:
                    'linear-gradient(to top, rgba(26, 20, 18, 0.92) 0%, rgba(26, 20, 18, 0.45) 48%, transparent 100%)',
                }}
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(item);
                }}
                aria-label={`Inspect ${item.title}`}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--text-dark)] shadow-md transition-transform hover:scale-105"
              >
                <Expand className="h-4 w-4" />
              </button>

              <div className="absolute right-0 bottom-0 left-0 z-10 p-6 sm:p-7">
                <span className="text-xs font-medium text-[#f3c677]">
                  {item.category}
                </span>
                <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  {item.title}
                </h2>

                <div className="lookbook-caption mt-2.5">
                  <p className="max-w-lg text-sm leading-relaxed text-white/90">{item.caption}</p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookItem(item.defaultService);
                      }}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Order Something Like This</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="animate-panel relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[60vh] w-full bg-[var(--bg-warm)] object-contain"
            />
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <span className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
                  {selected.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-dark)] sm:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
                  {selected.caption}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-muted)]">
                  {selected.details}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const svc = selected.defaultService;
                  setSelected(null);
                  onBookItem(svc);
                }}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Order Similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

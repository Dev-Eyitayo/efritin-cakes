import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { BRAND, GALLERY_ITEMS, type GalleryItem } from '../data/brand';

interface GallerySectionProps {
  onBookItem: (service: string) => void;
  onViewFullGallery: () => void;
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GallerySection({ onBookItem, onViewFullGallery }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const previewItems = GALLERY_ITEMS.slice(0, 4);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const spanClasses = [
    'md:col-span-5 h-[360px] sm:h-[420px]',
    'md:col-span-7 h-[360px] sm:h-[420px]',
    'md:col-span-7 h-[340px] sm:h-[390px]',
    'md:col-span-5 h-[340px] sm:h-[390px]',
  ];

  return (
    <section id="gallery" className="border-b border-[var(--hairline)] bg-[var(--bg-warm)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">
              Our Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-[var(--text-dark)] sm:text-5xl">
              Crafted for real tables &amp; celebrations
            </h2>
            <p className="mt-3 max-w-xl text-base text-[var(--text-secondary)]">
              Hover over any photo to lift the backdrop and read the details, or view the full
              gallery.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewFullGallery}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 self-start rounded-full border border-[var(--hairline-strong)] bg-white px-6 text-sm font-bold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Asymmetric 4-Piece Preview Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {previewItems.map((item, idx) => (
            <div
              key={item.id}
              className={`lookbook-card group relative overflow-hidden rounded-3xl bg-[var(--text-dark)] shadow-md ${spanClasses[idx]}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />

              {/* Resting subtle backdrop that clears smoothly on hover (no blur) */}
              <div className="lookbook-veil pointer-events-none absolute inset-0 bg-[#1a1412]/35" />

              {/* Bottom gradient for crisp legibility */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4"
                style={{
                  background:
                    'linear-gradient(to top, rgba(26, 20, 18, 0.92) 0%, rgba(26, 20, 18, 0.45) 48%, transparent 100%)',
                }}
              />

              {/* Top-right expand icon */}
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Inspect ${item.title}`}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--text-dark)] shadow-md transition-transform hover:scale-105"
              >
                <Expand className="h-4 w-4" />
              </button>

              {/* Title at rest + smooth hover reveal of story & win-oriented CTA */}
              <div className="absolute right-0 bottom-0 left-0 z-10 p-6 sm:p-7">
                <span className="text-xs font-bold tracking-wider text-[#f3c677] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {item.title}
                </h3>

                <div className="lookbook-caption mt-2.5">
                  <p className="max-w-lg text-sm leading-relaxed text-white/90">
                    {item.caption}
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onBookItem(item.defaultService)}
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <InstagramIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>See daily bakes on our social media page</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onViewFullGallery}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
          >
            <span>Explore all showcase pieces</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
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
    </section>
  );
}

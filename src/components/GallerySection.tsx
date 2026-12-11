import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import type { GalleryItem } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';

interface GallerySectionProps {
  items: GalleryItem[];
  settings: SiteSettings;
  onBookClick: () => void;
  onViewFullGallery: () => void;
}

export function GallerySection({
  items,
  settings,
  onBookClick,
  onViewFullGallery,
}: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const previewItems = items.slice(0, 4);

  useEffect(() => {
    if (selectedIndex === null) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % previewItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + previewItems.length) % previewItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [selectedIndex, previewItems.length]);

  const spanClasses = [
    'md:col-span-5 h-[340px] sm:h-[400px]',
    'md:col-span-7 h-[340px] sm:h-[400px]',
    'md:col-span-7 h-[320px] sm:h-[380px]',
    'md:col-span-5 h-[320px] sm:h-[380px]',
  ];

  const selected = selectedIndex !== null ? previewItems[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="border-b border-[var(--hairline)] bg-[var(--bg-warm)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[var(--accent)]">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--text-dark)] sm:text-5xl">
              Moments from recent celebrations
            </h2>
            <p className="mt-3 max-w-xl text-base text-[var(--text-secondary)]">
              Click any photograph to view it full screen.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewFullGallery}
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 self-start rounded-full border border-[var(--hairline-strong)] bg-white px-6 text-sm font-semibold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Keyboard-accessible visual mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {previewItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View full photo: ${item.alt}`}
              className={`lookbook-card group relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-[var(--text-dark)] text-left shadow-md ${spanClasses[idx]}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />

              <div className="lookbook-veil pointer-events-none absolute -inset-[38%] rounded-full bg-[#1a1412]/28" />

              <span
                aria-hidden="true"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[var(--text-dark)] shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-105"
              >
                <Expand className="h-4 w-4" />
              </span>

              <div className="lookbook-caption absolute bottom-4 left-4 z-10">
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/92 px-4 text-xs font-semibold text-[var(--text-dark)] shadow-md backdrop-blur-sm">
                  <span>View full photo</span>
                  <Expand className="h-3.5 w-3.5 text-[var(--accent)]" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6">
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <FaInstagram className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>See daily bakes on our social media page</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onViewFullGallery}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <span>Explore all {items.length} photos</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Lightbox with focus management and body scroll lock */}
      {selected && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
        >
          <div
            className="animate-panel relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-[#160f14] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex items-center justify-center bg-black/40">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + previewItems.length) % previewItems.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={selected.image}
                alt={selected.alt}
                className="max-h-[75vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % previewItems.length)}
                aria-label="Next photo"
                className="absolute right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
              <span className="text-xs font-medium text-white/70">
                Photo {selectedIndex + 1} of {previewItems.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndex(null);
                  onBookClick();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] sm:text-sm"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

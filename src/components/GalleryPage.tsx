import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import type { GalleryItem } from '../data/brand';
import type { SiteSettings } from '../hooks/useSiteContent';

interface GalleryPageProps {
  items: GalleryItem[];
  settings: SiteSettings;
  onBookClick: () => void;
}

export function GalleryPage({ items, settings, onBookClick }: GalleryPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [selectedIndex, items.length]);

  const getSpanClass = (index: number) => {
    const pattern = [
      'md:col-span-5 h-[360px] sm:h-[420px]',
      'md:col-span-7 h-[360px] sm:h-[420px]',
      'md:col-span-4 h-[340px] sm:h-[380px]',
      'md:col-span-8 h-[340px] sm:h-[380px]',
      'md:col-span-7 h-[350px] sm:h-[400px]',
      'md:col-span-5 h-[350px] sm:h-[400px]',
      'md:col-span-4 h-[340px] sm:h-[380px]',
      'md:col-span-4 h-[340px] sm:h-[380px]',
      'md:col-span-4 h-[340px] sm:h-[380px]',
    ];
    return pattern[index % pattern.length];
  };

  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      {/* Editorial Page Header with Background Image */}
      <div className="relative overflow-hidden bg-[#231126] pt-32 pb-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/real/reception-table-decor.webp"
            alt="Reception table styling by Efritin Cakes and Event World"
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
              Our work · {settings.brandName}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              Gallery &amp; recent celebrations
            </h1>
            <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
              Click any photo to inspect it full screen, or see daily updates on our social page.
            </p>
          </div>

          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#e5b54f] underline decoration-[#e5b54f]/40 underline-offset-4 hover:text-white"
          >
            <FaInstagram className="h-4 w-4" />
            <span>See daily bakes on our social media page</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Keyboard-accessible photography mosaic */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View full photo: ${item.alt}`}
              className={`lookbook-card animate-panel group relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-[var(--text-dark)] text-left shadow-md ${getSpanClass(
                idx
              )}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading={idx < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="lookbook-veil pointer-events-none absolute -inset-[38%] rounded-full bg-[#1a1412]/28" />

              <span
                aria-hidden="true"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[var(--text-dark)] shadow-md backdrop-blur-sm transition-transform hover:scale-105"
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
                  setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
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
                onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                aria-label="Next photo"
                className="absolute right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
              <span className="text-xs font-medium text-white/70">
                Photo {selectedIndex + 1} of {items.length}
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
    </div>
  );
}

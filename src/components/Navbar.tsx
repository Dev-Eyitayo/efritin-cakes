import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../hooks/useSiteContent';

export type AppRoute = 'home' | 'services' | 'gallery' | 'book';

interface NavbarProps {
  route: AppRoute;
  settings: SiteSettings;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; route: AppRoute; anchor?: string }> = [
  { label: 'Services', route: 'services' },
  { label: 'Our Work', route: 'gallery' },
  { label: 'About Us', route: 'home', anchor: '#about' },
  { label: 'Training', route: 'home', anchor: '#training' },
];

export function Navbar({ route, settings, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const handleItemClick = (item: (typeof NAV_ITEMS)[number]) => {
    setOpen(false);
    onNavigate(item.route, item.anchor);
  };

  return (
    <header className="pointer-events-none fixed top-4 right-0 left-0 z-50 px-4 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-[76px] max-w-5xl items-center justify-between rounded-full border border-[var(--hairline)] bg-white/94 px-3.5 pl-4 shadow-[0_12px_36px_rgba(26,20,18,0.14)] backdrop-blur-xl sm:h-[82px]">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onNavigate('home');
          }}
          className="flex items-center gap-3 text-left text-[var(--text-dark)]"
        >
          <img
            src="/images/logo-clean.webp"
            alt="Efritin Cakes and Event World logo"
            className="h-14 w-14 shrink-0 object-contain drop-shadow-xs sm:h-16 sm:w-16"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[var(--text-dark)] sm:text-xl">
              {settings.shortName}
            </span>
            <span className="text-[10px] font-semibold tracking-wide text-[var(--text-muted)] uppercase sm:text-[11px]">
              Cakes &amp; Event World
            </span>
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              (item.route === 'services' && route === 'services') ||
              (item.route === 'gallery' && route === 'gallery');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`text-sm font-semibold transition-colors hover:text-[var(--accent)] ${
                  isCurrent ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {route !== 'home' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('home');
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-warm)] px-4 text-sm font-semibold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Home</span>
            </button>
          )}

          {route !== 'book' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('book');
              }}
              className="hidden h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] md:inline-flex"
            >
              <span>Get Your Event Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          )}

          {route === 'book' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('home');
              }}
              className="hidden h-10 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-warm)] px-5 text-sm font-semibold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </button>
          )}

          {/* Smoothly Animated Morphing Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] md:hidden"
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                  open ? 'top-[7px] rotate-45' : 'top-0 rotate-0'
                }`}
              />
              <span
                className={`absolute top-[7px] left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                  open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                  open ? 'top-[7px] -rotate-45' : 'top-[14px] rotate-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smoothly Animated Mobile Drawer — inert when closed so hidden links stay out of tab order */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={`pointer-events-none mx-auto mt-2 max-w-5xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open ? 'max-h-96 translate-y-0 opacity-100' : 'max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <div className="pointer-events-auto rounded-3xl border border-[var(--hairline)] bg-white/96 p-5 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                style={{ transitionDelay: open ? `${idx * 35}ms` : '0ms' }}
                className={`rounded-xl px-3 py-2 text-left text-base font-semibold text-[var(--text-dark)] transition-all duration-300 hover:bg-[var(--bg-warm)] ${
                  open ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('book');
              }}
              className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              <span>Get Your Event Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

import { Mail } from 'lucide-react';
import { BRAND } from '../data/brand';

interface HeroProps {
  onBookClick: () => void;
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.11c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  {
    label: BRAND.instagramHandle,
    href: BRAND.instagramUrl,
    ariaLabel: 'Instagram',
    icon: InstagramIcon,
    external: true,
  },
  {
    label: BRAND.phoneDisplay,
    href: `https://wa.me/${BRAND.phoneRaw}`,
    ariaLabel: 'WhatsApp',
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: BRAND.email,
    href: `mailto:${BRAND.email}`,
    ariaLabel: 'Email',
    icon: Mail,
    external: false,
  },
];

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative flex min-h-screen h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#231126]">
      {/* Full-bleed real cake & maker photograph */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-80th-cake.webp"
          alt="Adetola beside a five-tier white, purple, and gold celebration cake at a reception"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
        {/* Rich plum-charcoal editorial wash matching the reference composition */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(44, 18, 48, 0.72) 0%, rgba(36, 15, 39, 0.78) 55%, rgba(26, 12, 28, 0.86) 100%)',
          }}
        />
      </div>

      {/* Bottom-left Vertical Social Rail with Smooth Hover Handle Reveal */}
      <div className="absolute bottom-8 left-6 z-20 hidden flex-col items-start gap-2.5 md:flex lg:left-8">
        {SOCIAL_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.ariaLabel}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              aria-label={item.ariaLabel}
              className="group flex h-10 items-center rounded-full border border-white/20 bg-black/35 px-2.5 text-white backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#e5b54f] hover:bg-black/65 hover:pr-4"
            >
              <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#e5b54f]" />
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium text-white/95 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ml-2.5 group-hover:max-w-[220px] group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
        <span aria-hidden="true" className="ml-[19px] mt-1 h-8 w-px bg-white/25" />
      </div>

      {/* Clean, centered, high-impact hero */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-16 text-center">
        <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#e5b54f] uppercase sm:text-sm">
          Cakes, Pastries &amp; Event Styling Across Nigeria
        </p>

        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[68px]">
          We make every celebration unforgettable
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Whether it is a wedding, a milestone birthday, or a church thanksgiving, {BRAND.name}{' '}
          crafts the cake, small chops, mocktails, and room decor until the last guest leaves.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full border border-[#d49e2a] px-8 text-sm font-bold text-[#1a120b] shadow-lg transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white sm:text-base"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-right bg-[#d49e2a] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-0"
            />
            <span className="relative z-10">Order Your Cake or Event</span>
          </button>

          <a
            href="#gallery"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/80 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 sm:text-base"
          >
            View Our Work
          </a>
        </div>
      </div>
    </section>
  );
}

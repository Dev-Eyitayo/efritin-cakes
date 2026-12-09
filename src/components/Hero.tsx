import { Mail } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { BRAND } from '../data/brand';

interface HeroProps {
  onBookClick: () => void;
}

const SOCIAL_ITEMS = [
  {
    label: BRAND.instagramHandle,
    href: BRAND.instagramUrl,
    ariaLabel: 'Instagram',
    icon: FaInstagram,
    external: true,
  },
  {
    label: BRAND.phoneDisplay,
    href: `https://wa.me/${BRAND.phoneRaw}`,
    ariaLabel: 'WhatsApp',
    icon: FaWhatsapp,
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

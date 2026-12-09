import { Mail, Phone } from 'lucide-react';
import { BRAND } from '../data/brand';

interface FooterProps {
  onBookClick: () => void;
}

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.11c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

export function Footer({ onBookClick }: FooterProps) {
  return (
    <footer className="bg-[#160f14] py-16 text-[#f5eee6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1">
                <img
                  src="/images/logo-clean.webp"
                  alt="Efritin Cakes and Event World"
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">{BRAND.name}</p>
                <p className="text-xs text-[#bfb3aa]">{BRAND.location}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#bfb3aa]">
              Custom wedding &amp; celebration cakes, pastries, small chops, mocktails, event
              styling, and youth training led by Adetola.
            </p>

            {/* Real Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#e5b54f] hover:text-[#e5b54f]"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${BRAND.phoneRaw}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#e5b54f] hover:text-[#e5b54f]"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={`tel:+${BRAND.phoneRaw}`}
                aria-label="Call"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#e5b54f] hover:text-[#e5b54f]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-[#e5b54f] uppercase">
              Contact &amp; Hours
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#e7ddd4]">
              <li>
                <a href={`tel:+${BRAND.phoneRaw}`} className="hover:text-[#e5b54f]">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#e5b54f]">
                  {BRAND.email}
                </a>
              </li>
              <li className="text-[#bfb3aa]">{BRAND.hours}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-[#e5b54f] uppercase">
              Quick Actions
            </p>
            <div className="mt-3 flex flex-col items-start gap-2.5 text-sm">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-white hover:text-[#e5b54f]"
              >
                {BRAND.instagramHandle}
              </a>
              <button
                type="button"
                onClick={onBookClick}
                className="font-semibold text-[#e5b54f] hover:underline"
              >
                Get Your Free Event Quote →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#bfb3aa] sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Ibadan, Oyo State, South West Nigeria</p>
        </div>
      </div>
    </footer>
  );
}

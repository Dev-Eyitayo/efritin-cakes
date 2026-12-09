import { Mail, Phone } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { BRAND } from '../data/brand';

interface FooterProps {
  onBookClick: () => void;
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
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${BRAND.phoneRaw}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <FaWhatsapp className="h-5 w-5" />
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

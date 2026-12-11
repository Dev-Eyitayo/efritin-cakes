import { ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../hooks/useSiteContent';

interface BookingInviteBandProps {
  settings: SiteSettings;
  onBookClick: () => void;
}

export function BookingInviteBand({ settings, onBookClick }: BookingInviteBandProps) {
  return (
    <section className="bg-[var(--bg-warm)] py-20 text-[var(--text-dark)] lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <p className="text-sm font-semibold text-[var(--accent)]">Ready to celebrate</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.015em] sm:text-5xl">
          Get a custom cake or event quote in minutes
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Tell us your date, occasion, and what you need—your brief goes straight to Adetola so you
          can lock in your date fast.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex h-13 items-center gap-2 rounded-full bg-[var(--accent)] px-8 text-base font-semibold text-white shadow-lg transition-colors hover:bg-[var(--accent-hover)]"
          >
            <span>Get Your Free Event Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={`tel:+${settings.phoneRaw}`}
            className="inline-flex h-13 items-center rounded-full border border-[var(--hairline-strong)] bg-white px-7 text-base font-semibold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Call {settings.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

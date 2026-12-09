import { ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../hooks/useSiteContent';

interface TrainingBandProps {
  settings: SiteSettings;
}

export function TrainingBand({ settings }: TrainingBandProps) {
  const trainingHref = `https://wa.me/${settings.phoneRaw}?text=${encodeURIComponent(
    `Hello Adetola, I would love to inquire about the next baking and event craft training cohort at ${settings.brandName}.`
  )}`;

  return (
    <section id="training" className="border-b border-[var(--hairline)] bg-[var(--bg-page)] py-16 text-[var(--text-dark)] lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--accent)]">
            Youth training &amp; empowerment
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.14] tracking-[-0.01em] text-[var(--text-dark)] sm:text-4xl">
            {settings.trainingHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {settings.trainingDescription}
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={trainingHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-white px-6 text-sm font-bold text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Join the Next Training Cohort</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

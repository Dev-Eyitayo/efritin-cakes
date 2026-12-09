import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/brand';

export function TrainingBand() {
  const trainingHref = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
    'Hello Adetola, I would love to inquire about the next baking and event craft training cohort at Efritin Cakes & Event World.'
  )}`;

  return (
    <section id="training" className="border-b border-[var(--hairline)] bg-[var(--bg-page)] py-16 text-[var(--text-dark)] lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">
            Youth Training &amp; Empowerment
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.14] text-[var(--text-dark)] sm:text-4xl">
            Learn baking &amp; event styling hands-on
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Efritin Cakes &amp; Event World trains unemployed youths in cake baking, buttercream &amp;
            fondant finishing, pastries, small chops, and balloon &amp; hall decoration.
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

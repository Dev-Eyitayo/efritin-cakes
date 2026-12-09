import { Award } from 'lucide-react';
import { BRAND } from '../data/brand';

export function AboutAdetola() {
  return (
    <section id="about" className="border-b border-[var(--hairline)] bg-[var(--bg-blush)] py-20 text-[var(--text-dark)] lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
            <img
              src="/images/adetola-awards.webp"
              alt="Adetola, Creative Director of Efritin Cakes and Event World, seated at her desk with her PEPVAN industry awards"
              loading="lazy"
              decoding="async"
              className="aspect-[4/4] w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
            <Award className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>Adetola — Award-Winning Creative Director</span>
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-bold tracking-wide text-[var(--accent)] uppercase">
            Meet The Baker &amp; Planner
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] text-[var(--text-dark)] sm:text-4xl lg:text-5xl">
            Award-winning hospitality, from the first slice to the final toast
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Serving celebrations across Nigeria, {BRAND.name} is a registered baking and event
            outfit led by Adetola—recognized by PEPVAN for excellence in both{' '}
            <strong>Efritin Cakes &amp; Events</strong> and <strong>Efritin Cocktails</strong>.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Her team pairs classic and sculpted celebration cakes with hot small chops, chilled
            mocktails, and full venue decoration so hosts can relax and enjoy their guests.
          </p>
        </div>
      </div>
    </section>
  );
}

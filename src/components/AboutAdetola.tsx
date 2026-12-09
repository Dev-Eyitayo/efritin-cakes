import { Award } from 'lucide-react';
import type { SiteSettings } from '../hooks/useSiteContent';

interface AboutAdetolaProps {
  settings: SiteSettings;
}

export function AboutAdetola({ settings }: AboutAdetolaProps) {
  return (
    <section id="about" className="border-b border-[var(--hairline)] bg-[var(--bg-blush)] py-20 text-[var(--text-dark)] lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
            <img
              src={settings.aboutImage}
              alt="Adetola, Creative Director of Efritin Cakes and Event World, seated at her desk with her PEPVAN industry awards"
              loading="lazy"
              decoding="async"
              className="aspect-[4/4] w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
            <Award className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>{settings.aboutCaption}</span>
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-[var(--accent)]">
            Meet the baker &amp; planner
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--text-dark)] sm:text-4xl lg:text-5xl">
            {settings.aboutHeading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {settings.aboutBio1}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {settings.aboutBio2}
          </p>
        </div>
      </div>
    </section>
  );
}

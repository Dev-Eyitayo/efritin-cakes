import { useEffect, useState } from 'react';
import { Navbar, type AppRoute } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesChapters } from './components/ServicesChapters';
import { ServicesPage } from './components/ServicesPage';
import { GallerySection } from './components/GallerySection';
import { GalleryPage } from './components/GalleryPage';
import { AboutAdetola } from './components/AboutAdetola';
import { TrainingBand } from './components/TrainingBand';
import { BookingInviteBand } from './components/BookingInviteBand';
import { CelebrationBrief } from './components/CelebrationBrief';
import { Footer } from './components/Footer';
import type { ServiceName } from './data/brand';
import { useSiteContent } from './hooks/useSiteContent';

function parseRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/book') return 'book';
  if (path === '/gallery') return 'gallery';
  if (path === '/services') return 'services';
  return 'home';
}

function scrollToHashTarget(hash: string) {
  if (!hash || !hash.startsWith('#')) return;
  requestAnimationFrame(() => {
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  });
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute());
  const [preselectedService, setPreselectedService] = useState<ServiceName | null>(null);
  const { settings, services, gallery } = useSiteContent();

  useEffect(() => {
    if (route === 'home' && window.location.hash) {
      scrollToHashTarget(window.location.hash);
    }

    const onPopState = () => {
      const nextRoute = parseRoute();
      setRoute(nextRoute);
      if (nextRoute === 'home' && window.location.hash) {
        scrollToHashTarget(window.location.hash);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [route]);

  const navigate = (next: AppRoute, options?: { service?: ServiceName; anchor?: string }) => {
    if (next === 'book') {
      setPreselectedService(options?.service ?? null);
      if (window.location.pathname !== '/book') {
        window.history.pushState({}, '', '/book');
      }
      setRoute('book');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next === 'gallery') {
      if (window.location.pathname !== '/gallery') {
        window.history.pushState({}, '', '/gallery');
      }
      setRoute('gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next === 'services') {
      if (window.location.pathname !== '/services') {
        window.history.pushState({}, '', '/services');
      }
      setRoute('services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetUrl = options?.anchor ? `/${options.anchor}` : '/';
    window.history.pushState({}, '', targetUrl);
    setRoute('home');
    if (options?.anchor) {
      scrollToHashTarget(options.anchor);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-dark)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar
        route={route}
        settings={settings}
        onNavigate={(r, hash) => navigate(r, { anchor: hash })}
      />

      {route === 'home' && (
        <main id="main-content" className="relative">
          <Hero settings={settings} onBookClick={() => navigate('book')} />
          <div className="relative z-10 rounded-t-[32px] bg-[var(--bg-page)] shadow-[0_-24px_60px_rgba(20,12,18,0.32)] sm:rounded-t-[40px]">
            <ServicesChapters
              services={services}
              onSelectService={(service) => navigate('book', { service })}
            />
            <GallerySection
              items={gallery}
              settings={settings}
              onBookClick={() => navigate('book')}
              onViewFullGallery={() => navigate('gallery')}
            />
            <AboutAdetola settings={settings} />
            <TrainingBand settings={settings} />
            <BookingInviteBand settings={settings} onBookClick={() => navigate('book')} />
          </div>
        </main>
      )}

      {route === 'services' && (
        <main id="main-content">
          <ServicesPage
            services={services}
            settings={settings}
            onSelectService={(service) => navigate('book', { service })}
          />
        </main>
      )}

      {route === 'gallery' && (
        <main id="main-content">
          <GalleryPage
            items={gallery}
            settings={settings}
            onBookClick={() => navigate('book')}
          />
        </main>
      )}

      {route === 'book' && (
        <main id="main-content">
          <CelebrationBrief settings={settings} initialService={preselectedService} />
        </main>
      )}

      <div className="relative z-10">
        <Footer settings={settings} onBookClick={() => navigate('book')} />
      </div>
    </div>
  );
}

export default App;

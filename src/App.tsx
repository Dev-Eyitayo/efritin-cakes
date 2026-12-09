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
import { useSiteContent } from './hooks/useSiteContent';

function parseRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/book') return 'book';
  if (path === '/gallery') return 'gallery';
  if (path === '/services') return 'services';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute());
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const { settings, pillars, gallery } = useSiteContent();

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (next: AppRoute, options?: { service?: string; anchor?: string }) => {
    if (next === 'book') {
      if (options?.service) setPreselectedService(options.service);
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
      setTimeout(() => {
        const el = document.querySelector(options.anchor!);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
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
        onNavigate={(r, hash) => navigate(r, { anchor: hash })}
      />

      {route === 'home' && (
        <main id="main-content">
          <Hero settings={settings} onBookClick={() => navigate('book')} />
          <ServicesChapters
            pillars={pillars}
            onSelectService={(service) => navigate('book', { service })}
          />
          <GallerySection
            items={gallery}
            settings={settings}
            onBookItem={(service) => navigate('book', { service })}
            onViewFullGallery={() => navigate('gallery')}
          />
          <AboutAdetola settings={settings} />
          <TrainingBand settings={settings} />
          <BookingInviteBand onBookClick={() => navigate('book')} />
        </main>
      )}

      {route === 'services' && (
        <main id="main-content">
          <ServicesPage
            pillars={pillars}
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
            onBookItem={(service) => navigate('book', { service })}
          />
        </main>
      )}

      {route === 'book' && (
        <main id="main-content">
          <CelebrationBrief initialService={preselectedService} />
        </main>
      )}

      <Footer onBookClick={() => navigate('book')} />
    </div>
  );
}

export default App;

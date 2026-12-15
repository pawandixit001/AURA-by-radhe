import { useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG, type PageRoute } from './config/siteConfig';
import { THEMES } from './data/themes';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AuraAssistant } from './components/AuraAssistant';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { LuxuryServicesPage } from './pages/LuxuryServicesPage';
import { ThemesPage } from './pages/ThemesPage';
import { PackagesPage } from './pages/PackagesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const SHORTLIST_STORAGE_KEY = 'aura_by_radhe_shortlist_v1';

const ROUTE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'AURA by Radhe — Luxury Event Management | India & Worldwide',
    description: SITE_CONFIG.seo.defaultDescription,
  },
  '/about': {
    title: 'About Us | AURA by Radhe — India & Global Event Planners',
    description:
      'Discover the story, leadership, and five-star promise behind AURA by Radhe, serving celebrations across all of India and worldwide destinations.',
  },
  '/services': {
    title: 'Event Services | Weddings, Birthdays & Kirtan — AURA by Radhe',
    description:
      'Explore royal weddings, engagements, birthday parties, anniversaries, Bhajan Kirtan setups, corporate events, and baby showers across India & worldwide.',
  },
  '/luxury-services': {
    title: 'Luxury Services | Cars, Private Jets, Yachts & Honeymoons',
    description:
      'Hotel booking, sports cars, private jets, yacht parties, helicopter entries, and bespoke honeymoon trips arranged across India and globally.',
  },
  '/themes': {
    title: '26 Signature Decoration Themes | AURA by Radhe',
    description:
      'Browse 26 curated decoration themes across royal weddings, engagements, birthdays, devotional kirtan, and corporate galas worldwide.',
  },
  '/packages': {
    title: 'Packages & Pricing | Silver, Gold, Royal & Complete Wedding',
    description:
      'Transparent starting packages: Silver ₹49,999, Gold ₹1,25,000, Royal ₹2,75,000, and Complete Wedding ₹5,50,000 by AURA by Radhe.',
  },
  '/gallery': {
    title: 'Gallery | Wedding Stages, Kirtan & Luxury Cars — AURA by Radhe',
    description:
      'View curated wedding stages, Bhajan Kirtan setups, birthday decorations, and luxury arrival experiences across India and global destinations.',
  },
  '/contact': {
    title: 'Book Free Consultation | Contact AURA by Radhe — Global Desk',
    description:
      'Submit your event date and requirements for a free consultation with AURA by Radhe — serving all of India and global destinations.',
  },
};

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in ROUTE_META) return clean as PageRoute;
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SHORTLIST_STORAGE_KEY,
        JSON.stringify(shortlistIds)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [shortlistIds]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentRoute] || ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigate = (route: PageRoute) => {
    if (route !== currentRoute) {
      window.history.pushState({}, '', route);
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleShortlist = (themeId: string) => {
    setShortlistIds((prev) =>
      prev.includes(themeId)
        ? prev.filter((id) => id !== themeId)
        : [...prev, themeId]
    );
  };

  const shortlistedThemes = useMemo(
    () => THEMES.filter((t) => shortlistIds.includes(t.id)),
    [shortlistIds]
  );

  const renderPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/luxury-services':
        return <LuxuryServicesPage onNavigate={navigate} />;
      case '/themes':
        return (
          <ThemesPage
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
          />
        );
      case '/packages':
        return <PackagesPage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage
            shortlistedThemes={shortlistedThemes}
            onRemoveShortlist={toggleShortlist}
          />
        );
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EC] text-[#0B0B0B]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <SiteHeader
        currentRoute={currentRoute}
        onNavigate={navigate}
        shortlistCount={shortlistIds.length}
      />

      <main className="flex-1">{renderPage()}</main>

      <SiteFooter onNavigate={navigate} />

      <AuraAssistant />
      <FloatingWhatsApp />
    </div>
  );
}

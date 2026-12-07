import { useCallback, useEffect, useState } from 'react';
import { PageRoute, SERVICES, ServiceId } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileCallBar } from './components/MobileCallBar';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  services: '/services',
  portfolio: '/portfolio',
  reviews: '/reviews',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms',
};

function resolveRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/services':
      return 'services';
    case '/portfolio':
      return 'portfolio';
    case '/reviews':
      return 'reviews';
    case '/contact':
      return 'contact';
    case '/privacy-policy':
      return 'privacy';
    case '/terms':
      return 'terms';
    default:
      return 'home';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [selectedServiceForForm, setSelectedServiceForForm] =
    useState<string>('Roof Repairs');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushPathSafely = useCallback((url: string) => {
    try {
      window.history.pushState({}, '', url);
    } catch {
      // Ignore History API restrictions in sandboxed iframes
    }
  }, []);

  const scrollToElementById = useCallback((elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateToPage = useCallback(
    (page: PageRoute) => {
      setCurrentPage(page);
      pushPathSafely(ROUTE_TO_PATH[page]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPathSafely]
  );

  const navigateToHomeAnchor = useCallback(
    (hash: string) => {
      const targetId = hash.replace(/^#/, '');
      if (currentPage !== 'home') {
        setCurrentPage('home');
        pushPathSafely(`/${hash}`);
        window.setTimeout(() => {
          if (targetId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            scrollToElementById(targetId);
          }
        }, 60);
      } else {
        pushPathSafely(`/${hash}`);
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollToElementById(targetId);
        }
      }
    },
    [currentPage, pushPathSafely, scrollToElementById]
  );

  const handleOpenQuote = useCallback(() => {
    if (currentPage === 'home') {
      scrollToElementById('hero-quote-form');
    } else if (currentPage === 'contact') {
      scrollToElementById('contact-page-quote-form');
    } else {
      setCurrentPage('contact');
      pushPathSafely(ROUTE_TO_PATH.contact);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage, pushPathSafely, scrollToElementById]);

  const handleSelectServiceForQuote = useCallback(
    (serviceId: ServiceId) => {
      const found = SERVICES.find((s) => s.id === serviceId);
      const formLabel = found ? found.formValue : 'Roof Repairs';
      setSelectedServiceForForm(formLabel);

      if (currentPage === 'home') {
        scrollToElementById('hero-quote-form');
      } else {
        setCurrentPage('contact');
        pushPathSafely(ROUTE_TO_PATH.contact);
        window.setTimeout(() => {
          scrollToElementById('contact-page-quote-form');
        }, 60);
      }
    },
    [currentPage, pushPathSafely, scrollToElementById]
  );

  return (
    <div className="min-h-screen bg-[#F3F4EF] text-[#18261D]">
      <Navbar
        currentPage={currentPage}
        onNavigateAnchor={navigateToHomeAnchor}
        onOpenQuote={handleOpenQuote}
      />

      {currentPage === 'home' && (
        <HomePage
          selectedServiceForForm={selectedServiceForForm}
          onSelectServiceForQuote={handleSelectServiceForQuote}
          onNavigatePage={navigateToPage}
          onScrollToSection={navigateToHomeAnchor}
        />
      )}
      {currentPage === 'services' && (
        <ServicesPage
          onSelectServiceForQuote={handleSelectServiceForQuote}
          onNavigatePage={navigateToPage}
        />
      )}
      {currentPage === 'portfolio' && (
        <PortfolioPage
          onSelectServiceForQuote={handleSelectServiceForQuote}
          onNavigatePage={navigateToPage}
        />
      )}
      {currentPage === 'reviews' && (
        <ReviewsPage onNavigatePage={navigateToPage} />
      )}
      {currentPage === 'contact' && (
        <ContactPage selectedServiceForForm={selectedServiceForForm} />
      )}
      {currentPage === 'privacy' && <PrivacyPolicyPage />}
      {currentPage === 'terms' && <TermsPage />}

      <Footer
        onNavigatePage={navigateToPage}
        onNavigateAnchor={navigateToHomeAnchor}
      />

      <MobileCallBar onOpenQuote={handleOpenQuote} />
    </div>
  );
}

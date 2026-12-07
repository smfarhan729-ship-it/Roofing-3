import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_ANCHORS, PageRoute } from '../data/siteData';
import { RoofingLogo } from './RoofingLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigateAnchor: (hash: string) => void;
  onOpenQuote: () => void;
}

export function Navbar({
  currentPage,
  onNavigateAnchor,
  onOpenQuote,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const overHero = currentPage === 'home' && !scrolled;

  const handleLinkClick = (hash: string) => {
    setMobileOpen(false);
    onNavigateAnchor(hash);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
          overHero
            ? 'bg-[#111C15]/35 text-[#F3F4EF] backdrop-blur-xs'
            : 'border-b border-[#18261D]/12 bg-[#F3F4EF]/88 text-[#18261D] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[62px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 md:h-[72px]">
          {/* Zone 1: Brand wordmark linking to #home */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8862B]"
            aria-label="S & S Roofing Home"
          >
            <RoofingLogo light={overHero} />
          </a>

          {/* Zone 2: Anchor links to homepage sections only */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline hover:underline-offset-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8862B] ${
                  overHero
                    ? 'text-[#F3F4EF]/90 hover:text-[#FFFFFF]'
                    : 'text-[#18261D]/85 hover:text-[#18261D]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop, hamburger on mobile/tablet */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="hidden rounded-[7px] bg-[#B8862B] px-5 py-2.5 text-[14px] font-semibold text-[#111C15] transition-colors duration-150 hover:bg-[#C99636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8862B] whitespace-nowrap shrink-0 lg:inline-flex"
            >
              Get a Free Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-tray"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[7px] border transition-colors lg:hidden ${
                overHero
                  ? 'border-[#F3F4EF]/30 bg-[#18261D]/45 text-[#F3F4EF] hover:bg-[#18261D]/70'
                  : 'border-[#18261D]/20 bg-[#F3F4EF] text-[#18261D] hover:bg-[#E6E8E0]'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Full-Height Right Slide-In Tray */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0D1610]/70 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-navigation-tray"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: prefersReducedMotion ? 0 : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: prefersReducedMotion ? 0 : '100%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="fixed top-0 right-0 bottom-0 flex w-full max-w-[340px] flex-col justify-between border-l border-[#F3F4EF]/12 bg-[#18261D] px-6 py-5 text-[#F3F4EF] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#F3F4EF]/14 pb-4">
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('#home');
                    }}
                  >
                    <RoofingLogo light />
                  </a>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[7px] border border-[#F3F4EF]/20 text-[#F3F4EF] transition-colors hover:border-[#F3F4EF]/45"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col">
                  {NAV_ANCHORS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="border-b border-[#F3F4EF]/10 py-4 font-display text-[26px] font-medium leading-none tracking-wide text-[#F3F4EF] transition-colors hover:text-[#E8B858]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#F3F4EF]/14 pt-5">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-[7px] border border-[#F3F4EF]/25 bg-[#223529] px-4 py-3 text-[15px] font-semibold text-[#F3F4EF] transition-colors hover:border-[#F3F4EF]/50"
                >
                  <Phone className="h-4 w-4 text-[#E8B858]" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="flex w-full items-center justify-center rounded-[7px] bg-[#B8862B] px-4 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636]"
                >
                  Get a Free Quote
                </button>
                <p className="text-center text-xs text-[#B9C5BC]">
                  Serving {BUSINESS.serviceArea} · Mon to Fri, 8:00 AM to 5:00 PM
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

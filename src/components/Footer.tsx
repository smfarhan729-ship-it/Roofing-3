import { BUSINESS, PageRoute } from '../data/siteData';
import { RoofingLogo } from './RoofingLogo';

interface FooterProps {
  onNavigatePage: (page: PageRoute) => void;
  onNavigateAnchor: (hash: string) => void;
}

export function Footer({ onNavigatePage, onNavigateAnchor }: FooterProps) {
  return (
    <footer className="border-t border-[#F3F4EF]/12 bg-[#111C15] pb-20 text-[#D4DDD6] md:pb-12">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAnchor('#home');
              }}
              className="inline-block"
            >
              <RoofingLogo light />
            </a>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#B9C5BC]">
              Roof repairs, full roof installations, and preventive maintenance
              for San Antonio homeowners and property managers.
            </p>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h3 className="font-display text-[20px] font-semibold tracking-wide text-[#F3F4EF]">
              Contact
            </h3>
            <ul className="mt-3.5 space-y-2 text-[15px] text-[#C7D0C9]">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-[#F3F4EF] transition-colors hover:text-[#E8B858]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>Email: {BUSINESS.email}</li>
              <li>{BUSINESS.address}</li>
              <li>Service area: {BUSINESS.serviceArea}</li>
              <li className="text-[14px] text-[#9EB0A3]">
                Mon to Fri: 8:00 AM to 5:00 PM · Sat &amp; Sun: Closed
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-[20px] font-semibold tracking-wide text-[#F3F4EF]">
              Pages
            </h3>
            <ul className="mt-3.5 space-y-2 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('services')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('portfolio')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('reviews')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h3 className="font-display text-[20px] font-semibold tracking-wide text-[#F3F4EF]">
              Legal
            </h3>
            <ul className="mt-3.5 space-y-2 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('privacy')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('terms')}
                  className="text-[#C7D0C9] transition-colors hover:text-[#F3F4EF]"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F3F4EF]/12 pt-6 text-[13px] text-[#9EB0A3] sm:flex-row sm:items-center">
          <p>&copy; 2026 S &amp; S Roofing</p>
          <p>San Antonio, Texas</p>
        </div>
      </div>
    </footer>
  );
}

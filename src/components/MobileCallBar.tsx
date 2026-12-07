import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

interface MobileCallBarProps {
  onOpenQuote: () => void;
}

export function MobileCallBar({ onOpenQuote }: MobileCallBarProps) {
  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#F3F4EF]/15 bg-[#18261D]/95 px-3 py-2 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="flex h-10 items-center justify-center gap-2 rounded-[6px] bg-[#B8862B] px-3 text-[14px] font-semibold text-[#111C15] transition-colors active:bg-[#9F7221] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={onOpenQuote}
          className="flex h-10 items-center justify-center rounded-[6px] border border-[#F3F4EF]/30 bg-[#223529] px-3 text-[14px] font-semibold text-[#F3F4EF] transition-colors active:bg-[#2C4234] whitespace-nowrap"
        >
          Free Quote
        </button>
      </div>
    </div>
  );
}

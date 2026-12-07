import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PageRoute,
  ServiceId,
  WORK_CAPABILITIES,
  WorkCapability,
} from '../data/siteData';
import { SampleImage } from '../components/SampleImage';

interface PortfolioPageProps {
  onSelectServiceForQuote: (serviceId: ServiceId) => void;
  onNavigatePage: (page: PageRoute) => void;
}

const CATEGORIES: Array<'All' | WorkCapability['category']> = [
  'All',
  'Installations',
  'Repairs',
  'Maintenance',
  'Commercial',
];

export function PortfolioPage({
  onSelectServiceForQuote,
  onNavigatePage,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All' | WorkCapability['category']
  >('All');

  const filtered =
    activeCategory === 'All'
      ? WORK_CAPABILITIES
      : WORK_CAPABILITIES.filter((item) => item.category === activeCategory);

  return (
    <main className="pt-[62px] md:pt-[72px]">
      {/* Page Header */}
      <section className="border-b border-[#18261D]/12 bg-[#E5E7DE] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.96] tracking-tight sm:text-[62px] lg:text-[72px] max-w-[16ch]">
            What S &amp; S Roofing Can Do
          </h1>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
            Below are representative sample roofing scopes our team handles for
            San Antonio homeowners and property managers. Photos shown are
            sample images until verified job-site photography is provided by the
            owner.
          </p>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter roofing capabilities"
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-[8px] border border-[#18261D]/15 bg-[#F3F4EF] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-[6px] px-4 py-2 text-[14px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#18261D] text-[#F3F4EF]'
                      : 'text-[#46574C] hover:text-[#18261D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capability Cards Grid */}
      <section className="bg-[#F3F4EF] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[8px] border border-[#18261D]/12 bg-[#FFFFFF]"
              >
                <SampleImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="aspect-[16/10] w-full"
                />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[13px] font-medium text-[#5A6B60]">
                      {item.category}
                      <span aria-hidden="true"> · </span>
                      {item.scope}
                    </p>
                    <h2 className="mt-2 font-display text-[30px] font-semibold leading-tight text-[#18261D]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[16px] leading-relaxed text-[#46574C]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#18261D]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(item.serviceId)}
                      className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-4 py-2.5 text-[14px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                    >
                      <span>Get a quote for this</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#18261D] py-16 text-[#F3F4EF]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[40px] font-bold leading-none sm:text-[48px]">
              Planning a similar roofing project?
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-[17px] text-[#C7D0C9]">
              Send us your San Antonio property details and we will prepare a
              straightforward estimate.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-6 py-3.5 text-[16px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap shrink-0"
          >
            <span>Get Your Free Quote</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}

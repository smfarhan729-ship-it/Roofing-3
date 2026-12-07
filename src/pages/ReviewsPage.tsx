import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { BUSINESS, PageRoute } from '../data/siteData';

interface ReviewsPageProps {
  onNavigatePage: (page: PageRoute) => void;
}

export function ReviewsPage({ onNavigatePage }: ReviewsPageProps) {
  return (
    <main className="pt-[62px] md:pt-[72px]">
      {/* Page Header */}
      <section className="border-b border-[#18261D]/12 bg-[#E6E8E0] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.96] tracking-tight sm:text-[62px] lg:text-[72px] max-w-[14ch]">
            Customer Reviews
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
            We do not publish made-up testimonials or unverified star counts.
            Read real customer feedback directly on Google or check back here
            once verified reviews are added by S &amp; S Roofing.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
            >
              <span>Open Google Reviews</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-[7px] border border-[#18261D]/25 bg-[#F3F4EF] px-5 py-3 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] whitespace-nowrap"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Honest Placeholder Area + Owner Info */}
      <section className="bg-[#F3F4EF] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-[8px] border border-dashed border-[#18261D]/30 bg-[#FFFFFF] px-8 py-16 text-center sm:px-12">
                <h2 className="font-display text-[32px] font-semibold text-[#18261D]">
                  {BUSINESS.reviewsPlaceholder}
                </h2>
                <p className="mx-auto mt-3 max-w-[46ch] text-[16px] leading-relaxed text-[#55665B]">
                  Real homeowner and property manager reviews from S &amp; S
                  Roofing jobs in San Antonio will appear in this section once
                  supplied and approved by the business owner.
                </p>
                <div className="mt-7">
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[7px] bg-[#18261D] px-5 py-3 text-[15px] font-semibold text-[#F3F4EF] transition-colors hover:bg-[#24382B] whitespace-nowrap"
                  >
                    <span>Check Google Business Listing</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[8px] border border-[#18261D]/12 bg-[#E6E8E0] p-6">
                <h3 className="font-display text-[26px] font-semibold text-[#18261D]">
                  Credentials &amp; Background
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#46574C]">
                  {BUSINESS.licensePlaceholder}
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#46574C]">
                  {BUSINESS.differentiatorPlaceholder}
                </p>
                <p className="mt-2.5 text-[14px] text-[#55665B]">
                  Years operating: {BUSINESS.yearsPlaceholder}
                </p>
              </div>

              <div className="rounded-[8px] border border-[#18261D]/12 bg-[#FFFFFF] p-6">
                <h3 className="font-display text-[26px] font-semibold text-[#18261D]">
                  Worked with S &amp; S Roofing?
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#46574C]">
                  Your review helps San Antonio homeowners know what to expect
                  when scheduling a roof repair or replacement.
                </p>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#18261D] underline decoration-[#B8862B] underline-offset-4 hover:text-[#8C631B]"
                >
                  <span>Leave a review on Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#18261D] py-16 text-[#F3F4EF]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[40px] font-bold leading-none sm:text-[48px]">
              Ready to talk about your roof?
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-[17px] text-[#C7D0C9]">
              Request a free quote and inspect our written scope before you
              decide.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-6 py-3.5 text-[16px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap shrink-0"
          >
            <span>Request a Free Quote</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}

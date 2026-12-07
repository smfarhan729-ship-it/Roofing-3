import { ArrowRight, Check } from 'lucide-react';
import { PageRoute, SERVICES, ServiceId } from '../data/siteData';
import { HouseCutawaySignature } from '../components/HouseCutawaySignature';
import { SampleImage } from '../components/SampleImage';

interface ServicesPageProps {
  onSelectServiceForQuote: (serviceId: ServiceId) => void;
  onNavigatePage: (page: PageRoute) => void;
}

export function ServicesPage({
  onSelectServiceForQuote,
  onNavigatePage,
}: ServicesPageProps) {
  return (
    <main className="pt-[62px] md:pt-[72px]">
      {/* Page Header */}
      <section className="border-b border-[#18261D]/12 bg-[#E6E8E0] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.96] tracking-tight sm:text-[62px] lg:text-[72px] max-w-[16ch]">
            Roofing Services in San Antonio
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
            Repairs, full roof installations, and scheduled maintenance handled
            with clear written scopes and roof-to-attic inspections.
          </p>
        </div>
      </section>

      {/* Interactive Cutaway */}
      <section className="bg-[#18261D] text-[#F3F4EF]">
        <HouseCutawaySignature
          onSelectServiceForQuote={onSelectServiceForQuote}
          compact
        />
      </section>

      {/* Detailed Service Breakdowns */}
      <section className="bg-[#F3F4EF] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] space-y-20 px-5 sm:px-8 md:space-y-28">
          {SERVICES.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 items-center gap-10 border-b border-[#18261D]/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={
                    reverse ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'
                  }
                >
                  <SampleImage
                    src={service.image}
                    alt={service.imageAlt}
                    className={`w-full rounded-[8px] ${
                      index === 1 ? 'aspect-[4/5] max-h-[520px]' : 'aspect-[16/10]'
                    }`}
                  />
                </div>

                <div
                  className={
                    reverse ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'
                  }
                >
                  <h2 className="font-display text-[38px] font-bold leading-none tracking-tight sm:text-[46px]">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
                    {service.detailedSummary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#18261D]/12 pt-6">
                    {service.whatWeFix.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[16px] leading-snug text-[#18261D]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862B]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service.id)}
                      className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                    >
                      <span>Get a quote for this</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#18261D] py-16 text-[#F3F4EF]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[40px] font-bold leading-none sm:text-[48px]">
              Not sure which service your roof needs?
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-[17px] text-[#C7D0C9]">
              Request a direct inspection at your San Antonio property and we
              will explain whether a targeted repair or full replacement makes
              sense.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-6 py-3.5 text-[16px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap shrink-0"
          >
            <span>Request an Inspection</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}

import { Clock, ExternalLink, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  selectedServiceForForm: string;
}

export function ContactPage({ selectedServiceForForm }: ContactPageProps) {
  return (
    <main className="pt-[62px] md:pt-[72px]">
      {/* Page Header */}
      <section className="border-b border-[#18261D]/12 bg-[#E4E7DF] py-16 text-[#18261D] md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.96] tracking-tight sm:text-[62px] lg:text-[72px] max-w-[14ch]">
            Contact S &amp; S Roofing
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
            Ask for a free roofing quote in San Antonio, call our office line,
            or message us on WhatsApp. {BUSINESS.replyPromise}
          </p>
        </div>
      </section>

      {/* Main Contact Form & Business Details */}
      <section className="bg-[#F3F4EF] py-16 text-[#18261D] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Quote Form */}
            <div className="lg:col-span-7">
              <QuoteForm
                preselectedService={selectedServiceForForm}
                variant="page"
                formId="contact-page-quote-form"
              />
            </div>

            {/* Direct Info & Hours */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[8px] border border-[#18261D]/12 bg-[#FFFFFF] p-6 sm:p-7">
                <h2 className="font-display text-[30px] font-semibold leading-none text-[#18261D]">
                  Direct Contact
                </h2>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>

                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-[7px] border border-[#18261D]/25 bg-[#F3F4EF] px-5 py-3 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
                <p className="mt-2.5 text-xs text-[#55665B]">
                  WhatsApp link {BUSINESS.whatsappNote}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#18261D]/12 pt-5 text-[15px] text-[#46574C]">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862B]"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS.address}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#18261D]">Email:</span>{' '}
                    {BUSINESS.email}
                  </p>
                  <p>
                    <span className="font-semibold text-[#18261D]">
                      Service area:
                    </span>{' '}
                    {BUSINESS.serviceArea} ({BUSINESS.serviceAreaPlaceholder})
                  </p>
                </div>
              </div>

              <div className="rounded-[8px] border border-[#18261D]/12 bg-[#E6E8E0] p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-display text-[26px] font-semibold leading-none text-[#18261D]">
                  <Clock className="h-5 w-5 text-[#B8862B]" aria-hidden="true" />
                  <span>Opening Hours</span>
                </h2>
                <dl className="mt-4 space-y-2 text-[15px] text-[#46574C] tabular-nums">
                  {BUSINESS.hours.map((row) => (
                    <div
                      key={row.day}
                      className="flex justify-between border-b border-[#18261D]/10 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-medium text-[#18261D]">{row.day}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-12">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[32px] font-semibold text-[#18261D]">
                San Antonio Location
              </h2>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#18261D] underline decoration-[#B8862B] underline-offset-4 hover:text-[#8C631B]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="h-[380px] w-full overflow-hidden rounded-[8px] border border-[#18261D]/15 bg-[#E6E8E0]">
              <iframe
                title="S & S Roofing Address on Google Maps"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

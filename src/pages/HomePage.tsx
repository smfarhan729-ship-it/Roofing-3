import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  PageRoute,
  PROCESS_STEPS,
  SERVICE_AREAS,
  SERVICES,
  ServiceId,
  WORK_CAPABILITIES,
} from '../data/siteData';
import { HouseCutawaySignature } from '../components/HouseCutawaySignature';
import { QuoteForm } from '../components/QuoteForm';
import { SampleImage } from '../components/SampleImage';

interface HomePageProps {
  selectedServiceForForm: string;
  onSelectServiceForQuote: (serviceId: ServiceId) => void;
  onNavigatePage: (page: PageRoute) => void;
  onScrollToSection: (hash: string) => void;
}

export function HomePage({
  selectedServiceForForm,
  onSelectServiceForQuote,
  onNavigatePage,
  onScrollToSection,
}: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();

  const repairService = SERVICES[0];
  const installService = SERVICES[1];
  const maintService = SERVICES[2];

  const featuredWork = WORK_CAPABILITIES.slice(0, 3);

  return (
    <main>
      {/* SECTION 1: HERO (Full-bleed photo, lower-left headline over dark fade, lower-right dark glass form breaking past bottom edge) */}
      <section
        id="home"
        className="relative bg-[#18261D] pt-[62px] md:pt-[72px]"
      >
        {/* Full-bleed Photo Backdrop */}
        <div className="relative min-h-[780px] w-full lg:min-h-[86vh]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.72, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: prefersReducedMotion ? 0 : 0.14,
              duration: prefersReducedMotion ? 0 : 0.48,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 overflow-hidden"
          >
            <SampleImage
              src={IMAGES.hero}
              alt="San Antonio residential home with a dark charcoal architectural shingle roof and limestone walls in warm afternoon light"
              className="h-full w-full"
              notePosition="top-right"
              priority
            />
            {/* Measured directional contrast scrims for headline readability */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101A14]/92 via-[#101A14]/45 to-[#101A14]/35"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101A14]/82 via-[#101A14]/30 to-transparent"
              aria-hidden="true"
            />
          </motion.div>

          {/* Hero Content Grid: Lower-left headline + Lower-right overlapping quote form */}
          <div className="relative z-20 mx-auto flex min-h-[780px] max-w-[1280px] flex-col justify-end px-5 pt-16 pb-10 sm:px-8 lg:min-h-[86vh] lg:pb-0">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Lower Left Third: Headline, Second Action, Trust Line */}
              <div className="lg:col-span-7 lg:pb-16">
                <motion.h1
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.04,
                    duration: prefersReducedMotion ? 0 : 0.42,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-[44px] font-bold leading-[0.94] tracking-[-0.01em] text-[#F3F4EF] sm:text-[54px] lg:text-[74px] xl:text-[84px] max-w-[13ch]"
                >
                  Solid Roofs Built for San Antonio Homes
                </motion.h1>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.3,
                    duration: prefersReducedMotion ? 0 : 0.42,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-6 flex flex-wrap items-center gap-5"
                >
                  <button
                    type="button"
                    onClick={() => onScrollToSection('#our-work')}
                    className="inline-flex items-center gap-2 rounded-[7px] border border-[#F3F4EF]/45 bg-[#18261D]/55 px-5 py-3 text-[15px] font-semibold text-[#F3F4EF] backdrop-blur-xs transition-colors duration-150 hover:border-[#F3F4EF] hover:bg-[#18261D]/80 whitespace-nowrap"
                  >
                    <span>See Our Work</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <p className="text-[15px] font-medium text-[#E0E7E2]">
                    Serving {BUSINESS.serviceArea}
                    <span className="mx-2 text-[#B8862B]" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={BUSINESS.phoneHref}
                      className="underline decoration-[#F3F4EF]/45 underline-offset-4 transition-colors hover:text-[#E8B858]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </p>
                </motion.div>
              </div>

              {/* Lower Right: Dark Translucent Quote Form Breaking Past Bottom Edge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.34,
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-5 lg:translate-y-16"
              >
                <QuoteForm
                  preselectedService={selectedServiceForForm}
                  variant="hero"
                  formId="hero-quote-form"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE ELEMENT: Interactive House Cutaway (Deep Pine Charcoal Band receiving the hero overlap) */}
      <section
        aria-label="Interactive roof and house system cutaway"
        className="bg-[#18261D] text-[#F3F4EF] lg:pt-12"
      >
        <HouseCutawaySignature onSelectServiceForQuote={onSelectServiceForQuote} />
      </section>

      {/* SECTION 2: SERVICES (Off-white #F3F4EF, alternating side and image size per service) */}
      <section
        id="services"
        className="bg-[#F3F4EF] py-20 text-[#18261D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#18261D]/12 pb-8 md:flex-row md:items-end">
            <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[48px]">
              Roofing Services We Handle
            </h2>
            <button
              type="button"
              onClick={() => onNavigatePage('services')}
              className="inline-flex items-center gap-2 self-start rounded-[7px] border border-[#18261D]/25 bg-transparent px-5 py-2.5 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] hover:bg-[#18261D] hover:text-[#F3F4EF] whitespace-nowrap md:self-auto"
            >
              <span>All Services Details</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Service 1: Repairs — Left Edge-Bleed Large Horizontal Photo (7/5 asymmetric split) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SampleImage
              src={repairService.image}
              alt={repairService.imageAlt}
              className="aspect-[16/10] w-full lg:rounded-r-[8px]"
            />
          </div>
          <div className="px-5 sm:px-8 lg:col-span-5 lg:pr-10 lg:pl-0 xl:pr-16">
            <h3 className="font-display text-[34px] font-semibold leading-none tracking-tight sm:text-[40px]">
              {repairService.title}
            </h3>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
              {repairService.oneLine}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectServiceForQuote('repairs')}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
              >
                <span>Get a quote for this</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Service 2: Installations — Offset Right Tall Portrait Photo (5/6 contained offset split) */}
        <div className="mx-auto mt-20 max-w-[1200px] px-5 sm:px-8 lg:mt-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-5 lg:col-start-2">
              <h3 className="font-display text-[34px] font-semibold leading-none tracking-tight sm:text-[40px]">
                {installService.title}
              </h3>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
                {installService.oneLine}
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote('installations')}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                >
                  <span>Get a quote for this</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
              <SampleImage
                src={installService.image}
                alt={installService.imageAlt}
                className="aspect-[3/4] max-h-[540px] w-full rounded-[8px]"
              />
            </div>
          </div>
        </div>

        {/* Service 3: Maintenance — Full-Width Edge-to-Edge Banner with Inset Content Panel */}
        <div className="mt-20 lg:mt-24">
          <div className="relative mx-auto max-w-[1440px]">
            <SampleImage
              src={maintService.image}
              alt={maintService.imageAlt}
              className="aspect-[16/9] max-h-[460px] w-full"
              notePosition="top-right"
            />
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
              <div className="relative z-10 -mt-12 rounded-[8px] border border-[#18261D]/12 bg-[#FFFFFF] p-6 sm:-mt-20 sm:max-w-[580px] sm:p-8">
                <h3 className="font-display text-[34px] font-semibold leading-none tracking-tight sm:text-[40px]">
                  {maintService.title}
                </h3>
                <p className="mt-3.5 max-w-[50ch] text-[17px] leading-relaxed text-[#46574C] md:text-[18px]">
                  {maintService.oneLine}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote('maintenance')}
                    className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                  >
                    <span>Get a quote for this</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('services')}
                    className="text-[15px] font-semibold text-[#18261D] underline decoration-[#18261D]/35 underline-offset-4 transition-colors hover:text-[#8C631B]"
                  >
                    Compare all services
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR WORK (Soft sage-stone #E5E7DE, Asymmetric Bento Gallery, titled honestly as what the business can do) */}
      <section
        id="our-work"
        className="border-t border-[#18261D]/10 bg-[#E5E7DE] py-20 text-[#18261D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[48px]">
                Roofing Work S &amp; S Roofing Can Handle
              </h2>
              <p className="mt-3 max-w-[58ch] text-[17px] leading-relaxed text-[#46574C]">
                Sample project types showing the residential and commercial
                roofing scopes our crew takes on across San Antonio.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigatePage('portfolio')}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#18261D] px-5 py-3 text-[15px] font-semibold text-[#F3F4EF] transition-colors hover:bg-[#24382B] whitespace-nowrap"
              >
                <span>Explore Full Portfolio Page</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Asymmetric 2-column gallery: 1 tall feature on left, 2 stacked on right */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary Feature Capability Card */}
            <article className="flex flex-col overflow-hidden rounded-[8px] border border-[#18261D]/12 bg-[#F3F4EF] lg:col-span-7">
              <SampleImage
                src={featuredWork[1].image}
                alt={featuredWork[1].imageAlt}
                className="aspect-[16/11] w-full flex-1"
              />
              <div className="p-6 sm:p-7">
                <p className="text-[13px] font-medium text-[#5A6B60]">
                  {featuredWork[1].category}
                  <span aria-hidden="true"> · </span>
                  {featuredWork[1].scope}
                </p>
                <h3 className="mt-2 font-display text-[30px] font-semibold leading-tight text-[#18261D]">
                  {featuredWork[1].title}
                </h3>
                <p className="mt-2.5 max-w-[54ch] text-[16px] leading-relaxed text-[#46574C]">
                  {featuredWork[1].summary}
                </p>
              </div>
            </article>

            {/* Two Stacked Secondary Capability Cards */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {[WORK_CAPABILITIES[3], WORK_CAPABILITIES[2]].map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-[8px] border border-[#18261D]/12 bg-[#F3F4EF]"
                >
                  <SampleImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="aspect-[16/9] w-full"
                  />
                  <div className="p-5 sm:p-6">
                    <p className="text-[13px] font-medium text-[#5A6B60]">
                      {item.category}
                      <span aria-hidden="true"> · </span>
                      {item.scope}
                    </p>
                    <h3 className="mt-1.5 font-display text-[26px] font-semibold leading-tight text-[#18261D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#46574C]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR PROCESS (Deep pine-slate band #203026, 4-column horizontal step rail without 01/02/03 numbering) */}
      <section className="bg-[#203026] py-20 text-[#F3F4EF] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-[58ch]">
            <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[46px]">
              From First Call to Finished Roof
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#C7D0C9]">
              Straightforward scheduling and clear job-site standards so you know
              what happens before a ladder goes up.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F3F4EF]/16 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B8862B]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wider text-[#E8B858] uppercase">
                    Stage {index + 1}
                  </span>
                </div>
                <h3 className="font-display text-[26px] font-semibold leading-tight text-[#F3F4EF]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-relaxed text-[#C7D0C9]">
                  {step.customerExpectation}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 5: REVIEWS (Light canvas #F3F4EF, offset 2-column split with Google reviews link + honest placeholder card) */}
      <section
        id="reviews"
        className="bg-[#F3F4EF] py-20 text-[#18261D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[46px]">
                Customer Reviews
              </h2>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[#46574C]">
                Check our live Google profile for verified feedback from San
                Antonio property owners, or visit our Reviews page.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                >
                  <span>View Google Reviews</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigatePage('reviews')}
                  className="inline-flex items-center gap-2 rounded-[7px] border border-[#18261D]/25 px-5 py-3 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] hover:bg-[#18261D] hover:text-[#F3F4EF] whitespace-nowrap"
                >
                  <span>Reviews Page</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="rounded-[8px] border border-dashed border-[#18261D]/28 bg-[#FFFFFF] px-7 py-12 text-center sm:px-10 sm:py-16">
                <p className="font-display text-[26px] font-semibold text-[#18261D]">
                  {BUSINESS.reviewsPlaceholder}
                </p>
                <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-relaxed text-[#55665B]">
                  Verified homeowner and commercial reviews will be placed here
                  directly from S &amp; S Roofing customers once confirmed with
                  the owner.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY US (Muted sage-sand #E6E8E0, left summary + license confirmation, right hairline-divided list + button -> Reviews page) */}
      <section
        id="why-us"
        className="border-t border-[#18261D]/10 bg-[#E6E8E0] py-20 text-[#18261D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[48px]">
                Why Homeowners Call S &amp; S Roofing
              </h2>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[#46574C]">
                Direct communication from our San Antonio shop on Calistoga St
                and clear written scopes before work begins.
              </p>

              <div className="mt-7 rounded-[8px] border border-[#18261D]/15 bg-[#F3F4EF] p-5">
                <h3 className="font-display text-[22px] font-semibold text-[#18261D]">
                  Credentials &amp; Coverage
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#46574C]">
                  {BUSINESS.licensePlaceholder}
                </p>
                <p className="mt-2 text-[14px] text-[#55665B]">
                  Experience: {BUSINESS.yearsPlaceholder}
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigatePage('reviews')}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#18261D] px-5 py-3 text-[15px] font-semibold text-[#F3F4EF] transition-colors hover:bg-[#24382B] whitespace-nowrap"
                >
                  <span>Read Reviews &amp; Feedback</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#18261D]/14 border-t border-b border-[#18261D]/14">
                <div className="py-6">
                  <h3 className="font-display text-[26px] font-semibold text-[#18261D]">
                    Business Differentiators
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[17px] leading-relaxed text-[#46574C]">
                    {BUSINESS.differentiatorPlaceholder}
                  </p>
                </div>

                <div className="py-6">
                  <h3 className="font-display text-[26px] font-semibold text-[#18261D]">
                    Roof-to-Attic Problem Tracing
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[17px] leading-relaxed text-[#46574C]">
                    Instead of patching over surface stains, we inspect flashing
                    seams, valleys, decking, and ventilation pathways so quotes
                    reflect the real condition of your roof.
                  </p>
                </div>

                <div className="py-6">
                  <h3 className="font-display text-[26px] font-semibold text-[#18261D]">
                    Local San Antonio Scheduling
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[17px] leading-relaxed text-[#46574C]">
                    Based at 5306 Calistoga St in San Antonio, open Monday to
                    Friday from 8:00 AM to 5:00 PM for inspections, repairs, and
                    planned replacements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SERVICE AREA (Light #F3F4EF, right-bleeding embedded San Antonio area map) */}
      <section className="bg-[#F3F4EF] py-20 text-[#18261D] md:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="px-5 sm:px-8 lg:col-span-5 lg:pl-12 xl:pl-24">
            <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[46px]">
              San Antonio Service Area
            </h2>
            <p className="mt-3.5 max-w-[46ch] text-[17px] leading-relaxed text-[#46574C]">
              Serving residential and commercial properties across San Antonio
              and nearby communities. {BUSINESS.serviceAreaPlaceholder}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#18261D]/12 pt-6 text-[16px] text-[#18261D] sm:grid-cols-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#B8862B]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="inline-flex items-center gap-2 rounded-[7px] border border-[#18261D]/25 px-5 py-2.5 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] hover:bg-[#18261D] hover:text-[#F3F4EF] whitespace-nowrap"
              >
                <span>Check Your Address</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="px-5 sm:px-8 lg:col-span-7 lg:px-0">
            <div className="h-[360px] w-full overflow-hidden rounded-[8px] border border-[#18261D]/15 bg-[#E6E8E0] lg:h-[440px] lg:rounded-r-none">
              <iframe
                title="S & S Roofing San Antonio Service Area Map"
                src={BUSINESS.serviceAreaMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT (Warm bone #E4E7DF, practical two-column operations card + pinned address Google Map) */}
      <section
        id="contact"
        className="border-t border-[#18261D]/10 bg-[#E4E7DF] py-20 text-[#18261D] md:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="font-display text-[38px] font-bold leading-[1.02] tracking-tight sm:text-[48px]">
                  Talk to S &amp; S Roofing Directly
                </h2>
                <p className="mt-3.5 max-w-[50ch] text-[17px] leading-relaxed text-[#46574C]">
                  Call our San Antonio line, send a message on WhatsApp, or use
                  our full quote page to request an on-site roof inspection.
                </p>

                {/* Primary Direct Actions */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>

                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[7px] border border-[#18261D]/30 bg-[#F3F4EF] px-5 py-3 text-[15px] font-semibold text-[#18261D] transition-colors hover:border-[#18261D] whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigatePage('contact')}
                    className="inline-flex items-center gap-2 rounded-[7px] bg-[#18261D] px-5 py-3 text-[15px] font-semibold text-[#F3F4EF] transition-colors hover:bg-[#24382B] whitespace-nowrap"
                  >
                    <span>Open Contact Form</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2.5 text-xs text-[#55665B]">
                  WhatsApp link {BUSINESS.whatsappNote} · {BUSINESS.replyPromise}
                </p>
              </div>

              {/* Address & Hours */}
              <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#18261D]/14 pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-[22px] font-semibold text-[#18261D]">
                    Shop Address
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#46574C]">
                    {BUSINESS.address}
                  </p>
                  <p className="mt-1.5 text-[15px] text-[#46574C]">
                    Email: {BUSINESS.email}
                  </p>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#18261D] underline decoration-[#B8862B] underline-offset-4 hover:text-[#8C631B]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-display text-[22px] font-semibold text-[#18261D]">
                    <Clock className="h-4 w-4 text-[#B8862B]" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </h3>
                  <dl className="mt-2 space-y-1 text-[14px] text-[#46574C] tabular-nums">
                    {BUSINESS.hours.map((row) => (
                      <div key={row.day} className="flex justify-between gap-4">
                        <dt className="font-medium text-[#18261D]">{row.day}</dt>
                        <dd>{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Embedded Google Map pinned to 5306 Calistoga St */}
            <div className="lg:col-span-6">
              <div className="h-[360px] w-full overflow-hidden rounded-[8px] border border-[#18261D]/15 bg-[#F3F4EF] lg:h-full lg:min-h-[420px]">
                <iframe
                  title="S & S Roofing Office Location on Google Maps"
                  src={BUSINESS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA (Deep Pine #18261D full-width closing bar) */}
      <section className="bg-[#18261D] py-16 text-[#F3F4EF] md:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[44px] font-bold leading-none tracking-tight sm:text-[56px]">
              Get your free quote
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-[17px] text-[#C7D0C9]">
              Tell us what your roof needs in San Antonio and we will follow up
              with a clear plan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-6 py-3.5 text-[16px] font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

import { BUSINESS } from '../data/siteData';

export function TermsPage() {
  return (
    <main className="pt-[62px] md:pt-[72px]">
      <section className="border-b border-[#18261D]/12 bg-[#E6E8E0] py-14 text-[#18261D] md:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.98] tracking-tight sm:text-[58px]">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-[16px] font-medium text-[#46574C]">
            Effective December 2026
          </p>
        </div>
      </section>

      <section className="bg-[#F3F4EF] py-14 text-[#18261D] md:py-20">
        <div className="mx-auto max-w-[900px] space-y-8 px-5 sm:px-8 text-[17px] leading-relaxed text-[#46574C]">
          <div className="max-w-[68ch]">
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              1. Use of This Website
            </h2>
            <p className="mt-2.5">
              This website provides general information about roofing services
              offered by {BUSINESS.name} in San Antonio, Texas, and allows
              property owners and managers to request a quote. By using this
              site, you agree to provide accurate contact and property details
              when submitting a quote request.
            </p>
          </div>

          <div className="max-w-[68ch]">
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              2. Estimates and Written Agreements
            </h2>
            <p className="mt-2.5">
              Submitting the online quote form requests an evaluation and does
              not create a binding construction contract or guaranteed project
              price. All final roofing scopes, material specifications,
              schedules, and pricing are confirmed in writing after an on-site
              inspection of the property.
            </p>
          </div>

          <div className="max-w-[68ch]">
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              3. Sample Imagery and Informational Content
            </h2>
            <p className="mt-2.5">
              Images marked &quot;Sample image&quot; illustrate general roofing
              materials, assemblies, and service categories offered by{' '}
              {BUSINESS.name}. Actual roof materials, colors, and site
              conditions vary by property and manufacturer availability.
            </p>
          </div>

          <div className="max-w-[68ch]">
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              4. External Links
            </h2>
            <p className="mt-2.5">
              This website includes links to external platforms such as Google
              Maps and WhatsApp for visitor convenience. {BUSINESS.name} is not
              responsible for the availability, policies, or content of
              third-party platforms.
            </p>
          </div>

          <div className="max-w-[68ch]">
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              5. Limitation of Liability
            </h2>
            <p className="mt-2.5">
              Website content is provided for informational purposes only and is
              not a substitute for an on-site roofing inspection. To the fullest
              extent permitted by Texas law, {BUSINESS.name} is not liable for
              indirect or incidental damages arising from use of this website.
            </p>
          </div>

          <div className="max-w-[68ch] border-t border-[#18261D]/14 pt-6 text-[16px]">
            <p className="font-semibold text-[#18261D]">Business Information</p>
            <p className="mt-1.5">
              {BUSINESS.name} · {BUSINESS.address} · Phone:{' '}
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-[#18261D] underline decoration-[#B8862B] underline-offset-4"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              · Email: {BUSINESS.email}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

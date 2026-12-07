import { BUSINESS } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <main className="pt-[62px] md:pt-[72px]">
      <section className="border-b border-[#18261D]/12 bg-[#E6E8E0] py-14 text-[#18261D] md:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h1 className="font-display text-[44px] font-bold leading-[0.98] tracking-tight sm:text-[58px]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-[16px] font-medium text-[#46574C]">
            Last updated: December 2026.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F4EF] py-14 text-[#18261D] md:py-20">
        <div className="mx-auto max-w-[900px] space-y-10 px-5 sm:px-8">
          <p className="max-w-[68ch] text-[17px] leading-relaxed text-[#46574C]">
            This Privacy Policy explains how {BUSINESS.name} handles information
            submitted through this website when you request a roofing estimate
            or contact our San Antonio office.
          </p>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Information We Collect
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                Contact details you enter in our quote form, including your
                name, phone number, and email address.
              </li>
              <li>
                Property and project details you provide, including your service
                address or area, service type, desired timeline, and optional
                project notes.
              </li>
              <li>
                Basic technical information automatically processed by web
                browsers (such as browser type, device screen size, and
                referring page) required to load website pages and embedded maps
                properly.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Purpose of Using Your Information
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                Responding to your request for a roofing inspection, repair
                quote, installation estimate, or maintenance appointment.
              </li>
              <li>
                Communicating with you by phone, email, or WhatsApp regarding
                scheduling, written scopes, and follow-up questions.
              </li>
              <li>
                Maintaining accurate business records for customer inquiries and
                completed roofing services.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Data Retention
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                Quote request details are kept only as long as reasonably needed
                to answer your inquiry, complete scheduled work, or meet
                applicable accounting and warranty record obligations.
              </li>
              <li>
                You may request deletion of your contact inquiry records at any
                time by contacting us directly.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Third-Party Services
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                We do not sell or rent your personal contact details to data
                brokers or unrelated marketing lists.
              </li>
              <li>
                This website embeds Google Maps and provides outbound links to
                Google Reviews and WhatsApp. Interacting with those external
                services is governed by their respective privacy policies.
              </li>
              <li>
                If digital advertising or website analytics tools are enabled in
                the future, they will only be used to measure website visits and
                quote inquiries in compliance with applicable advertising
                policies.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Security Practices
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                Website connections use encrypted HTTPS transport to help
                protect information entered into forms while in transit.
              </li>
              <li>
                Access to customer inquiry details is limited to authorized
                personnel at {BUSINESS.name} handling estimates and scheduling.
              </li>
              <li>
                No online transmission method is completely risk-free, so please
                do not submit sensitive financial or identification numbers
                through general contact forms.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[30px] font-semibold text-[#18261D]">
              Your Privacy Rights
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#46574C] max-w-[68ch]">
              <li>
                You have the right to ask what contact information we hold from
                your inquiry.
              </li>
              <li>
                You may request correction of inaccurate contact details or
                deletion of your inquiry information.
              </li>
              <li>
                You may opt out of follow-up communications at any time by
                letting us know over phone or email.
              </li>
            </ul>
          </div>

          <div className="border-t border-[#18261D]/14 pt-6 text-[16px] text-[#46574C]">
            <p className="font-semibold text-[#18261D]">
              Privacy Questions &amp; Contact
            </p>
            <p className="mt-1.5">
              {BUSINESS.name}, {BUSINESS.address} · Phone:{' '}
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

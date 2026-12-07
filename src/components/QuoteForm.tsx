import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/siteData';

interface QuoteFormProps {
  preselectedService?: string;
  variant?: 'hero' | 'page';
  formId?: string;
}

interface FormValues {
  serviceType: string;
  timeline: string;
  address: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.formValue),
  'Roof Inspection / Not Sure Yet',
];

const TIMELINE_OPTIONS = [
  'Urgent',
  'This week',
  'This month',
  'Planning',
];

export function QuoteForm({
  preselectedService,
  variant = 'hero',
  formId = 'quote-form',
}: QuoteFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [values, setValues] = useState<FormValues>({
    serviceType: preselectedService || 'Roof Repairs',
    timeline: 'This week',
    address: '',
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, serviceType: preselectedService }));
      if (submitted) {
        setSubmitted(false);
        setStep(1);
      }
    }
  }, [preselectedService]);

  const isDark = variant === 'hero';

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.serviceType.trim()) {
      nextErrors.serviceType = 'Select a service type.';
    }
    if (!values.timeline.trim()) {
      nextErrors.timeline = 'Select a preferred timeline.';
    }
    if (values.address.trim().length < 3) {
      nextErrors.address = 'Enter your street address, neighborhood, or ZIP code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateStep1()) setStep(2);
      return;
    }
    if (step === 2) {
      if (validateStep2()) setStep(3);
      return;
    }
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    setSubmitted(true);
  };

  const containerClass = isDark
    ? 'rounded-[8px] border border-[#F3F4EF]/25 bg-[#16231B]/90 p-6 sm:p-7 text-[#F3F4EF] shadow-2xl backdrop-blur-xl'
    : 'rounded-[8px] border border-[#18261D]/15 bg-[#FFFFFF] p-6 sm:p-8 text-[#18261D]';

  const labelClass = isDark
    ? 'block text-[13px] font-medium text-[#E5EBE7] mb-1.5'
    : 'block text-[13px] font-semibold text-[#18261D] mb-1.5';

  const inputClass = isDark
    ? 'w-full rounded-[6px] border border-[#F3F4EF]/35 bg-[#101A14]/75 px-3.5 py-2.5 text-[15px] text-[#F3F4EF] placeholder-[#9DAE9F] transition-colors focus:border-[#B8862B] focus:outline-none focus:ring-1 focus:ring-[#B8862B]'
    : 'w-full rounded-[6px] border border-[#18261D]/25 bg-[#F8F9F5] px-3.5 py-2.5 text-[15px] text-[#18261D] placeholder-[#68796E] transition-colors focus:border-[#B8862B] focus:outline-none focus:ring-1 focus:ring-[#B8862B]';

  const errorTextClass = isDark
    ? 'mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F5C068]'
    : 'mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9A3412]';

  if (submitted) {
    return (
      <div id={formId} className={containerClass} role="status" aria-live="polite">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`mt-0.5 h-6 w-6 shrink-0 ${
              isDark ? 'text-[#E8B858]' : 'text-[#2D6A4F]'
            }`}
            aria-hidden="true"
          />
          <div>
            <h3 className="font-display text-[28px] font-semibold leading-tight">
              Quote Request Received
            </h3>
            <p
              className={`mt-2 text-[15px] leading-relaxed ${
                isDark ? 'text-[#D7E0DA]' : 'text-[#46574C]'
              }`}
            >
              Thank you, {values.name}. Your request for{' '}
              <strong className={isDark ? 'text-[#F3F4EF]' : 'text-[#18261D]'}>
                {values.serviceType}
              </strong>{' '}
              in {values.address} ({values.timeline.toLowerCase()}) has been logged.
            </p>
            <p
              className={`mt-2 text-[13px] ${
                isDark ? 'text-[#C2CEC6]' : 'text-[#46574C]'
              }`}
            >
              {BUSINESS.replyPromise}
            </p>
          </div>
        </div>

        <div
          className={`mt-5 flex flex-wrap items-center gap-3 border-t pt-5 ${
            isDark ? 'border-[#F3F4EF]/15' : 'border-[#18261D]/12'
          }`}
        >
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-[7px] bg-[#B8862B] px-4 py-2.5 text-sm font-semibold text-[#111C15] transition-colors hover:bg-[#C99636] whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setValues({
                serviceType: preselectedService || 'Roof Repairs',
                timeline: 'This week',
                address: '',
                name: '',
                phone: '',
                email: '',
                message: '',
              });
            }}
            className={`rounded-[7px] border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              isDark
                ? 'border-[#F3F4EF]/30 text-[#F3F4EF] hover:border-[#F3F4EF]/60'
                : 'border-[#18261D]/25 text-[#18261D] hover:border-[#18261D]/50'
            }`}
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id={formId} className={containerClass}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[30px] font-semibold leading-none tracking-tight sm:text-[32px]">
          Get a free quote
        </h2>
        <span
          className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
            isDark ? 'text-[#E8B858]' : 'text-[#8C631B]'
          }`}
        >
          Step {step} of 3
        </span>
      </div>

      {/* Progress indicator */}
      <div
        className="mt-3.5 grid grid-cols-3 gap-1.5"
        aria-label={`Form progress: step ${step} of 3`}
      >
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-[2px] transition-colors duration-200 ${
              idx <= step
                ? 'bg-[#B8862B]'
                : isDark
                  ? 'bg-[#F3F4EF]/20'
                  : 'bg-[#18261D]/12'
            }`}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label htmlFor={`${formId}-service`} className={labelClass}>
                Service type
              </label>
              <select
                id={`${formId}-service`}
                value={values.serviceType}
                onChange={(e) => updateField('serviceType', e.target.value)}
                className={inputClass}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#18261D] text-[#F3F4EF]"
                  >
                    {option}
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.serviceType}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${formId}-timeline`} className={labelClass}>
                Timeline
              </label>
              <select
                id={`${formId}-timeline`}
                value={values.timeline}
                onChange={(e) => updateField('timeline', e.target.value)}
                className={inputClass}
              >
                {TIMELINE_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#18261D] text-[#F3F4EF]"
                  >
                    {option}
                  </option>
                ))}
              </select>
              {errors.timeline && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.timeline}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${formId}-address`} className={labelClass}>
                Address or area
              </label>
              <input
                id={`${formId}-address`}
                type="text"
                autoComplete="street-address"
                placeholder="Street address or San Antonio area"
                value={values.address}
                onChange={(e) => updateField('address', e.target.value)}
                className={inputClass}
              />
              {errors.address && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label htmlFor={`${formId}-name`} className={labelClass}>
                Your name
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                className={inputClass}
              />
              {errors.name && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${formId}-phone`} className={labelClass}>
                Phone number
              </label>
              <input
                id={`${formId}-phone`}
                type="tel"
                autoComplete="tel"
                placeholder="(210) 555-0199"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className={inputClass}
              />
              {errors.phone && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${formId}-email`} className={labelClass}>
                Email address
              </label>
              <input
                id={`${formId}-email`}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={inputClass}
              />
              {errors.email && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div
              className={`rounded-[6px] border px-3.5 py-2.5 text-xs leading-relaxed ${
                isDark
                  ? 'border-[#F3F4EF]/18 bg-[#101A14]/60 text-[#D4DDD6]'
                  : 'border-[#18261D]/12 bg-[#F3F4EF] text-[#46574C]'
              }`}
            >
              <span className="font-semibold">{values.serviceType}</span>
              <span aria-hidden="true"> · </span>
              <span>{values.timeline}</span>
              <span aria-hidden="true"> · </span>
              <span>{values.address}</span>
            </div>

            <div>
              <label htmlFor={`${formId}-message`} className={labelClass}>
                Project notes (optional)
              </label>
              <textarea
                id={`${formId}-message`}
                rows={3}
                placeholder="Describe any leak location, roof material, or access notes"
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* Action Row */}
        <div className="mt-5 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className={`inline-flex items-center gap-1.5 rounded-[7px] border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                isDark
                  ? 'border-[#F3F4EF]/30 text-[#F3F4EF] hover:border-[#F3F4EF]/60'
                  : 'border-[#18261D]/25 text-[#18261D] hover:border-[#18261D]/55'
              }`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors duration-200 hover:bg-[#C99636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8862B] whitespace-nowrap"
            >
              <span>{step === 1 ? 'Continue to contact info' : 'Continue to final step'}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-[7px] bg-[#B8862B] px-5 py-3 text-[15px] font-semibold text-[#111C15] transition-colors duration-200 hover:bg-[#C99636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8862B] whitespace-nowrap"
            >
              <span>Request Free Quote</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>

        <p
          className={`mt-3.5 text-[12px] leading-snug ${
            isDark ? 'text-[#B9C5BC]' : 'text-[#55665B]'
          }`}
        >
          {BUSINESS.replyPromise}
        </p>
      </form>
    </div>
  );
}

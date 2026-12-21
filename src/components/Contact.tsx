import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BUDGET_OPTIONS, SERVICES, SITE } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface ContactProps {
  preselectedService: string;
  prefillNote: string;
}

interface SubmissionReceipt {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  receivedAt: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ preselectedService, prefillNote }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setReceipt(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillNote) {
      setMessage(prefillNote);
      setReceipt(null);
    }
  }, [prefillNote]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) {
      next.service = 'Please select a service.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share at least 15 characters about your project.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          service,
          budget,
          message: message.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.id) {
        setServerError(
          payload.error ??
            'Could not save your inquiry right now. Please try again or reach us via WhatsApp or email.'
        );
        return;
      }

      setReceipt({
        id: payload.id,
        name: name.trim(),
        email: email.trim(),
        service,
        budget,
        message: message.trim(),
        receivedAt: payload.receivedAt ?? new Date().toISOString(),
      });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setErrors({});
    } catch {
      setServerError(
        'Network error while submitting your inquiry. Please check your connection or use WhatsApp/email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappPrefill
  )}`;

  const receiptMailto = receipt
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(
        `[${receipt.id}] Project Inquiry: ${receipt.service}`
      )}&body=${encodeURIComponent(
        `Name: ${receipt.name}\nEmail: ${receipt.email}\nService: ${receipt.service}\nBudget: ${receipt.budget}\n\n${receipt.message}`
      )}`
    : `mailto:${SITE.email}`;

  const inputBase =
    'w-full rounded-xl bg-white/[0.03] border border-white/[0.11] px-4 py-3 text-sm sm:text-[15px] text-white placeholder:text-[#6F768C] transition-colors focus:outline-none focus:border-[#60A5FA] focus:bg-white/[0.05]';

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080D] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[560px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#A78BFA] mb-4">Contact Us</p>
            <h2 className="font-display text-[clamp(1.95rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              Ready to plan your next digital flagship?
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#B4B9C9] max-w-[46ch]">
              Send us a brief through the form and receive a direct senior response within
              48 business hours, or connect immediately via WhatsApp or email.
            </p>

            {/* Primary direct WhatsApp CTA */}
            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white bg-[#143025] border border-[#22C55E]/35 hover:bg-[#194030] hover:border-[#22C55E]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-[#86EFAC]" />
              </a>
            </div>

            {/* Structured contact metadata */}
            <div className="mt-10 pt-8 border-t border-white/[0.08] space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-xs text-[#949CB4]">Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-0.5 block font-medium text-white hover:text-[#93C5FD] transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-xs text-[#949CB4]">Studio Presence</p>
                  <p className="mt-0.5 font-medium text-white">{SITE.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-xs text-[#949CB4]">Working Hours</p>
                  <p className="mt-0.5 font-medium text-white">{SITE.hours}</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-9 pt-7 border-t border-white/[0.08]">
              <p className="text-xs text-[#949CB4] mb-3">Follow {SITE.brandName}</p>
              <div className="flex flex-wrap items-center gap-5">
                {SITE.social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#C6CBD9] hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Form Card Column */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="rounded-2xl p-6 sm:p-9 lg:p-10 glass-surface">
              {receipt ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/35 mb-5">
                    <CheckCircle2 className="w-6 h-6 text-[#4ADE80]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Inquiry received by {SITE.brandName}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#B4B9C9]">
                    Thank you, <span className="text-white font-medium">{receipt.name}</span>.
                    Your project brief has been saved with reference{' '}
                    <span className="font-mono text-[#93C5FD]">{receipt.id}</span>. Our team
                    will reply to <span className="text-white">{receipt.email}</span> within 48
                    business hours.
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#949CB4]">Selected Service</p>
                      <p className="mt-1 text-white font-medium">{receipt.service}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#949CB4]">Estimated Budget</p>
                      <p className="mt-1 text-white font-medium tabular-nums">
                        {receipt.budget}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={receiptMailto}
                      className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white gradient-btn whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send copy via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from real users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#C6CBD9] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-err' : undefined}
                        className={inputBase}
                      />
                      {errors.name && (
                        <p id="contact-name-err" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#C6CBD9] mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-err' : undefined}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p id="contact-email-err" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-[#C6CBD9] mb-2"
                      >
                        Company (optional)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Studio or organization"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[#C6CBD9] mb-2"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${inputBase} bg-[#0F121D]`}
                      >
                        {SERVICES.map((item) => (
                          <option
                            key={item.id}
                            value={item.title}
                            className="bg-[#0B0D14] text-white"
                          >
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-medium text-[#C6CBD9] mb-2"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={`${inputBase} bg-[#0F121D]`}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#0B0D14] text-white"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#C6CBD9] mb-2"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((p) => ({ ...p, message: undefined }));
                        }
                      }}
                      placeholder="Tell us about your goals, timeline, and any reference links..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-msg-err' : undefined}
                      className={`${inputBase} resize-y min-h-[128px]`}
                    />
                    {errors.message && (
                      <p id="contact-msg-err" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white gradient-btn disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Project Inquiry</span>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[#949CB4]">
                      Validated server-side · Replies within 48h
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { CONTACT_INTRO, PERSONAL_INFO } from '../data/portfolioData';
import { submitContactMessage } from '../services/contactService';
import {
  buildMailtoHref,
  formatMessageDate,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/validation';

interface SubmittedRecord extends ContactFormValues {
  submittedAt: string;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastSubmittedSignatureRef = useRef<string | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    if (submitError) {
      setSubmitError(null);
    }

    if (errors[field]) {
      const nextErrors = validateContactForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSubmittedRecord(null);
      return;
    }

    const trimmedValues: ContactFormValues = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const signature = JSON.stringify(trimmedValues);
    if (lastSubmittedSignatureRef.current === signature) {
      setSubmitError('This exact message was already submitted. Please edit your message before sending again.');
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const { submittedAt } = await submitContactMessage(trimmedValues);
      lastSubmittedSignatureRef.current = signature;
      setSubmittedRecord({
        ...trimmedValues,
        submittedAt,
      });
      setValues(INITIAL_VALUES);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to send message. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitError(null);
    setSubmittedRecord(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">06. Contact</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
              Let&apos;s connect and build something useful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
              {CONTACT_INTRO}
            </p>

            <div className="mt-8 divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
              <div className="py-4">
                <p className="text-xs text-zinc-500">Name</p>
                <p className="mt-1 text-sm font-medium text-zinc-950">
                  {PERSONAL_INFO.fullName}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 hover:text-[#1E3A8A] break-all"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <p className="text-xs text-zinc-500">GitHub</p>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-zinc-950 hover:text-[#1E3A8A]"
                >
                  <span>{PERSONAL_INFO.githubHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" className="py-4">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-zinc-950">
                      Message sent successfully
                    </h3>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Thank you, {submittedRecord.fullName}. Your message has been saved and{' '}
                    <span className="font-medium text-zinc-900">{PERSONAL_INFO.fullName}</span> will
                    reply to <span className="font-medium text-zinc-900">{submittedRecord.email}</span>.
                  </p>

                  <div className="mt-5 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-2.5 mb-3">
                      <span className="text-zinc-500">Submitted</span>
                      <span className="font-mono text-zinc-700">
                        {formatMessageDate(submittedRecord.submittedAt)}
                      </span>
                    </div>
                    <p className="text-zinc-500">Subject</p>
                    <p className="mt-0.5 font-medium text-zinc-900">{submittedRecord.subject}</p>
                    <p className="mt-3 text-zinc-500">Message</p>
                    <p className="mt-0.5 whitespace-pre-wrap leading-relaxed text-zinc-700">
                      {submittedRecord.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap hover:bg-[#1E3A8A] cursor-pointer"
                    >
                      Send Another Message
                    </button>

                    <a
                      href={buildMailtoHref(PERSONAL_INFO.email, submittedRecord)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 whitespace-nowrap hover:bg-zinc-50"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Also Open in Email Client</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-xs font-medium text-zinc-800"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-zinc-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="contact-full-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-800"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-zinc-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]/15'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-800"
                    >
                      Subject <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={values.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Project inquiry, collaboration, or question"
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 ${
                        errors.subject
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-zinc-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]/15'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-800"
                    >
                      Message <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share your message, project details, or inquiry..."
                      className={`mt-1.5 block w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-zinc-300 focus:border-[#1E3A8A] focus:ring-[#1E3A8A]/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                    <p className="text-xs text-zinc-500">
                      Messages are stored securely and delivered directly to{' '}
                      <span className="font-medium text-zinc-700">{PERSONAL_INFO.email}</span>.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { profile } from '@/data/profile';

const INQUIRY_TYPES = [
  'Recruiter / Hardware Role',
  'EV R&D Collaboration',
  'Project Inquiry',
  'General Inquiry',
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

interface FormValues {
  fullName: string;
  email: string;
  subject: InquiryType;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 15;

function validateContactForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject) {
    errors.subject = 'Please select an inquiry type.';
  }

  if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please include at least ${MIN_MESSAGE_LENGTH} characters describing your inquiry.`;
  }

  return errors;
}

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: 'Recruiter / Hardware Role',
    message: '',
  });
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    fullName: false,
    email: false,
    subject: false,
    message: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submittedValues, setSubmittedValues] = useState<FormValues | null>(null);

  const trimmedMessageLength = values.message.trim().length;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.links.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (submittedValues) {
      setSubmittedValues(null);
    }
    if (hasSubmitted || touched[field]) {
      const nextValidation = validateContactForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextValidation[field] }));
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    if (!hasSubmitted && values[field].trim().length === 0) {
      return;
    }
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextValidation = validateContactForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextValidation[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedValues({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      subject: values.subject,
      message: values.message.trim(),
    });
  };

  const mailtoHref = useMemo(() => {
    if (!submittedValues) return `mailto:${profile.links.email}`;
    const subjectLine = `[Portfolio: ${submittedValues.subject}] from ${submittedValues.fullName}`;
    const bodyLines = [
      `Name: ${submittedValues.fullName}`,
      `Email: ${submittedValues.email}`,
      `Inquiry Type: ${submittedValues.subject}`,
      '',
      'Message:',
      submittedValues.message,
    ].join('\n');

    return `mailto:${profile.links.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyLines)}`;
  }, [submittedValues]);

  const handleReset = () => {
    setValues({
      fullName: '',
      email: '',
      subject: 'Recruiter / Hardware Role',
      message: '',
    });
    setTouched({
      fullName: false,
      email: false,
      subject: false,
      message: false,
    });
    setErrors({});
    setHasSubmitted(false);
    setSubmittedValues(null);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-800/70 bg-[#0B0F17] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-pcb-dots opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="DIRECT COMMUNICATION"
          title="Contact & Opportunities"
          subtitle="Available for Hardware Engineering, EV R&D, Embedded Systems, Battery Systems, and Testing & Validation roles. Reach out directly via email or the structured inquiry form below."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Engineering Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Status Card */}
            <div className="surface-panel rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                {profile.availabilityStatus}
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Direct Engineering Channels
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Connect regarding full-time engineering roles, technical interviews, EV powertrain prototyping, or embedded hardware collaborations.
              </p>

              {/* Email Row with One-Click Copy */}
              <div className="mt-6 rounded-xl border border-slate-800/90 bg-[#070A11]/95 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Primary Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      copiedEmail
                        ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                        : 'border-slate-700 bg-[#111827] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${profile.links.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-mono text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="break-all">{profile.links.email}</span>
                </a>
              </div>

              {/* Social & Portfolio Links */}
              <div className="mt-3 space-y-2.5">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#070A11]/90 px-4 py-3.5 transition-all hover:border-cyan-400/40 hover:bg-[#0D1320]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111827] text-blue-400 group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-100">
                        LinkedIn Profile
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        madheshwaran-a-k
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-cyan-300" />
                </a>

                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#070A11]/90 px-4 py-3.5 transition-all hover:border-cyan-400/40 hover:bg-[#0D1320]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111827] text-slate-200 group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Github className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-100">
                        GitHub Repositories
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        github.com/madhesh05112003
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-cyan-300" />
                </a>

                <a
                  href={profile.links.tribridPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#070A11]/90 px-4 py-3.5 transition-all hover:border-cyan-400/40 hover:bg-[#0D1320]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111827] text-cyan-400 group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-100">
                        Live Tri-Brid Portfolio
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        Flagship Solar Tri-Brid Showcase
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-cyan-300" />
                </a>
              </div>

              {/* Location Footer */}
              <div className="mt-5 flex items-center gap-2.5 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Engineering Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="surface-panel overflow-hidden rounded-2xl lg:col-span-7"
          >
            <div className="border-b border-slate-800/80 bg-[#070A11]/80 px-6 py-4 sm:px-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Send an Engineering Inquiry
                </h3>
                <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                  Direct Dispatch
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Validated Submission Confirmation Banner */}
              {submittedValues && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-base font-semibold text-white">
                        Inquiry Validated & Ready to Dispatch
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        Thank you, <span className="font-semibold">{submittedValues.fullName}</span>. Your{' '}
                        <span className="font-mono text-emerald-300">{submittedValues.subject}</span> message has been formatted for direct delivery to{' '}
                        <span className="font-mono text-cyan-300">{profile.links.email}</span>.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Send via Email Client
                        </a>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={handleReset}
                          className="rounded-lg border border-slate-700 bg-[#0B0F17] px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                        >
                          New Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block font-mono text-xs font-medium text-slate-300"
                    >
                      Full Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Priya Nair"
                      value={values.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      onBlur={() => handleFieldBlur('fullName')}
                      aria-invalid={Boolean(touched.fullName && errors.fullName)}
                      aria-describedby={
                        touched.fullName && errors.fullName
                          ? 'contact-full-name-error'
                          : undefined
                      }
                      className={`mt-2 block w-full rounded-xl border bg-[#070A11] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                        touched.fullName && errors.fullName
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-slate-800 focus:border-cyan-400/70'
                      }`}
                    />
                    {touched.fullName && errors.fullName && (
                      <p
                        id="contact-full-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium text-slate-300"
                    >
                      Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="recruiter@company.com"
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={
                        touched.email && errors.email
                          ? 'contact-email-error'
                          : undefined
                      }
                      className={`mt-2 block w-full rounded-xl border bg-[#070A11] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                        touched.email && errors.email
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-slate-800 focus:border-cyan-400/70'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject / Inquiry Type */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-medium text-slate-300"
                  >
                    Subject / Inquiry Type <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="contact-subject"
                      name="subject"
                      value={values.subject}
                      onChange={(e) =>
                        handleFieldChange('subject', e.target.value as InquiryType)
                      }
                      onBlur={() => handleFieldBlur('subject')}
                      aria-invalid={Boolean(touched.subject && errors.subject)}
                      className="block w-full appearance-none rounded-xl border border-slate-800 bg-[#070A11] py-3 pr-10 pl-4 text-sm text-white transition-colors focus:border-cyan-400/70 focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((option) => (
                        <option key={option} value={option} className="bg-[#0B0F17]">
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs font-medium text-slate-300"
                    >
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <span
                      id="contact-message-hint"
                      className={`font-mono text-[11px] ${
                        trimmedMessageLength >= MIN_MESSAGE_LENGTH
                          ? 'text-cyan-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {trimmedMessageLength}/{MIN_MESSAGE_LENGTH} min chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share role details, hardware/EV project scope, or technical discussion topics..."
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      touched.message && errors.message
                        ? 'contact-message-error contact-message-hint'
                        : 'contact-message-hint'
                    }
                    className={`mt-2 block w-full resize-y rounded-xl border bg-[#070A11] px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      touched.message && errors.message
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-800 focus:border-cyan-400/70'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-[11px] text-slate-500">
                    Validated client-side • Direct email dispatch enabled
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_24px_-6px_rgba(37,99,235,0.8)]"
                  >
                    <Send className="h-4 w-4" />
                    Validate & Prepare Message
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

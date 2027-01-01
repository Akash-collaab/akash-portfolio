import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import type { PortfolioContent } from '../data/portfolio';
import { isSafeExternalUrl } from '../lib/url';
import { BandShell } from './primitives/BandShell';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';

interface ContactSectionProps {
  profile: PortfolioContent['profile'];
  contact: PortfolioContent['contact'];
  showPlaceholderNotices: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  profile,
  contact,
  showPlaceholderNotices,
}: ContactSectionProps) {
  const [copyStatus, setCopyStatus] = useState<
    'idle' | 'copied' | 'error' | 'blocked'
  >('idle');
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftLink, setDraftLink] = useState<string | null>(null);
  const [blockedNotice, setBlockedNotice] = useState(false);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const hasVerifiedEmail =
    !profile.emailIsPlaceholder && EMAIL_PATTERN.test(profile.email.trim());

  async function handleCopyEmail() {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    if (!hasVerifiedEmail) {
      setCopyStatus('blocked');
      return;
    }

    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus('idle');
        copyTimerRef.current = null;
      }, 2500);
    } catch {
      setCopyStatus('error');
    }
  }

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Enter a valid reply email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Add a short subject line (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Write at least 10 characters describing your inquiry.';
    }
    return next;
  }

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (blockedNotice) setBlockedNotice(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftLink(null);
      return;
    }

    // Strict guard: never trigger mailto: to an unverified placeholder address
    if (!hasVerifiedEmail) {
      setDraftLink(null);
      setBlockedNotice(true);
      return;
    }

    setBlockedNotice(false);
    const bodyLines = [
      form.message.trim(),
      '',
      '---',
      `From: ${form.name.trim()}`,
      `Reply-To: ${form.email.trim()}`,
    ];

    const mailto = `mailto:${encodeURIComponent(profile.email.trim())}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setDraftLink(mailto);

    // Temporary anchor click avoids abrupt window.location navigation edge cases
    const anchor = document.createElement('a');
    anchor.href = mailto;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  const visibleLinks = showPlaceholderNotices
    ? contact.links
    : contact.links.filter((link) => isSafeExternalUrl(link.href));

  return (
    <BandShell id="contact" surface="ultramarine" borderedTop={true}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Charcoal monumental contact column with Burnt Orange strategic accents */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-mono text-xs tracking-[0.06em] text-burnt-light">
              § 08
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[0.94] tracking-[-0.03em] text-ivory type-wdth-expanded"
            >
              Contact
            </h2>
            <p className="mt-5 max-w-[46ch] font-serif text-lg leading-relaxed text-ivory/90">
              {contact.intro}
            </p>

            {/* Direct email block (strictly guarded when placeholder) */}
            <div className="mt-10 border-t border-stone/25 pt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-annotation">
                  Direct Email
                </h3>
                {!hasVerifiedEmail && showPlaceholderNotices ? (
                  <DraftMarker label="Update email" surface="ultramarine" />
                ) : null}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {hasVerifiedEmail ? (
                  <a
                    href={`mailto:${profile.email.trim()}`}
                    className="inline-flex min-h-[44px] min-w-0 items-center gap-2 break-all text-base font-medium text-ivory underline decoration-burnt-light/70 underline-offset-4 transition-colors hover:decoration-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                ) : (
                  <span className="inline-flex min-w-0 items-center gap-2 break-all font-mono text-sm text-annotation">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Email address not yet published</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-disabled={!hasVerifiedEmail}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[2px] border px-3.5 font-mono text-xs font-medium transition-colors focus-visible:outline-burnt-light ${
                    hasVerifiedEmail
                      ? 'cursor-pointer border-stone/40 bg-ivory/5 text-ivory hover:border-burnt hover:bg-burnt hover:text-white'
                      : 'cursor-not-allowed border-stone/25 bg-transparent text-annotation'
                  }`}
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {profile.phone ? (
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-stone/20 pt-4">
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-ivory underline decoration-burnt-light/70 underline-offset-4 transition-colors hover:decoration-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </div>
              ) : null}

              {copyStatus !== 'idle' ? (
                <p
                  aria-live="polite"
                  className="mt-2 font-mono text-xs text-burnt-light"
                >
                  {copyStatus === 'copied'
                    ? 'Email address copied to clipboard.'
                    : copyStatus === 'blocked'
                      ? 'Verified email required before copying.'
                      : 'Could not copy automatically. Select the email address directly.'}
                </p>
              ) : null}
            </div>

            {/* External profiles gated strictly by isSafeExternalUrl */}
            {visibleLinks.length > 0 ? (
              <div className="mt-8 border-t border-stone/25 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-annotation">
                  Profiles
                </h3>
                <ul className="mt-3 divide-y divide-stone/20 border-y border-stone/20">
                  {visibleLinks.map((link) => {
                    const safeHref = isSafeExternalUrl(link.href)
                      ? link.href
                      : null;
                    return (
                      <li
                        key={link.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-3"
                      >
                        <span className="text-sm font-medium text-ivory">
                          {link.label}
                        </span>
                        {safeHref ? (
                          <a
                            href={safeHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1 font-mono text-xs text-ivory underline decoration-burnt-light/70 underline-offset-4 transition-colors hover:decoration-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
                          >
                            <span>{link.handle}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="flex flex-wrap items-center gap-2 font-mono text-xs text-annotation">
                            <span>{link.handle}</span>
                            {link.isPlaceholder && showPlaceholderNotices ? (
                              <DraftMarker surface="ultramarine" />
                            ) : null}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="mt-8">
            <MarginNote label="Static delivery note" surface="ultramarine">
              <p>
                No backend API, tracking script, or third-party form storage is
                connected. Draft links open locally in your mail client.
              </p>
            </MarginNote>
          </div>
        </div>

        {/* Right Warm Ivory inset Inquiry Spec Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-stone/35 bg-ivory p-6 text-charcoal sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b rule-light pb-4">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-charcoal">
                Draft an inquiry
              </h3>
              <span className="font-mono text-xs text-charcoal">
                Client-side mailto
              </span>
            </div>

            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-charcoal">
              {contact.responseNote}
            </p>

            {!hasVerifiedEmail && showPlaceholderNotices ? (
              <p className="mt-4 border border-dashed border-brick/55 bg-burnt-tint px-4 py-3 text-xs leading-relaxed text-brick">
                Recipient email is currently a draft placeholder. Form
                validation works, and draft launch stays disabled until a
                verified email address is configured.
              </p>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-charcoal"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'contact-name-error' : undefined
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-[2px] border border-charcoal/35 bg-ivory px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/70 focus:border-burnt"
                  placeholder="Your full name"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 font-mono text-xs text-brick"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-charcoal"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-[2px] border border-charcoal/35 bg-ivory px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/70 focus:border-burnt"
                  placeholder="you@organization.com"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 font-mono text-xs text-brick"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-charcoal"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? 'contact-subject-error' : undefined
                }
                className="mt-1.5 block min-h-[44px] w-full rounded-[2px] border border-charcoal/35 bg-ivory px-3 py-2 text-sm text-charcoal placeholder:text-charcoal/70 focus:border-burnt"
                placeholder="Teaching collaboration, software role, or inquiry"
              />
              {errors.subject ? (
                <p
                  id="contact-subject-error"
                  role="alert"
                  className="mt-1.5 font-mono text-xs text-brick"
                >
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-medium uppercase tracking-[0.04em] text-charcoal"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className="mt-1.5 block w-full resize-y rounded-[2px] border border-charcoal/35 bg-ivory px-3 py-2.5 text-sm text-charcoal placeholder:text-charcoal/70 focus:border-burnt"
                placeholder="Share context, scope, and preferred timeline."
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-mono text-xs text-brick"
                >
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] bg-burnt px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burnt-deep hover:text-ivory"
              >
                Open email draft
              </button>
            </div>

            {blockedNotice ? (
              <p
                role="alert"
                aria-live="polite"
                className="mt-5 border border-dashed border-brick/55 bg-burnt-tint px-4 py-3 text-xs leading-relaxed text-brick"
              >
                Validation passed, but mail draft launch is blocked while the
                recipient email is a placeholder. Add a verified email address
                before sending inquiries.
              </p>
            ) : null}

            {draftLink ? (
              <p
                aria-live="polite"
                className="mt-5 border rule-light bg-vellum px-4 py-3 text-xs leading-relaxed text-charcoal"
              >
                Email draft prepared for{' '}
                <strong className="text-charcoal">{profile.email}</strong>. If
                your mail client did not open automatically, use{' '}
                <a
                  href={draftLink}
                  className="font-medium text-burnt-deep underline underline-offset-2"
                >
                  this direct mailto link
                </a>
                .
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </BandShell>
  );
}

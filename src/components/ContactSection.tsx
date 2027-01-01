import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { PortfolioContent } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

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
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftLink, setDraftLink] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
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
      next.subject = 'Add a short subject line.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Write at least 10 characters describing your inquiry.';
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftLink(null);
      return;
    }

    const bodyLines = [
      form.message.trim(),
      '',
      '---',
      `From: ${form.name.trim()}`,
      `Reply-To: ${form.email.trim()}`,
    ];

    const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setDraftLink(mailto);
    window.location.href = mailto;
  }

  return (
    <SectionLayout
      id="contact"
      title="Contact"
      description="Direct email and profile links. No tracking scripts or third-party form storage."
      surface="white"
    >
      <p className="max-w-[60ch] text-base leading-relaxed text-muted">
        {contact.intro}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-ink">Email</h3>
              {profile.emailIsPlaceholder && showPlaceholderNotices ? (
                <DraftMarker label="Replace email" />
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p aria-live="polite" className="mt-1.5 text-xs text-muted">
              {copyStatus === 'copied'
                ? 'Email address copied to clipboard.'
                : copyStatus === 'error'
                  ? 'Could not copy automatically. Select the email address directly.'
                  : ''}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Profiles</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {contact.links.map((link) => (
                <li
                  key={link.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <span className="text-sm font-medium text-ink">
                    {link.label}
                  </span>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent-hover"
                    >
                      {link.handle}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-xs text-muted">
                      <span>{link.handle}</span>
                      {link.isPlaceholder && showPlaceholderNotices ? (
                        <DraftMarker />
                      ) : null}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-lg border border-line bg-paper p-6 lg:col-span-7"
        >
          <h3 className="text-base font-semibold text-ink">
            Draft an inquiry
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {contact.responseNote}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-ink"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="mt-1.5 block w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent"
                placeholder="Jane Doe"
              />
              {errors.name ? (
                <p
                  id="contact-name-error"
                  className="mt-1 text-xs text-red-700"
                >
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-ink"
              >
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                className="mt-1.5 block w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent"
                placeholder="you@organization.com"
              />
              {errors.email ? (
                <p
                  id="contact-email-error"
                  className="mt-1 text-xs text-red-700"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-subject"
              className="block text-sm font-medium text-ink"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, subject: e.target.value }))
              }
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? 'contact-subject-error' : undefined
              }
              className="mt-1.5 block w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent"
              placeholder="Collaboration, speaking, or project inquiry"
            />
            {errors.subject ? (
              <p
                id="contact-subject-error"
                className="mt-1 text-xs text-red-700"
              >
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-ink"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, message: e.target.value }))
              }
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              className="mt-1.5 block w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent"
              placeholder="Share context, goals, and preferred timeline."
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="mt-1 text-xs text-red-700"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Open email draft
            </button>
          </div>

          {draftLink ? (
            <p
              aria-live="polite"
              className="mt-4 rounded border border-line bg-surface px-3 py-2.5 text-xs leading-relaxed text-muted"
            >
              Email draft prepared for{' '}
              <span className="font-medium text-ink">{profile.email}</span>. If
              your mail app did not open automatically, use{' '}
              <a
                href={draftLink}
                className="font-medium text-accent underline underline-offset-2"
              >
                this direct mailto link
              </a>
              .
            </p>
          ) : null}
        </form>
      </div>
    </SectionLayout>
  );
}

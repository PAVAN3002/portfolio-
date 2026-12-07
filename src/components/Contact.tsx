"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MotionReveal, SectionHeading } from "./MotionReveal";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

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

type SubmitStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "fallback"; message: string; mailtoUrl: string }
  | { type: "error"; message: string };

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = "Please include a short subject.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  }

  function buildMailtoUrl(values: FormState): string {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${SITE_CONFIG.social.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        delivered?: boolean;
        fallbackRequired?: boolean;
        message?: string;
        error?: string;
        mailtoUrl?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.error || "Unable to send your message right now. Please try again.",
        });
        return;
      }

      if (data.delivered) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you for reaching out! Your message has been sent successfully.",
        });
        setForm(INITIAL_FORM);
        return;
      }

      if (data.fallbackRequired) {
        setStatus({
          type: "fallback",
          message:
            data.message ||
            "Automated email delivery is not configured on this server yet. You can send your message directly using your email client.",
          mailtoUrl: data.mailtoUrl || buildMailtoUrl(form),
        });
        return;
      }

      setStatus({
        type: "error",
        message: "Unexpected response from server. Please use the direct email link.",
      });
    } catch {
      setStatus({
        type: "fallback",
        message:
          "Network error while contacting the server. Use the direct email button below to send your message.",
        mailtoUrl: buildMailtoUrl(form),
      });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Open to entry-level software engineering, data analytics, AI/ML, and technology consulting opportunities. Feel free to reach out directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <MotionReveal className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${SITE_CONFIG.social.email}`}
              className="glass-card surface-hover flex items-start gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  {SITE_CONFIG.social.email}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card surface-hover flex items-start justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    linkedin.com/in/pavan-sai-polaboina
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card surface-hover flex items-start justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-500/15 text-[var(--text-primary)]">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    github.com/PAVAN3002
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            </a>

            <div className="glass-card flex items-start gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  {SITE_CONFIG.social.location}
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Contact Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Opportunity / Interview / Collaboration"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
                {errors.subject ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {/* Status Feedback */}
              {status.type === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300 [data-theme='light']_&:text-emerald-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === "fallback" ? (
                <div
                  role="status"
                  className="mt-5 space-y-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-200 [data-theme='light']_&:text-blue-900"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Pre-filled Email Client</span>
                  </a>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300 [data-theme='light']_&:text-rose-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === "loading" ? (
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

                <a
                  href={buildMailtoUrl(form)}
                  className="text-xs font-medium text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                >
                  Or email directly via mailto
                </a>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
